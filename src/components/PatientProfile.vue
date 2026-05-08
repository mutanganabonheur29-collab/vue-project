<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <!-- Profile Header -->
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4">My Profile</h2>
          <button class="btn btn-primary" @click="editMode = !editMode">
            {{ editMode ? 'Cancel' : 'Edit' }}
          </button>
        </div>

        <!-- Profile Content -->
        <div class="row">
          <!-- Left Column - Profile Picture -->
          <div class="col-md-4">
            <div class="profile-picture-section">
              <div class="profile-picture-container">
                <img 
                  v-if="userProfileStore.userProfile.profileImage" 
                  :src="userProfileStore.userProfile.profileImage" 
                  alt="Profile Picture" 
                  class="profile-picture"
                >
                <div v-else class="profile-picture-placeholder">
                  {{ userProfileStore.initials }}
                </div>
              </div>
              
              <!-- Upload Button -->
              <div v-if="editMode" class="mt-3">
                <input 
                  type="file" 
                  ref="fileInput" 
                  @change="handleImageUpload" 
                  accept="image/*" 
                  class="d-none"
                >
                <button class="btn btn-outline-primary btn-sm w-100" @click="$refs.fileInput.click()">
                  <i class="fas fa-camera"></i> Upload Photo
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column - Profile Information -->
          <div class="col-md-8">
            <div class="profile-form">
              <!-- View Mode -->
              <div v-if="!editMode">
                <div class="row mb-3">
                  <div class="col-md-6">
                    <label class="form-label">First Name</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.firstName }}</p>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Last Name</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.lastName }}</p>
                  </div>
                </div>

                <div class="row mb-3">
                  <div class="col-md-12">
                    <label class="form-label">Professional Role</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.professionalRole }}</p>
                  </div>
                </div>

                <div class="row mb-3">
                  <div class="col-md-6">
                    <label class="form-label">Job Title</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.jobTitle }}</p>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Shift</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.shift }}</p>
                  </div>
                </div>

                <div class="row mb-3">
                  <div class="col-md-6">
                    <label class="form-label">Department</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.department }}</p>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Phone</label>
                    <p class="form-control-plaintext">{{ userProfileStore.userProfile.phone }}</p>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Email</label>
                  <p class="form-control-plaintext">{{ userProfileStore.userProfile.email }}</p>
                </div>

                <div class="mb-3">
                  <label class="form-label">About</label>
                  <p class="form-control-plaintext">{{ userProfileStore.userProfile.bio }}</p>
                </div>

                              </div>

              <!-- Edit Mode -->
              <div v-else>
                <form @submit.prevent="saveProfile">
                  <div class="row mb-3">
                    <div class="col-md-6">
                      <label class="form-label">First Name</label>
                      <input 
                        type="text" 
                        class="form-control" 
                        v-model="editForm.firstName" 
                        required
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Last Name</label>
                      <input 
                        type="text" 
                        class="form-control" 
                        v-model="editForm.lastName" 
                        required
                      >
                    </div>
                  </div>

                  <div class="row mb-3">
                    <div class="col-md-12">
                      <label class="form-label">Professional Role</label>
                      <select class="form-control" v-model="editForm.professionalRole" required>
                        <option value="">Select Role</option>
                        <option value="Doctor">Doctor</option>
                        <option value="Nurse">Nurse</option>
                        <option value="Administrator">Administrator</option>
                        <option value="Technician">Technician</option>
                        <option value="Receptionist">Receptionist</option>
                        <option value="Manager">Manager</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <div class="col-md-6">
                      <label class="form-label">Job Title</label>
                      <input 
                        type="text" 
                        class="form-control" 
                        v-model="editForm.jobTitle" 
                        placeholder="Your job title"
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Shift</label>
                      <select class="form-control" v-model="editForm.shift" required>
                        <option value="">Select Shift</option>
                        <option value="Day Shift">Day Shift</option>
                        <option value="Night Shift">Night Shift</option>
                        <option value="Evening Shift">Evening Shift</option>
                        <option value="Rotating Shift">Rotating Shift</option>
                        <option value="Weekend Shift">Weekend Shift</option>
                        <option value="On Call">On Call</option>
                      </select>
                    </div>
                  </div>

                  <div class="row mb-3">
                    <div class="col-md-6">
                      <label class="form-label">Department</label>
                      <input 
                        type="text" 
                        class="form-control" 
                        v-model="editForm.department" 
                        placeholder="Your department"
                      >
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Phone</label>
                      <input 
                        type="tel" 
                        class="form-control" 
                        v-model="editForm.phone" 
                        placeholder="+1 (555) 123-4567"
                      >
                    </div>
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Email</label>
                    <input 
                      type="email" 
                      class="form-control" 
                      v-model="editForm.email" 
                      required
                    >
                  </div>

                  <div class="mb-3">
                    <label class="form-label">About</label>
                    <textarea 
                      class="form-control" 
                      v-model="editForm.bio" 
                      rows="4" 
                      placeholder="Tell us about yourself..."
                    ></textarea>
                  </div>

                  
                  <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-primary">
                      <i class="fas fa-save"></i> Save Changes
                    </button>
                    <button type="button" class="btn btn-secondary" @click="editMode = false">
                      <i class="fas fa-times"></i> Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabs Section -->
        <div class="row mt-5">
          <div class="col-12">
            <ul class="nav nav-tabs" id="profileTabs" role="tablist">
              <li class="nav-item" role="presentation">
                <button 
                  class="nav-link active" 
                  id="about-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#about" 
                  type="button" 
                  role="tab"
                >
                  About
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button 
                  class="nav-link" 
                  id="billing-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#billing" 
                  type="button" 
                  role="tab"
                >
                  Billing Info
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button 
                  class="nav-link" 
                  id="payment-tab" 
                  data-bs-toggle="tab" 
                  data-bs-target="#payment" 
                  type="button" 
                  role="tab"
                >
                  Payment History
                </button>
              </li>
            </ul>

            <div class="tab-content" id="profileTabsContent">
              <!-- About Tab -->
              <div class="tab-pane fade show active" id="about" role="tabpanel">
                <div class="card mt-3">
                  <div class="card-body">
                    <h5>About Me</h5>
                    <p>{{ userProfileStore.userProfile.bio }}</p>
                    
                    <h6 class="mt-4">Professional Information</h6>
                    <div class="row">
                      <div class="col-md-6">
                        <p><strong>Professional Role:</strong> {{ userProfileStore.userProfile.professionalRole }}</p>
                        <p><strong>Job Title:</strong> {{ userProfileStore.userProfile.jobTitle }}</p>
                      </div>
                      <div class="col-md-6">
                        <p><strong>Department:</strong> {{ userProfileStore.userProfile.department }}</p>
                        <p><strong>Shift:</strong> {{ userProfileStore.userProfile.shift }}</p>
                      </div>
                    </div>
                    
                    <h6 class="mt-4">Contact Information</h6>
                    <div class="row">
                      <div class="col-md-6">
                        <p><strong>Email:</strong> {{ userProfileStore.userProfile.email }}</p>
                        <p><strong>Phone:</strong> {{ userProfileStore.userProfile.phone }}</p>
                      </div>
                      <div class="col-md-6">
                        <p><strong>Join Date:</strong> {{ userProfileStore.userProfile.joinDate }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Billing Info Tab -->
              <div class="tab-pane fade" id="billing" role="tabpanel">
                <div class="card mt-3">
                  <div class="card-body">
                    <h5>Billing Information</h5>
                    <p class="text-muted">Billing information is not yet implemented.</p>
                    <button class="btn btn-outline-primary">
                      <i class="fas fa-credit-card"></i> Add Billing Method
                    </button>
                  </div>
                </div>
              </div>

              <!-- Payment History Tab -->
              <div class="tab-pane fade" id="payment" role="tabpanel">
                <div class="card mt-3">
                  <div class="card-body">
                    <h5>Payment History</h5>
                    <p class="text-muted">No payment history available.</p>
                    <button class="btn btn-outline-info">
                      <i class="fas fa-history"></i> View Full History
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import { useUserProfileStore } from '../stores/userProfileStore'

export default {
  name: 'PatientProfile',
  setup() {
    const userProfileStore = useUserProfileStore()
    const editMode = ref(false)
    const fileInput = ref(null)
    
    // Edit form
    const editForm = ref({
      firstName: '',
      lastName: '',
      email: '',
      professionalRole: '',
      jobTitle: '',
      department: '',
      shift: '',
      phone: '',
      bio: ''
    })

    // Watch for profile changes to update edit form
    watch(() => userProfileStore.userProfile, (newProfile) => {
      editForm.value = {
        firstName: newProfile.firstName,
        lastName: newProfile.lastName,
        email: newProfile.email,
        professionalRole: newProfile.professionalRole,
        jobTitle: newProfile.jobTitle,
        department: newProfile.department,
        shift: newProfile.shift,
        phone: newProfile.phone,
        bio: newProfile.bio
      }
    }, { immediate: true })

    // Event handling functions
    const saveProfile = () => {
      userProfileStore.updateProfile(editForm.value)
      editMode.value = false
      userProfileStore.addActivity({
        action: 'Updated profile information',
        type: 'profile'
      })
    }

    const handleImageUpload = (event) => {
      const file = event.target.files[0]
      if (file) {
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          alert('File size must be less than 5MB')
          return
        }

        // Check file type
        if (!file.type.startsWith('image/')) {
          alert('Please select an image file')
          return
        }

        // Read file and convert to base64
        const reader = new FileReader()
        reader.onload = (e) => {
          userProfileStore.updateProfileImage(e.target.result)
          userProfileStore.addActivity({
            action: 'Updated profile picture',
            type: 'profile'
          })
        }
        reader.readAsDataURL(file)
      }
    }

    // Lifecycle method
    onMounted(() => {
      console.log('UserProfile component mounted')
      userProfileStore.addActivity({
        action: 'Viewed profile page',
        type: 'profile'
      })
    })

    return {
      userProfileStore,
      editMode,
      fileInput,
      editForm,
      saveProfile,
      handleImageUpload
    }
  }
}
</script>

