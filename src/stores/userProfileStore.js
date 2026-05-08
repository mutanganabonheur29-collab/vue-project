import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserProfileStore = defineStore('userProfile', () => {
  // User profile state
  const userProfile = ref({
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@clinic.com',
    role: 'System Administrator',
    jobTitle: 'Healthcare IT Manager',
    department: 'IT Department',
    phone: '+1 (555) 123-4567',
    shift: 'Day Shift',
    professionalRole: 'Administrator',
    profileImage: null,
    bio: 'Experienced healthcare IT professional managing the digital patient check-in system.',
    joinDate: '2023-01-15',
    lastLogin: new Date().toLocaleString(),
    preferences: {
      language: 'English',
      timezone: 'UTC',
      notifications: true,
      darkMode: false
    }
  })

  // Skills array
  const skills = ref([
    { name: 'Vue.js Development', level: 90 },
    { name: 'Healthcare Systems', level: 85 },
    { name: 'Database Management', level: 75 },
    { name: 'UI/UX Design', level: 70 },
    { name: 'Project Management', level: 80 }
  ])

  // Recent activities array
  const recentActivities = ref([
    {
      id: 1,
      action: 'Updated patient queue system',
      timestamp: '2024-01-20 14:30',
      type: 'system'
    },
    {
      id: 2,
      action: 'Added new health guide game features',
      timestamp: '2024-01-19 10:15',
      type: 'development'
    },
    {
      id: 3,
      action: 'Resolved patient registration issues',
      timestamp: '2024-01-18 16:45',
      type: 'support'
    },
    {
      id: 4,
      action: 'Conducted system maintenance',
      timestamp: '2024-01-17 09:00',
      type: 'maintenance'
    }
  ])

  // Computed properties
  const fullName = computed(() => `${userProfile.value.firstName} ${userProfile.value.lastName}`)
  const initials = computed(() => {
    return userProfile.value.firstName.charAt(0) + userProfile.value.lastName.charAt(0)
  })
  const totalSkills = computed(() => skills.value.length)
  const averageSkillLevel = computed(() => {
    const total = skills.value.reduce((sum, skill) => sum + skill.level, 0)
    return Math.round(total / skills.value.length)
  })

  // Actions/Mutations
  const updateProfile = (profileData) => {
    userProfile.value = { ...userProfile.value, ...profileData }
    saveToLocalStorage()
  }

  const updateProfileImage = (imageData) => {
    userProfile.value.profileImage = imageData
    saveToLocalStorage()
  }

  const updatePreferences = (preferences) => {
    userProfile.value.preferences = { ...userProfile.value.preferences, ...preferences }
    saveToLocalStorage()
  }

  const addSkill = (skill) => {
    const newSkill = {
      id: Date.now(),
      name: skill.name,
      level: skill.level || 50
    }
    skills.value.push(newSkill)
    saveToLocalStorage()
  }

  const removeSkill = (skillId) => {
    const index = skills.value.findIndex(s => s.id === skillId)
    if (index > -1) {
      skills.value.splice(index, 1)
      saveToLocalStorage()
    }
  }

  const updateSkill = (skillId, newLevel) => {
    const skill = skills.value.find(s => s.id === skillId)
    if (skill) {
      skill.level = newLevel
      saveToLocalStorage()
    }
  }

  const addActivity = (activity) => {
    const newActivity = {
      id: Date.now(),
      action: activity.action,
      timestamp: new Date().toLocaleString(),
      type: activity.type || 'general'
    }
    recentActivities.value.unshift(newActivity)
    
    // Keep only last 10 activities
    if (recentActivities.value.length > 10) {
      recentActivities.value = recentActivities.value.slice(0, 10)
    }
    saveToLocalStorage()
  }

  const clearActivities = () => {
    recentActivities.value = []
    saveToLocalStorage()
  }

  // Local storage management
  const saveToLocalStorage = () => {
    const data = {
      userProfile: userProfile.value,
      skills: skills.value,
      recentActivities: recentActivities.value
    }
    localStorage.setItem('userProfileData', JSON.stringify(data))
  }

  const loadFromLocalStorage = () => {
    const data = localStorage.getItem('userProfileData')
    if (data) {
      try {
        const parsed = JSON.parse(data)
        userProfile.value = { ...userProfile.value, ...parsed.userProfile }
        skills.value = parsed.skills || skills.value
        recentActivities.value = parsed.recentActivities || recentActivities.value
      } catch (error) {
        console.error('Error loading user profile data:', error)
      }
    }
  }

  const clearProfileData = () => {
    localStorage.removeItem('userProfileData')
    // Reset to defaults
    userProfile.value = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@clinic.com',
      role: 'System Administrator',
      jobTitle: 'Healthcare IT Manager',
      department: 'IT Department',
      phone: '+1 (555) 123-4567',
      shift: 'Day Shift',
      professionalRole: 'Administrator',
      profileImage: null,
      bio: 'Experienced healthcare IT professional managing the digital patient check-in system.',
      joinDate: '2023-01-15',
      lastLogin: new Date().toLocaleString(),
      preferences: {
        language: 'English',
        timezone: 'UTC',
        notifications: true,
        darkMode: false
      }
    }
    skills.value = [
      { name: 'Vue.js Development', level: 90 },
      { name: 'Healthcare Systems', level: 85 },
      { name: 'Database Management', level: 75 },
      { name: 'UI/UX Design', level: 70 },
      { name: 'Project Management', level: 80 }
    ]
    recentActivities.value = []
  }

  // Initialize on load
  loadFromLocalStorage()

  return {
    // State
    userProfile,
    skills,
    recentActivities,
    
    // Computed
    fullName,
    initials,
    totalSkills,
    averageSkillLevel,
    
    // Actions
    updateProfile,
    updateProfileImage,
    updatePreferences,
    addSkill,
    removeSkill,
    updateSkill,
    addActivity,
    clearActivities,
    loadFromLocalStorage,
    clearProfileData
  }
})
