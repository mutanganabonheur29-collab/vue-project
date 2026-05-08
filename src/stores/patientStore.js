import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePatientStore = defineStore('patient', () => {
  // State variables - reactive data storage
  const patients = ref([]) // Array to store patient objects
  const currentQueueNumber = ref(1) // Current queue number
  const isRegistered = ref(false) // Registration status
  const currentPatient = ref(null) // Currently registered patient
  
  // Available symptoms array for checkbox selection
  const availableSymptoms = ref([
    { id: 1, name: 'Fever', checked: false },
    { id: 2, name: 'Cough', checked: false },
    { id: 3, name: 'Headache', checked: false },
    { id: 4, name: 'Fatigue', checked: false },
    { id: 5, name: 'Sore Throat', checked: false },
    { id: 6, name: 'Body Aches', checked: false },
    { id: 7, name: 'Shortness of Breath', checked: false },
    { id: 8, name: 'Loss of Taste/Smell', checked: false }
  ])

  // Computed properties
  const totalPatients = computed(() => patients.value.length)
  const nextQueueNumber = computed(() => currentQueueNumber.value + patients.value.length)
  const getSelectedSymptoms = computed(() => {
    return availableSymptoms.value.filter(symptom => symptom.checked).map(s => s.name)
  })

  // Actions/Mutations - functions to modify state
  const addPatient = (patientData) => {
    const newPatient = {
      id: Date.now(), // Unique identifier
      queueNumber: nextQueueNumber.value,
      name: patientData.name,
      nationalID: patientData.nationalID,
      symptoms: [...getSelectedSymptoms.value],
      checkInTime: new Date().toLocaleString(),
      status: 'waiting'
    }
    
    patients.value.push(newPatient)
    currentPatient.value = newPatient
    isRegistered.value = true
    
    // Save to session storage
    saveToSession()
    
    return newPatient
  }

  const removePatient = (patientId) => {
    const index = patients.value.findIndex(p => p.id === patientId)
    if (index > -1) {
      patients.value.splice(index, 1)
      saveToSession()
    }
  }

  const updatePatientStatus = (patientId, status) => {
    const patient = patients.value.find(p => p.id === patientId)
    if (patient) {
      patient.status = status
      saveToSession()
    }
  }

  const resetRegistration = () => {
    isRegistered.value = false
    currentPatient.value = null
    // Reset symptom checkboxes
    availableSymptoms.value.forEach(symptom => {
      symptom.checked = false
    })
  }

  const validateNationalID = (nationalID) => {
    // Basic validation - check if it's not empty and follows basic format
    if (!nationalID || nationalID.trim() === '') {
      return { valid: false, message: 'National ID is required' }
    }
    
    // Example format validation (adjust based on your country's format)
    const idPattern = /^[A-Za-z0-9]{8,12}$/
    if (!idPattern.test(nationalID.trim())) {
      return { valid: false, message: 'National ID must be 8-12 alphanumeric characters' }
    }
    
    return { valid: true, message: '' }
  }

  const toggleSymptom = (symptomId) => {
    const symptom = availableSymptoms.value.find(s => s.id === symptomId)
    if (symptom) {
      symptom.checked = !symptom.checked
    }
  }

  // Session storage management
  const saveToSession = () => {
    const sessionData = {
      patients: patients.value,
      currentQueueNumber: currentQueueNumber.value,
      isRegistered: isRegistered.value,
      currentPatient: currentPatient.value
    }
    sessionStorage.setItem('clinicSessionData', JSON.stringify(sessionData))
  }

  const loadSessionData = () => {
    const sessionData = sessionStorage.getItem('clinicSessionData')
    if (sessionData) {
      try {
        const parsed = JSON.parse(sessionData)
        patients.value = parsed.patients || []
        currentQueueNumber.value = parsed.currentQueueNumber || 1
        isRegistered.value = parsed.isRegistered || false
        currentPatient.value = parsed.currentPatient || null
      } catch (error) {
        console.error('Error loading session data:', error)
      }
    }
  }

  const clearSessionData = () => {
    sessionStorage.removeItem('clinicSessionData')
    patients.value = []
    currentQueueNumber.value = 1
    isRegistered.value = false
    currentPatient.value = null
  }

  // Get patient by ID
  const getPatientById = (patientId) => {
    return patients.value.find(p => p.id === patientId)
  }

  // Get patients by status
  const getPatientsByStatus = (status) => {
    return patients.value.filter(p => p.status === status)
  }

  return {
    // State
    patients,
    currentQueueNumber,
    isRegistered,
    currentPatient,
    availableSymptoms,
    
    // Computed
    totalPatients,
    nextQueueNumber,
    getSelectedSymptoms,
    
    // Actions
    addPatient,
    removePatient,
    updatePatientStatus,
    resetRegistration,
    validateNationalID,
    toggleSymptom,
    loadSessionData,
    saveToSession,
    clearSessionData,
    getPatientById,
    getPatientsByStatus
  }
})
