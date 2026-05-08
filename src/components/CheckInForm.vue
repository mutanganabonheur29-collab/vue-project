<template>
  <div class="row">
    <div class="col-md-8">
      <!-- Registration Form - shown when not registered -->
      <div v-if="!patientStore.isRegistered" class="card">
        <div class="card-header bg-primary text-white">
          <h4 class="mb-0">Patient Check-in Form</h4>
        </div>
        <div class="card-body">
          <form @submit.prevent="submitCheckIn">
            <!-- Patient Name Input -->
            <div class="mb-3">
              <label for="patientName" class="form-label">Full Name *</label>
              <input
                type="text"
                class="form-control"
                id="patientName"
                v-model="formData.name"
                placeholder="Enter your full name"
                required
              >
              <div v-if="errors.name" class="text-danger small mt-1">{{ errors.name }}</div>
            </div>

            <!-- National ID Input with Validation -->
            <div class="mb-3">
              <label for="nationalID" class="form-label">National ID *</label>
              <input
                type="text"
                class="form-control"
                id="nationalID"
                v-model="formData.nationalID"
                placeholder="Enter your National ID"
                @blur="validateNationalID"
                required
              >
              <div v-if="errors.nationalID" class="text-danger small mt-1">{{ errors.nationalID }}</div>
              <div class="form-text">Format: 8-12 alphanumeric characters</div>
            </div>

            <!-- Symptoms Selection - Array of Checkboxes -->
            <div class="mb-4">
              <label class="form-label">Select Symptoms (check all that apply)</label>
              <div class="row">
                <div 
                  v-for="symptom in patientStore.availableSymptoms" 
                  :key="symptom.id"
                  class="col-md-6 mb-2"
                >
                  <div class="form-check">
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'symptom-' + symptom.id"
                      :value="symptom.id"
                      v-model="selectedSymptoms"
                      @change="patientStore.toggleSymptom(symptom.id)"
                    >
                    <label class="form-check-label" :for="'symptom-' + symptom.id">
                      {{ symptom.name }}
                    </label>
                  </div>
                </div>
              </div>
              <div v-if="selectedSymptoms.length === 0" class="text-warning small mt-2">
                Please select at least one symptom
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary" :disabled="!isFormValid">
                <i class="fas fa-check-circle"></i> Submit Check-in
              </button>
              <button type="button" class="btn btn-secondary" @click="cancelRegistration">
                <i class="fas fa-times-circle"></i> Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Success Message - shown after registration -->
      <div v-else class="card border-success">
        <div class="card-header bg-success text-white">
          <h4 class="mb-0">Check-in Successful!</h4>
        </div>
        <div class="card-body">
          <div class="alert alert-success" role="alert">
            <i class="fas fa-check-circle"></i> You have been successfully checked in!
          </div>
          
          <div v-if="patientStore.currentPatient" class="patient-summary">
            <h5>Your Information:</h5>
            <ul class="list-unstyled">
              <li><strong>Queue Number:</strong> #{{ patientStore.currentPatient.queueNumber }}</li>
              <li><strong>Name:</strong> {{ patientStore.currentPatient.name }}</li>
              <li><strong>Check-in Time:</strong> {{ patientStore.currentPatient.checkInTime }}</li>
              <li><strong>Symptoms:</strong> {{ patientStore.currentPatient.symptoms.join(', ') || 'None selected' }}</li>
            </ul>
          </div>

          <div class="mt-3">
            <button class="btn btn-outline-primary" @click="viewQueueStatus">
              <i class="fas fa-list-ol"></i> View Queue Status
            </button>
            <button class="btn btn-outline-secondary ms-2" @click="newRegistration">
              <i class="fas fa-user-plus"></i> New Registration
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Side Panel with Instructions -->
    <div class="col-md-4">
      <div class="card">
        <div class="card-header bg-info text-white">
          <h5 class="mb-0">Check-in Instructions</h5>
        </div>
        <div class="card-body">
          <ol>
            <li>Fill in your personal information</li>
            <li>Provide a valid National ID</li>
            <li>Select all symptoms you're experiencing</li>
            <li>Submit the form to get your queue number</li>
            <li>Wait for your turn to be called</li>
          </ol>
          
          <div class="mt-3 p-3 bg-light rounded">
            <h6>Current Queue Status:</h6>
            <p class="mb-0"><strong>Total Patients:</strong> {{ patientStore.totalPatients }}</p>
            <p class="mb-0"><strong>Next Queue Number:</strong> {{ patientStore.nextQueueNumber }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { usePatientStore } from '../stores/patientStore'

export default {
  name: 'CheckInForm',
  setup() {
    const patientStore = usePatientStore()
    
    // Reactive variables for form data binding
    const formData = ref({
      name: '',
      nationalID: ''
    })
    
    const selectedSymptoms = ref([])
    const errors = ref({
      name: '',
      nationalID: ''
    })

    // Computed property for form validation
    const isFormValid = computed(() => {
      return formData.value.name.trim() !== '' &&
             formData.value.nationalID.trim() !== '' &&
             errors.value.nationalID === '' &&
             selectedSymptoms.value.length > 0
    })

    // Event handling functions
    const submitCheckIn = () => {
      // Clear previous errors
      errors.value = { name: '', nationalID: '' }
      
      // Validate form
      let isValid = true
      
      if (!formData.value.name.trim()) {
        errors.value.name = 'Name is required'
        isValid = false
      }
      
      const idValidation = patientStore.validateNationalID(formData.value.nationalID)
      if (!idValidation.valid) {
        errors.value.nationalID = idValidation.message
        isValid = false
      }
      
      if (selectedSymptoms.value.length === 0) {
        alert('Please select at least one symptom')
        isValid = false
      }
      
      if (isValid) {
        // Add patient to store
        const newPatient = patientStore.addPatient(formData.value)
        
        // Show success message (handled by v-if in template)
        console.log('Patient registered successfully:', newPatient)
        
        // Reset form
        resetForm()
      }
    }

    const cancelRegistration = () => {
      if (confirm('Are you sure you want to cancel the registration?')) {
        resetForm()
        console.log('Registration cancelled')
      }
    }

    const validateNationalID = () => {
      const validation = patientStore.validateNationalID(formData.value.nationalID)
      errors.value.nationalID = validation.valid ? '' : validation.message
    }

    const resetForm = () => {
      formData.value = { name: '', nationalID: '' }
      selectedSymptoms.value = []
      errors.value = { name: '', nationalID: '' }
      patientStore.resetRegistration()
    }

    const viewQueueStatus = () => {
      // This would typically emit an event or use router to navigate
      console.log('Navigate to queue status')
    }

    const newRegistration = () => {
      resetForm()
    }

    // Lifecycle method
    onMounted(() => {
      console.log('CheckInForm component mounted')
    })

    return {
      patientStore,
      formData,
      selectedSymptoms,
      errors,
      isFormValid,
      submitCheckIn,
      cancelRegistration,
      validateNationalID,
      viewQueueStatus,
      newRegistration
    }
  }
}
</script>

<style scoped>
.card {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.patient-summary {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 5px;
  margin-top: 15px;
}

.form-check-input:checked {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.btn:disabled {
  cursor: not-allowed;
}
</style>
