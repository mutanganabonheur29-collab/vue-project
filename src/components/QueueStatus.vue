<template>
  <div class="row">
    <div class="col-12">
      <!-- Queue Statistics -->
      <div class="row mb-4">
        <div class="col-md-3">
          <div class="card bg-primary text-white">
            <div class="card-body">
              <h5 class="card-title">Total Patients</h5>
              <h2>{{ patientStore.totalPatients }}</h2>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card bg-warning text-white">
            <div class="card-body">
              <h5 class="card-title">Waiting</h5>
              <h2>{{ waitingPatients.length }}</h2>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card bg-success text-white">
            <div class="card-body">
              <h5 class="card-title">In Progress</h5>
              <h2>{{ inProgressPatients.length }}</h2>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card bg-info text-white">
            <div class="card-body">
              <h5 class="card-title">Completed</h5>
              <h2>{{ completedPatients.length }}</h2>
            </div>
          </div>
        </div>
      </div>

      <!-- Queue Table with v-for loop -->
      <div class="card">
        <div class="card-header d-flex justify-content-between align-items-center">
          <h4 class="mb-0">Patient Queue</h4>
          <div>
            <button class="btn btn-sm btn-outline-primary me-2" @click="refreshQueue">
              <i class="fas fa-sync-alt"></i> Refresh
            </button>
            <button class="btn btn-sm btn-outline-danger" @click="clearAllPatients">
              <i class="fas fa-trash"></i> Clear All
            </button>
          </div>
        </div>
        <div class="card-body">
          <!-- Conditional rendering for empty queue -->
          <div v-if="patientStore.patients.length === 0" class="text-center py-5">
            <i class="fas fa-users fa-3x text-muted mb-3"></i>
            <h5 class="text-muted">No patients in queue</h5>
            <p class="text-muted">Patients will appear here after check-in</p>
          </div>

          <!-- Patient table using v-for -->
          <div v-else>
            <div class="table-responsive">
              <table class="table table-striped table-hover">
                <thead class="table-dark">
                  <tr>
                    <th>Queue #</th>
                    <th>Patient Name</th>
                    <th>National ID</th>
                    <th>Symptoms</th>
                    <th>Check-in Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="patient in sortedPatients" :key="patient.id" 
                      :class="getRowClass(patient.status)">
                    <td>
                      <span class="badge bg-primary fs-6">#{{ patient.queueNumber }}</span>
                    </td>
                    <td>{{ patient.name }}</td>
                    <td>{{ maskNationalID(patient.nationalID) }}</td>
                    <td>
                      <span v-for="(symptom, index) in patient.symptoms" :key="index" 
                            class="badge bg-secondary me-1">
                        {{ symptom }}
                      </span>
                      <span v-if="patient.symptoms.length === 0" class="text-muted">None</span>
                    </td>
                    <td>{{ patient.checkInTime }}</td>
                    <td>
                      <select class="form-select form-select-sm" 
                              v-model="patient.status" 
                              @change="updatePatientStatus(patient.id, patient.status)">
                        <option value="waiting">Waiting</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td>
                      <button class="btn btn-sm btn-outline-info me-1" 
                              @click="viewPatientDetails(patient)">
                        <i class="fas fa-eye"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" 
                              @click="removePatient(patient.id)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Patient Details Modal (shown conditionally) -->
      <div v-if="selectedPatient" class="modal fade show d-block" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Patient Details - #{{ selectedPatient.queueNumber }}</h5>
              <button type="button" class="btn-close" @click="closeModal"></button>
            </div>
            <div class="modal-body">
              <div class="row">
                <div class="col-6">
                  <strong>Name:</strong> {{ selectedPatient.name }}
                </div>
                <div class="col-6">
                  <strong>Queue #:</strong> {{ selectedPatient.queueNumber }}
                </div>
              </div>
              <div class="row mt-2">
                <div class="col-6">
                  <strong>National ID:</strong> {{ selectedPatient.nationalID }}
                </div>
                <div class="col-6">
                  <strong>Status:</strong> 
                  <span :class="getStatusBadgeClass(selectedPatient.status)">
                    {{ formatStatus(selectedPatient.status) }}
                  </span>
                </div>
              </div>
              <div class="row mt-2">
                <div class="col-12">
                  <strong>Check-in Time:</strong> {{ selectedPatient.checkInTime }}
                </div>
              </div>
              <div class="row mt-2">
                <div class="col-12">
                  <strong>Symptoms:</strong>
                  <div class="mt-1">
                    <span v-for="(symptom, index) in selectedPatient.symptoms" :key="index" 
                          class="badge bg-info me-1">
                      {{ symptom }}
                    </span>
                    <span v-if="selectedPatient.symptoms.length === 0" class="text-muted">No symptoms reported</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="closeModal">Close</button>
            </div>
          </div>
        </div>
      </div>
      <div v-if="selectedPatient" class="modal-backdrop fade show"></div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { usePatientStore } from '../stores/patientStore'