<style scoped>
.profile-picture-section {
  text-align: center;
}

.profile-picture-container {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto;
}

.profile-picture {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #e9ecef;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.profile-picture-placeholder {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 3rem;
  font-weight: bold;
  border: 4px solid #e9ecef;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.profile-form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-control-plaintext {
  color: #6c757d;
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 0.375rem 0.75rem;
  min-height: 38px;
}

.nav-tabs {
  border-bottom: 2px solid #dee2e6;
}

.nav-tabs .nav-link {
  border: none;
  border-bottom: 3px solid transparent;
  color: #6c757d;
  font-weight: 500;
  padding: 1rem 1.5rem;
  transition: all 0.3s ease;
}

.nav-tabs .nav-link:hover {
  border-bottom-color: #007bff;
  color: #007bff;
}

.nav-tabs .nav-link.active {
  border-bottom-color: #007bff;
  color: #007bff;
  background-color: transparent;
}

.tab-content {
  margin-top: 0;
}

.card {
  border: none;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-radius: 8px;
}

.btn {
  border-radius: 6px;
  padding: 0.5rem 1.5rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.form-control {
  border-radius: 6px;
  border: 1px solid #dee2e6;
  padding: 0.75rem;
  transition: border-color 0.3s ease;
}

.form-control:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0,123,255,0.25);
}

@media (max-width: 768px) {
  .profile-form {
    padding: 1rem;
  }
  
  .profile-picture-container {
    width: 150px;
    height: 150px;
  }
  
  .profile-picture-placeholder {
    font-size: 2rem;
  }
}
</style>
