<template>
  <div class="row">
    <div class="col-md-8">
      <!-- Game Header -->
      <div class="card">
        <div class="card-header bg-primary text-white">
          <h4 class="mb-0">Bubble Pop Game</h4>
        </div>
        <div class="card-body">
          <!-- Game Stats -->
          <div class="row mb-3">
            <div class="col-md-4">
              <div class="text-center">
                <h5 class="text-primary">Score: {{ gameStats.score }}</h5>
              </div>
            </div>
            <div class="col-md-4">
              <div class="text-center">
                <h5 class="text-success">Level: {{ gameStats.level }}</h5>
              </div>
            </div>
            <div class="col-md-4">
              <div class="text-center">
                <h5 class="text-warning">Time: {{ formatTime(gameStats.time) }}</h5>
              </div>
            </div>
          </div>

          <!-- Game Canvas -->
          <div class="game-container position-relative" 
               @keydown="handleKeyPress"
               tabindex="0"
               ref="gameCanvas">
            <!-- Game Background -->
            <div class="game-background">
              <div class="game-area"></div>
            </div>

            <!-- Player Bubble -->
            <div class="player-bubble position-absolute"
                 :style="{ 
                   left: player.x + 'px', 
                   top: player.y + 'px',
                   width: player.size + 'px',
                   height: player.size + 'px'
                 }">
              <div class="bubble-content">
                <i class="fas fa-user"></i>
              </div>
            </div>

            <!-- Target Bubbles using v-for loop -->
            <div v-for="bubble in bubbles" :key="bubble.id"
                 class="target-bubble position-absolute"
                 :class="'bubble-' + bubble.type"
                 :style="{ 
                   left: bubble.x + 'px', 
                   top: bubble.y + 'px',
                   width: bubble.size + 'px',
                   height: bubble.size + 'px'
                 }"
                 @click="popBubble(bubble)">
              <div class="bubble-content">
                <i :class="bubble.icon"></i>
                <span class="bubble-points">+{{ bubble.points }}</span>
              </div>
            </div>

            <!-- Obstacle Bubbles -->
            <div v-for="obstacle in obstacles" :key="obstacle.id"
                 class="obstacle-bubble position-absolute"
                 :style="{ 
                   left: obstacle.x + 'px', 
                   top: obstacle.y + 'px',
                   width: obstacle.size + 'px',
                   height: obstacle.size + 'px'
                 }">
              <div class="bubble-content">
                <i class="fas fa-times"></i>
              </div>
            </div>

            <!-- Game Messages -->
            <div v-if="gameMessage" class="game-message position-absolute">
              {{ gameMessage }}
            </div>
          </div>

          <!-- Game Controls -->
          <div class="row mt-3">
            <div class="col-md-12 text-center">
              <button class="btn btn-primary me-2" @click="startGame" :disabled="gameStats.isPlaying">
                <i class="fas fa-play"></i> Start Game
              </button>
              <button class="btn btn-warning me-2" @click="pauseGame" :disabled="!gameStats.isPlaying">
                <i class="fas fa-pause"></i> Pause
              </button>
              <button class="btn btn-danger me-2" @click="resetGame">
                <i class="fas fa-redo"></i> Reset
              </button>
              <button class="btn btn-info" @click="showHelp = !showHelp">
                <i class="fas fa-question-circle"></i> Help
              </button>
            </div>
          </div>

          <!-- Help Section -->
          <div v-if="showHelp" class="alert alert-info mt-3">
            <h5>How to Play:</h5>
            <ul>
              <li>Use <strong>Arrow Keys</strong> (↑ ↓ ← →) to move your bubble</li>
              <li><strong>Click</strong> on colored bubbles to pop them and earn points</li>
              <li>Avoid <strong>red obstacle bubbles</strong> - they reduce your score</li>
              <li>Collect <strong>special bubbles</strong> for bonus points</li>
              <li>Reach the target score to advance to the next level</li>
            </ul>
            <div class="mt-3">
              <strong>Bubble Types:</strong>
              <div class="mt-2">
                <span class="badge bg-success me-2">🏥 Health +10</span>
                <span class="badge bg-info me-2">💊 Medicine +15</span>
                <span class="badge bg-warning me-2">⭐ Bonus +20</span>
                <span class="badge bg-danger me-2">❌ Obstacle -5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Side Panel -->
    <div class="col-md-4">
      <!-- Game Info -->
      <div class="card">
        <div class="card-header bg-info text-white">
          <h6 class="mb-0">Game Information</h6>
        </div>
        <div class="card-body">
          <h6>Current Level</h6>
          <p class="text-muted">Level {{ gameStats.level }}</p>
          
          <h6 class="mt-3">Target Score</h6>
          <div class="progress">
            <div class="progress-bar bg-success" 
                 :style="{ width: (gameStats.score / targetScore * 100) + '%' }">
              {{ gameStats.score }} / {{ targetScore }}
            </div>
          </div>
          
          <h6 class="mt-3">Bubbles Popped</h6>
          <div v-for="(count, type) in poppedBubbles" :key="type" class="mb-1">
            <span class="badge me-2" :class="getBubbleBadgeClass(type)">
              {{ getBubbleIcon(type) }} {{ count }}
            </span>
          </div>
      <div class="card mt-3">
        <div class="card-header bg-success text-white">
          <h6 class="mb-0">Achievements</h6>
        </div>
        <div class="card-body">
          <div v-for="achievement in achievements" :key="achievement.id" 
               class="mb-2"
               :class="{ 'text-muted': !achievement.unlocked }">
            <div class="d-flex align-items-center">
              <i :class="achievement.icon + ' me-2 text-' + (achievement.unlocked ? 'success' : 'secondary')"></i>
              <div>
                <div>{{ achievement.name }}</div>
                <small>{{ achievement.description }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Game Stats Details -->
      <div class="card mt-3">
        <div class="card-header bg-secondary text-white">
          <h6 class="mb-0">Detailed Stats</h6>
        </div>
        <div class="card-body">
          <div class="row text-center">
            <div class="col-6">
              <h4 class="text-info">{{ gameStats.patientsGuided }}</h4>
              <small>Patients Guided</small>
            </div>
            <div class="col-6">
              <h4 class="text-warning">{{ gameStats.itemsCollected }}</h4>
              <small>Items Collected</small>
            </div>
          </div>
          <div class="row text-center mt-3">
            <div class="col-6">
              <h4 class="text-success">{{ gameStats.correctAnswers }}</h4>
              <small>Correct Answers</small>
            </div>
            <div class="col-6">
              <h4 class="text-danger">{{ gameStats.mistakes }}</h4>
              <small>Mistakes</small>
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
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  name: 'HealthGuideGame',
  setup() {
    const gameCanvas = ref(null)
    const showHelp = ref(false)
    const gameMessage = ref('')
    const gameTimer = ref(null)
    const bubbleTimer = ref(null)

    // Game state variables
    const gameStats = ref({
      score: 0,
      level: 1,
      time: 0,
      isPlaying: false
    })

    // Player bubble
    const player = ref({
      x: 250,
      y: 200,
      size: 40,
      speed: 5
    })

    // Target bubbles array using v-for loop
    const bubbles = ref([])

    // Obstacle bubbles array
    const obstacles = ref([])

    // Popped bubbles counter
    const poppedBubbles = ref({
      health: 0,
      medicine: 0,
      bonus: 0
    })

    // Target score for level completion
    const targetScore = ref(100)

    // Initialize bubbles
    const initializeBubbles = () => {
      bubbles.value = []
      obstacles.value = []
      
      // Create target bubbles
      for (let i = 0; i < 8; i++) {
        const types = ['health', 'medicine', 'bonus']
        const type = types[Math.floor(Math.random() * types.length)]
        
        bubbles.value.push({
          id: i,
          type: type,
          x: Math.random() * 450 + 25,
          y: Math.random() * 200 + 25,
          size: 35,
          points: type === 'health' ? 10 : type === 'medicine' ? 15 : 20,
          icon: type === 'health' ? 'fas fa-heartbeat' : type === 'medicine' ? 'fas fa-pills' : 'fas fa-star'
        })
      }
      
      // Create obstacle bubbles
      for (let i = 0; i < 3; i++) {
        obstacles.value.push({
          id: i + 100,
          x: Math.random() * 450 + 25,
          y: Math.random() * 200 + 25,
          size: 40
        })
      }
    }

    // Arrow key controls
    const handleKeyPress = (event) => {
      if (!gameStats.value.isPlaying) return
      
      const key = event.key
      const canvasWidth = 500
      const canvasHeight = 300
      
      switch(key) {
        case 'ArrowUp':
          event.preventDefault()
          player.value.y = Math.max(0, player.value.y - player.value.speed)
          break
        case 'ArrowDown':
          event.preventDefault()
          player.value.y = Math.min(canvasHeight - player.value.size, player.value.y + player.value.speed)
          break
        case 'ArrowLeft':
          event.preventDefault()
          player.value.x = Math.max(0, player.value.x - player.value.speed)
          break
        case 'ArrowRight':
          event.preventDefault()
          player.value.x = Math.min(canvasWidth - player.value.size, player.value.x + player.value.speed)
          break
      }
      
      // Check for bubble collisions
      checkCollisions()
    }

    // Check collisions between player and bubbles
    const checkCollisions = () => {
      // Check target bubbles
      bubbles.value.forEach((bubble, index) => {
        if (isColliding(player.value, bubble)) {
          popBubble(bubble)
          bubbles.value.splice(index, 1)
        }
      })
      
      // Check obstacle bubbles
      obstacles.value.forEach((obstacle) => {
        if (isColliding(player.value, obstacle)) {
          hitObstacle()
        }
      })
    }

    // Collision detection
    const isColliding = (obj1, obj2) => {
      const dx = (obj1.x + obj1.size/2) - (obj2.x + obj2.size/2)
      const dy = (obj1.y + obj1.size/2) - (obj2.y + obj2.size/2)
      const distance = Math.sqrt(dx * dx + dy * dy)
      return distance < (obj1.size/2 + obj2.size/2)
    }

    // Pop bubble function
    const popBubble = (bubble) => {
      gameStats.value.score += bubble.points
      poppedBubbles.value[bubble.type]++
      
      gameMessage.value = `+${bubble.points} points!`
      setTimeout(() => {
        gameMessage.value = ''
      }, 1000)
      
      // Check level completion
      if (gameStats.value.score >= targetScore.value) {
        levelComplete()
      }
    }

    // Hit obstacle function
    const hitObstacle = () => {
      gameStats.value.score = Math.max(0, gameStats.value.score - 5)
      
      gameMessage.value = '-5 points!'
      setTimeout(() => {
        gameMessage.value = ''
      }, 1000)
    }

    // Click to pop bubble
    const popBubbleClick = (bubble) => {
      if (!gameStats.value.isPlaying) return
      
      const index = bubbles.value.findIndex(b => b.id === bubble.id)
      if (index !== -1) {
        popBubble(bubble)
        bubbles.value.splice(index, 1)
      }
    }

    // Level complete
    const levelComplete = () => {
      gameStats.value.isPlaying = false
      clearInterval(gameTimer.value)
      clearInterval(bubbleTimer.value)
      
      gameMessage.value = `Level ${gameStats.value.level} Complete!`
      
      setTimeout(() => {
        gameStats.value.level++
        targetScore.value = gameStats.value.level * 100
        initializeBubbles()
        gameMessage.value = `Level ${gameStats.value.level} - Target: ${targetScore.value}`
      }, 2000)
    }

    // Move bubbles
    const moveBubbles = () => {
      // Move target bubbles
      bubbles.value.forEach(bubble => {
        bubble.x += (Math.random() - 0.5) * 2
        bubble.y += (Math.random() - 0.5) * 2
        
        // Keep bubbles in bounds
        bubble.x = Math.max(0, Math.min(465, bubble.x))
        bubble.y = Math.max(0, Math.min(265, bubble.y))
      })
      
      // Move obstacles
      obstacles.value.forEach(obstacle => {
        obstacle.x += (Math.random() - 0.5) * 3
        obstacle.y += (Math.random() - 0.5) * 3
        
        // Keep obstacles in bounds
        obstacle.x = Math.max(0, Math.min(460, obstacle.x))
        obstacle.y = Math.max(0, Math.min(260, obstacle.y))
      })
    }

    // Game control functions
    const startGame = () => {
      if (!gameStats.value.isPlaying) {
        gameStats.value.isPlaying = true
        gameStats.value.score = 0
        gameStats.value.time = 0
        poppedBubbles.value = { health: 0, medicine: 0, bonus: 0 }
        
        initializeBubbles()
        startGameTimer()
        startBubbleMovement()
        
        gameMessage.value = 'Game Started! Use arrow keys to move!'
        setTimeout(() => {
          gameMessage.value = ''
        }, 2000)
      }
    }

    const pauseGame = () => {
      if (gameStats.value.isPlaying) {
        gameStats.value.isPlaying = false
        clearInterval(gameTimer.value)
        clearInterval(bubbleTimer.value)
        gameMessage.value = 'Game Paused'
      }
    }

    const resetGame = () => {
      gameStats.value.isPlaying = false
      clearInterval(gameTimer.value)
      clearInterval(bubbleTimer.value)
      
      gameStats.value.score = 0
      gameStats.value.level = 1
      gameStats.value.time = 0
      targetScore.value = 100
      poppedBubbles.value = { health: 0, medicine: 0, bonus: 0 }
      
      player.value.x = 250
      player.value.y = 200
      
      initializeBubbles()
      gameMessage.value = 'Game Reset'
      setTimeout(() => {
        gameMessage.value = ''
      }, 1000)
    }

    const startGameTimer = () => {
      gameTimer.value = setInterval(() => {
        if (gameStats.value.isPlaying) {
          gameStats.value.time++
        }
      }, 1000)
    }

    const startBubbleMovement = () => {
      bubbleTimer.value = setInterval(() => {
        if (gameStats.value.isPlaying) {
          moveBubbles()
        }
      }, 100)
    }

    // Helper functions
    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    const getBubbleBadgeClass = (type) => {
      const classes = {
        health: 'bg-success',
        medicine: 'bg-info',
        bonus: 'bg-warning'
      }
      return classes[type] || 'bg-secondary'
    }

    const getBubbleIcon = (type) => {
      const icons = {
        health: '🏥',
        medicine: '💊',
        bonus: '⭐'
      }
      return icons[type] || '🫧'
    }

    // Lifecycle methods
    onMounted(() => {
      console.log('Bubble Game component mounted')
      initializeBubbles()
      
      // Focus on game canvas for keyboard input
      if (gameCanvas.value) {
        gameCanvas.value.focus()
      }
    })

    onUnmounted(() => {
      clearInterval(gameTimer.value)
      clearInterval(bubbleTimer.value)
    })

    return {
      gameCanvas,
      showHelp,
      gameMessage,
      gameStats,
      player,
      bubbles,
      obstacles,
      poppedBubbles,
      targetScore,
      startGame,
      pauseGame,
      resetGame,
      handleKeyPress,
      popBubble: popBubbleClick,
      formatTime,
      getBubbleBadgeClass,
      getBubbleIcon
    }
  }
}
</script>

