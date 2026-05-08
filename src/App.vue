<template>
  <div class="container-fluid">
    <div class="row">
      <!-- Sidebar Navigation -->
      <nav class="col-md-3 col-lg-2 d-md-block bg-light sidebar">
        <div class="position-sticky pt-3">
          <h5 class="sidebar-heading">Clinic System</h5>
          <ul class="nav flex-column">
            <li v-for="item in navigationItems" :key="item.id" class="nav-item">
              <a class="nav-link" href="#" @click="currentView = item.view">
                <i :class="item.icon"></i> {{ item.name }}
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4">
        <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 class="h2">{{ getCurrentViewTitle() }}</h1>
          <div class="btn-toolbar mb-2 mb-md-0">
            <div class="btn-group me-2">
              <button type="button" class="btn btn-sm btn-outline-secondary">Export</button>
            </div>
          </div>
        </div>

        <!-- Dynamic Content Based on Current View -->
        <CheckInForm v-if="currentView === 'checkin'" />
        <QueueStatus v-if="currentView === 'queue'" />
        <PatientProfile v-if="currentView === 'profile'" />
        <HelpSection v-if="currentView === 'help'" />
        <HealthGuideGame v-if="currentView === 'game'" />
      </main>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { usePatientStore } from './stores/patientStore'
import CheckInForm from './components/CheckInForm.vue'
import QueueStatus from './components/QueueStatus.vue'
import PatientProfile from './components/PatientProfile.vue'
import HelpSection from './components/HelpSection.vue'
import HealthGuideGame from './components/HealthGuideGame.vue'

export default {
  name: 'App',
  components: {
    CheckInForm,
    QueueStatus,
    PatientProfile,
    HelpSection,
    HealthGuideGame
  },
  setup() {
    const patientStore = usePatientStore()
    const currentView = ref('checkin')

    // Navigation items array for dynamic menu generation
    const navigationItems = ref([
      { id: 1, name: 'Check-in', view: 'checkin', icon: 'fas fa-user-check' },
      { id: 2, name: 'Queue Status', view: 'queue', icon: 'fas fa-list-ol' },
      { id: 3, name: 'My Profile', view: 'profile', icon: 'fas fa-user-circle' },
      { id: 4, name: 'Help', view: 'help', icon: 'fas fa-question-circle' },
      { id: 5, name: 'Health Guide Game', view: 'game', icon: 'fas fa-gamepad' }
    ])

    const getCurrentViewTitle = () => {
      const item = navigationItems.value.find(nav => nav.view === currentView.value)
      return item ? item.name : 'Digital Patient Check-in System'
    }

    // Lifecycle method to initialize clinic environment
    onMounted(() => {
      console.log('Clinic system initialized')
      patientStore.loadSessionData()
    })

    return {
      currentView,
      navigationItems,
      getCurrentViewTitle
    }
  }
}
</script>

<style>
.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  padding: 48px 0 0;
  box-shadow: inset -1px 0 0 rgba(0, 0, 0, .1);
}

.sidebar-heading {
  font-size: .875rem;
  text-transform: uppercase;
}

.nav-link {
  font-weight: 500;
  color: #333;
}

.nav-link:hover {
  color: #007bff;
}

main {
  margin-left: 240px;
}

@media (max-width: 767.98px) {
  main {
    margin-left: 0;
  }
}
</style>