export default {
  name: 'QueueStatus',
  setup() {
    const patientStore = usePatientStore()
    const selectedPatient = ref(null)

    // Computed properties using array filtering
    const sortedPatients = computed(() => {
      return [...patientStore.patients].sort((a, b) => a.queueNumber - b.queueNumber)
    })

    const waitingPatients = computed(() => {
      return patientStore.getPatientsByStatus('waiting')
    })

    const inProgressPatients = computed(() => {
      return patientStore.getPatientsByStatus('in-progress')
    })

    const completedPatients = computed(() => {
      return patientStore.getPatientsByStatus('completed')
    })

    // Event handling functions
    const updatePatientStatus = (patientId, newStatus) => {
      patientStore.updatePatientStatus(patientId, newStatus)
      console.log(`Patient ${patientId} status updated to ${newStatus}`)
    }

    const removePatient = (patientId) => {
      if (confirm('Are you sure you want to remove this patient from the queue?')) {
        patientStore.removePatient(patientId)
        console.log(`Patient ${patientId} removed from queue`)
      }
    }

    const viewPatientDetails = (patient) => {
      selectedPatient.value = patient
    }

    const closeModal = () => {
      selectedPatient.value = null
    }

    const refreshQueue = () => {
      patientStore.loadSessionData()
      console.log('Queue refreshed')
    }

    const clearAllPatients = () => {
      if (confirm('Are you sure you want to clear all patients from the queue? This action cannot be undone.')) {
        patientStore.clearSessionData()
        console.log('All patients cleared from queue')
      }
    }

    // Helper functions
    const maskNationalID = (id) => {
      if (!id) return ''
      const visibleChars = 3
      const masked = id.substring(0, visibleChars) + '*'.repeat(id.length - visibleChars)
      return masked
    }

    const formatStatus = (status) => {
      return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    }

    const getStatusBadgeClass = (status) => {
      const classes = {
        'waiting': 'badge bg-warning',
        'in-progress': 'badge bg-info',
        'completed': 'badge bg-success'
      }
      return classes[status] || 'badge bg-secondary'
    }

    const getRowClass = (status) => {
      const classes = {
        'waiting': '',
        'in-progress': 'table-info',
        'completed': 'table-success'
      }
      return classes[status] || ''
    }

    // Lifecycle method
    onMounted(() => {
      console.log('QueueStatus component mounted')
      patientStore.loadSessionData()
    })

    return {
      patientStore,
      selectedPatient,
      sortedPatients,
      waitingPatients,
      inProgressPatients,
      completedPatients,
      updatePatientStatus,
      removePatient,
      viewPatientDetails,
      closeModal,
      refreshQueue,
      clearAllPatients,
      maskNationalID,
      formatStatus,
      getStatusBadgeClass,
      getRowClass
    }
  }
}
</script>

<style scoped>
.table-hover tbody tr:hover {
  cursor: pointer;
}

.modal {
  background-color: rgba(0, 0, 0, 0.5);
}

.badge {
  font-size: 0.75em;
}

.card {
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-2px);
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.table-responsive {
  max-height: 400px;
  overflow-y: auto;
}
</style>
