<script setup>
import { onMounted, ref } from 'vue'

const isVisible = ref(false)

onMounted(() => {
  // Animazione di entrata con un leggero delay
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})
</script>

<template>  
  <div class="not-found-container" :class="{ 'fade-in': isVisible }">
    <div class="not-found-content">
      <!-- Icona animata -->
      <div class="icon-container">
        <div class="number-404">
          <span class="four">4</span>
          <span class="zero">
            <div class="face">
              <div class="eyes">
                <div class="eye"></div>
                <div class="eye"></div>
              </div>
              <div class="mouth"></div>
            </div>
          </span>
          <span class="four">4</span>
        </div>
      </div>

      <!-- Messaggio principale -->
      <h1 class="title">Oops! Pagina non trovata</h1>
      
      <!-- Sottotitolo -->
      <p class="subtitle">
        La pagina che stai cercando sembra essere andata in vacanza! 🏖️<br>
        Forse è il momento di tornare alla base operativa.
      </p>

      <!-- Bottoni di navigazione -->
      <div class="actions">
        <router-link to="/" class="btn btn-primary">
          🏠 Torna alla Home
        </router-link>
        <button @click="$router.go(-1)" class="btn btn-secondary">
          ← Indietro
        </button>
      </div>

      <!-- Suggerimenti -->
      <div class="suggestions">
        <h3>Cosa puoi fare:</h3>
        <ul>
          <li>🔍 Controlla l'URL nella barra degli indirizzi</li>
          <li>📋 Vai alla lista dei contatti dalla Home</li>
          <li>🆕 Aggiungi un nuovo contatto</li>
        </ul>
      </div>
    </div>

    <!-- Decorazioni di sfondo -->
    <div class="floating-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
      <div class="shape shape-4"></div>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease-out;
}

.not-found-container.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.not-found-content {
  text-align: center;
  color: white;
  max-width: 600px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 10;
}

.icon-container {
  margin-bottom: 30px;
}

.number-404 {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 120px;
  font-weight: bold;
  margin-bottom: 20px;
}

.four {
  color: #fff;
  text-shadow: 0 5px 10px rgba(0, 0, 0, 0.3);
  animation: bounce 2s infinite;
}

.four:nth-child(3) {
  animation-delay: 0.2s;
}

.zero {
  position: relative;
  display: inline-block;
  width: 120px;
  height: 120px;
  margin: 0 20px;
}

.face {
  width: 100%;
  height: 100%;
  border: 8px solid white;
  border-radius: 50%;
  position: relative;
  background: transparent;
  animation: wobble 3s infinite;
}

.eyes {
  display: flex;
  justify-content: space-around;
  margin-top: 25px;
}

.eye {
  width: 15px;
  height: 15px;
  background: white;
  border-radius: 50%;
  animation: blink 4s infinite;
}

.mouth {
  width: 40px;
  height: 20px;
  border: 3px solid white;
  border-top: none;
  border-radius: 0 0 40px 40px;
  margin: 15px auto 0;
  animation: sad 2s infinite alternate;
}

.title {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  animation: glow 2s infinite alternate;
}

.subtitle {
  font-size: 18px;
  margin-bottom: 40px;
  line-height: 1.6;
  opacity: 0.9;
}

.actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.btn {
  padding: 15px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-primary {
  background: linear-gradient(45deg, #4CAF50, #45a049);
  color: white;
  box-shadow: 0 4px 15px rgba(76, 175, 80, 0.4);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(76, 175, 80, 0.6);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-3px);
}

.suggestions {
  text-align: left;
  background: rgba(255, 255, 255, 0.1);
  padding: 25px;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.suggestions h3 {
  margin-bottom: 15px;
  color: #fff;
  font-size: 20px;
}

.suggestions ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.suggestions li {
  margin-bottom: 10px;
  padding: 8px 0;
  font-size: 16px;
  opacity: 0.9;
}

.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s infinite ease-in-out;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 60px;
  height: 60px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.shape-3 {
  width: 40px;
  height: 40px;
  top: 80%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 100px;
  height: 100px;
  top: 10%;
  right: 30%;
  animation-delay: 1s;
}

/* Animazioni */
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes wobble {
  0% { transform: rotate(0deg); }
  25% { transform: rotate(5deg); }
  50% { transform: rotate(0deg); }
  75% { transform: rotate(-5deg); }
  100% { transform: rotate(0deg); }
}

@keyframes blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}

@keyframes sad {
  0% { transform: scaleY(1); }
  100% { transform: scaleY(0.8); }
}

@keyframes glow {
  0% { text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3); }
  100% { text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 255, 255, 0.5); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(120deg); }
  66% { transform: translateY(20px) rotate(240deg); }
}

/* Responsive */
@media (max-width: 768px) {
  .not-found-content {
    margin: 20px;
    padding: 30px;
  }
  
  .number-404 {
    font-size: 80px;
  }
  
  .zero {
    width: 80px;
    height: 80px;
    margin: 0 10px;
  }
  
  .title {
    font-size: 32px;
  }
  
  .actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 250px;
  }
}
</style>