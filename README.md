# Digital Patient Check-in System

A comprehensive Vue.js application that demonstrates core programming concepts through a digital patient check-in system for clinics.

## Features

### Core Programming Concepts Implemented

#### 1. Variables and Data Binding
- **Reactive Variables**: Vue's reactivity system stores patient input (name, nationalID, symptoms)
- **Input Binding**: Two-way data binding using `v-model` for form inputs
- **State Variables**: Pinia store manages queueNumber and isRegistered status

#### 2. Conditional Statements
- **Form Validation**: Conditional checks for National ID format and required fields
- **Dynamic UI Rendering**: `v-if`/`v-show` toggles between Registration Form and Queue Status views
- **Game Logic**: Success/Failure messages based on user interactions in the health guide game

#### 3. Arrays and Data Storage
- **Patient List**: Array in Pinia store acts as primary local storage for patient objects
- **Symptom Collection**: Array with checkboxes for multiple symptom selection
- **Queue Management**: Array maintains sequence of arriving patients

#### 4. Looping (Iteration)
- **Table Rendering**: `v-for` loops through patient array to display queue in Bootstrap tables
- **Dynamic Menus**: Iterates through navigation objects to generate sidebar menu links
- **NPC Movements**: Loops handle repeatable actions in the health guide game component

#### 5. Functions and Methods
- **Event Handling**: `submitCheckIn()` and `cancelRegistration()` event handlers
- **State Mutations**: Functions to push patient data and increment queue counter
- **Lifecycle Methods**: `created()` and `mounted()` hooks initialize clinic environment

## Application Structure

### Components
- **App.vue**: Main application with dynamic navigation
- **CheckInForm.vue**: Patient registration form with validation
- **QueueStatus.vue**: Real-time queue management with table display
- **PatientProfile.vue**: Personal patient information and history
- **HelpSection.vue**: Interactive help center with FAQs
- **HealthGuideGame.vue**: Educational game with NPC movements

### State Management
- **Pinia Store**: Centralized state management for patient data, queue status, and application state

## Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Patient Check-in Process
1. Navigate to the "Check-in" section
2. Fill in personal information (name, national ID)
3. Select symptoms from the checkbox array
4. Submit the form to receive a queue number
5. Monitor your position in the queue status

### Queue Management
- View real-time patient queue
- Update patient status (waiting, in-progress, completed)
- Remove patients from the queue
- View detailed patient information

### Health Guide Game
- Interactive educational component
- Guide patients to correct departments
- Collect medical supplies for points
- NPC movements with collision detection

### Help System
- Searchable FAQ section
- Video tutorials
- Emergency contacts
- Quick tips and instructions

## Technical Implementation

### Vue.js 3 Features
- Composition API with `<script setup>`
- Reactive data with `ref()` and `computed()`
- Lifecycle hooks (`onMounted`, `onUnmounted`)
- Component communication via props and events

### State Management with Pinia
- Centralized store for patient data
- Reactive state with computed properties
- Actions for state mutations
- Session storage integration

### Styling
- Bootstrap 5 for responsive design
- Custom CSS for game components
- Font Awesome icons
- Mobile-responsive layout

### Data Flow
1. User input → Form validation → Store mutation
2. Store updates → Reactive UI updates
3. Component events → Store actions → State changes

## Educational Value

This application serves as a comprehensive example of:
- Modern JavaScript frameworks (Vue.js 3)
- State management patterns (Pinia)
- Component-based architecture
- Form validation and user input handling
- Array manipulation and iteration
- Conditional rendering and dynamic UI
- Event-driven programming
- Game development concepts

## Browser Compatibility

- Chrome/Chromium 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Project Structure
```
src/
├── components/          # Vue components
│   ├── CheckInForm.vue
│   ├── QueueStatus.vue
│   ├── PatientProfile.vue
│   ├── HelpSection.vue
│   └── HealthGuideGame.vue
├── stores/              # Pinia stores
│   └── patientStore.js
├── App.vue             # Root component
└── main.js             # Application entry point
```

## Contributing

This project demonstrates fundamental programming concepts in a real-world application context. It's designed to be educational while maintaining production-quality code standards.

## License

This project is for educational purposes. Feel free to use it as a learning resource or reference.