<style scoped>
.game-container {
  width: 100%;
  height: 300px;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  cursor: pointer;
  outline: none;
}

.game-background {
  width: 100%;
  height: 100%;
  position: relative;
}

.game-area {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
}

.player-bubble {
  background: linear-gradient(135deg, #007bff, #0056b3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  box-shadow: 0 4px 15px rgba(0,123,255,0.4);
  z-index: 20;
  transition: all 0.1s ease;
}

.target-bubble {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 10;
}

.target-bubble:hover {
  transform: scale(1.1);
  z-index: 15;
}

.bubble-health {
  background: linear-gradient(135deg, #28a745, #20c997);
  box-shadow: 0 4px 15px rgba(40,167,69,0.4);
}

.bubble-medicine {
  background: linear-gradient(135deg, #17a2b8, #138496);
  box-shadow: 0 4px 15px rgba(23,162,184,0.4);
}

.bubble-bonus {
  background: linear-gradient(135deg, #ffc107, #e0a800);
  box-shadow: 0 4px 15px rgba(255,193,7,0.4);
}

.obstacle-bubble {
  background: linear-gradient(135deg, #dc3545, #c82333);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  box-shadow: 0 4px 15px rgba(220,53,69,0.4);
  z-index: 10;
  animation: pulse 1.5s infinite;
}

.bubble-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.bubble-points {
  font-size: 10px;
  font-weight: bold;
  margin-top: 2px;
}

.game-message {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255,255,255,0.95);
  padding: 15px 30px;
  border-radius: 10px;
  font-weight: bold;
  font-size: 18px;
  color: #007bff;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
  z-index: 100;
  animation: fadeInOut 1s ease;
}

.control-key {
  width: 40px;
  height: 40px;
  background: #007bff;
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin: 0 auto 5px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

@keyframes fadeInOut {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
  50% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

.card {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.btn:disabled {
  cursor: not-allowed;
}

.text-muted {
  opacity: 0.6;
}

.progress {
  height: 25px;
}

.progress-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}

@media (max-width: 768px) {
  .game-container {
    height: 250px;
  }
  
  .control-key {
    width: 30px;
    height: 30px;
    font-size: 12px;
  }
}
</style>
