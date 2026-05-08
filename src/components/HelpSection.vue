<template>
  <div class="row">
    <div class="col-md-8">
      <!-- Help Categories -->
      <div class="card">
        <div class="card-header bg-info text-white">
          <h4 class="mb-0">Help Center</h4>
        </div>
        <div class="card-body">
          <!-- Search Bar -->
          <div class="mb-4">
            <div class="input-group">
              <input type="text" class="form-control" placeholder="Search for help..." v-model="searchQuery">
              <button class="btn btn-outline-secondary" @click="searchHelp">
                <i class="fas fa-search"></i> Search
              </button>
            </div>
          </div>

          <!-- Help Categories using v-for -->
          <div class="row">
            <div v-for="category in helpCategories" :key="category.id" class="col-md-6 mb-3">
              <div class="card h-100" @click="selectCategory(category)">
                <div class="card-body text-center">
                  <i :class="category.icon + ' fa-3x mb-3 text-' + category.color"></i>
                  <h5>{{ category.title }}</h5>
                  <p class="text-muted small">{{ category.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Selected Category Content -->
      <div v-if="selectedCategory" class="card mt-4">
        <div class="card-header bg-primary text-white">
          <h5 class="mb-0">{{ selectedCategory.title }}</h5>
        </div>
        <div class="card-body">
          <!-- FAQ Items using v-for -->
          <div v-for="(faq, index) in selectedCategory.faqs" :key="index" class="mb-4">
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button class="accordion-button" 
                        :class="{ collapsed: !expandedFaqs.includes(index) }"
                        type="button" 
                        @click="toggleFAQ(index)">
                  {{ faq.question }}
                </button>
              </h2>
              <div class="accordion-collapse collapse" 
                   :class="{ show: expandedFaqs.includes(index) }">
                <div class="accordion-body">
                  <div v-html="faq.answer"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="card mt-4">
        <div class="card-header bg-warning text-dark">
          <h5 class="mb-0">Contact Support</h5>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-4 text-center">
              <i class="fas fa-phone fa-2x text-primary mb-2"></i>
              <h6>Phone Support</h6>
              <p class="mb-0">+1 (555) 123-4567</p>
              <small class="text-muted">Mon-Fri, 8AM-6PM</small>
            </div>
            <div class="col-md-4 text-center">
              <i class="fas fa-envelope fa-2x text-success mb-2"></i>
              <h6>Email Support</h6>
              <p class="mb-0">support@clinic.com</p>
              <small class="text-muted">24/7 Response</small>
            </div>
            <div class="col-md-4 text-center">
              <i class="fas fa-comments fa-2x text-info mb-2"></i>
              <h6>Live Chat</h6>
              <p class="mb-0">Available Now</p>
              <small class="text-muted">Click to start</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Side Panel -->
    <div class="col-md-4">
      <!-- Quick Tips -->
      <div class="card">
        <div class="card-header bg-success text-white">
          <h6 class="mb-0">Quick Tips</h6>
        </div>
        <div class="card-body">
          <div v-for="(tip, index) in quickTips" :key="index" class="mb-3">
            <div class="d-flex">
              <i class="fas fa-lightbulb text-warning me-2 mt-1"></i>
              <div>
                <strong>{{ tip.title }}</strong>
                <p class="small text-muted mb-0">{{ tip.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Emergency Contacts -->
      <div class="card mt-3">
        <div class="card-header bg-danger text-white">
          <h6 class="mb-0">Emergency Contacts</h6>
        </div>
        <div class="card-body">
          <div v-for="(emergency, index) in emergencyContacts" :key="index" class="mb-2">
            <div class="d-flex justify-content-between align-items-center">
              <span>{{ emergency.name }}</span>
              <a :href="'tel:' + emergency.number" class="btn btn-sm btn-danger">
                <i class="fas fa-phone"></i> {{ emergency.number }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Video Tutorials -->
      <div class="card mt-3">
        <div class="card-header bg-secondary text-white">
          <h6 class="mb-0">Video Tutorials</h6>
        </div>
        <div class="card-body">
          <div v-for="(video, index) in videoTutorials" :key="index" class="mb-2">
            <div class="d-flex align-items-center">
              <i class="fas fa-play-circle text-primary me-2"></i>
              <a href="#" @click="playVideo(video)" class="text-decoration-none">
                {{ video.title }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'HelpSection',
  setup() {
    const searchQuery = ref('')
    const selectedCategory = ref(null)
    const expandedFaqs = ref([])

    // Help categories array
    const helpCategories = ref([
      {
        id: 1,
        title: 'Check-in Process',
        description: 'Learn how to check in at the clinic',
        icon: 'fas fa-user-check',
        color: 'primary',
        faqs: [
          {
            question: 'How do I check in?',
            answer: 'Go to the Check-in page, fill in your personal information, provide your National ID, select your symptoms, and submit the form.'
          },
          {
            question: 'What information do I need?',
            answer: 'You will need your full name, valid National ID, and information about your symptoms.'
          },
          {
            question: 'Can I check in for someone else?',
            answer: 'Yes, you can check in on behalf of family members with their consent and proper information.'
          }
        ]
      },
      {
        id: 2,
        title: 'Queue Management',
        description: 'Understanding the queue system',
        icon: 'fas fa-list-ol',
        color: 'info',
        faqs: [
          {
            question: 'How does the queue work?',
            answer: 'Patients are served in order of their queue number. You can monitor your position in the Queue Status section.'
          },
          {
            question: 'How long is the wait time?',
            answer: 'Wait times vary depending on the number of patients and their conditions. Check the Queue Status for current information.'
          },
          {
            question: 'Can I leave and come back?',
            answer: 'Yes, your place in the queue is maintained. Just return before your number is called.'
          }
        ]
      },
      {
        id: 3,
        title: 'Technical Issues',
        description: 'Troubleshooting common problems',
        icon: 'fas fa-cog',
        color: 'warning',
        faqs: [
          {
            question: 'The form won\'t submit',
            answer: 'Make sure all required fields are filled correctly, especially the National ID format (8-12 alphanumeric characters).'
          },
          {
            question: 'I can\'t see my queue number',
            answer: 'Try refreshing the page or check if you completed the check-in process successfully.'
          },
          {
            question: 'The system is slow',
            answer: 'Clear your browser cache and try again. If issues persist, contact technical support.'
          }
        ]
      },
      {
        id: 4,
        title: 'Privacy & Security',
        description: 'Your data protection',
        icon: 'fas fa-shield-alt',
        color: 'success',
        faqs: [
          {
            question: 'Is my information secure?',
            answer: 'Yes, all patient data is encrypted and stored securely according to healthcare privacy regulations.'
          },
          {
            question: 'Who can access my data?',
            answer: 'Only authorized healthcare professionals can access your medical information for treatment purposes.'
          },
          {
            question: 'How is my National ID used?',
            answer: 'National ID is used only for patient identification and to prevent duplicate registrations.'
          }
        ]
      }
    ])

    // Quick tips array
    const quickTips = ref([
      {
        title: 'Early Arrival',
        description: 'Arrive 10-15 minutes before your estimated appointment time'
      },
      {
        title: 'Bring Documents',
        description: 'Have your ID and insurance information ready'
      },
      {
        title: 'Symptom Details',
        description: 'Be specific about your symptoms for better care'
      },
      {
        title: 'Stay Updated',
        description: 'Check the queue status regularly for updates'
      }
    ])

    // Emergency contacts array
    const emergencyContacts = ref([
      { name: 'Emergency Room', number: '911' },
      { name: 'Poison Control', number: '1-800-222-1222' },
      { name: 'Crisis Hotline', number: '988' }
    ])

    // Video tutorials array
    const videoTutorials = ref([
      { title: 'How to Check In', duration: '2:30' },
      { title: 'Using the Queue System', duration: '3:15' },
      { title: 'Managing Your Profile', duration: '1:45' },
      { title: 'Understanding Symptoms', duration: '4:20' }
    ])

    // Event handling functions
    const selectCategory = (category) => {
      selectedCategory.value = category
      expandedFaqs.value = []
    }

    const toggleFAQ = (index) => {
      const faqIndex = expandedFaqs.value.indexOf(index)
      if (faqIndex > -1) {
        expandedFaqs.value.splice(faqIndex, 1)
      } else {
        expandedFaqs.value.push(index)
      }
    }

    const searchHelp = () => {
      console.log('Searching for:', searchQuery.value)
      // Implement search functionality
    }

    const playVideo = (video) => {
      console.log('Playing video:', video.title)
      // Implement video player
    }

    // Lifecycle method
    onMounted(() => {
      console.log('HelpSection component mounted')
    })

    return {
      searchQuery,
      selectedCategory,
      expandedFaqs,
      helpCategories,
      quickTips,
      emergencyContacts,
      videoTutorials,
      selectCategory,
      toggleFAQ,
      searchHelp,
      playVideo
    }
  }
}
</script>

<style scoped>
.card {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  cursor: pointer;
}

.accordion-button:not(.collapsed) {
  background-color: #e7f3ff;
  color: #0066cc;
}

.accordion-button:focus {
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

.text-decoration-none:hover {
  text-decoration: underline !important;
}

@media (max-width: 768px) {
  .col-md-4 {
    margin-top: 1rem;
  }
}
</style>
