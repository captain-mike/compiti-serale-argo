<script setup lang="ts">
import { defineProps } from 'vue'
import { useRouter } from 'vue-router'
import { ref } from 'vue'


const router = useRouter()
const menuOpen = ref(false)

const login = () => {
  router.push('/dati') 
}
</script>

<template>
    <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <span class="text-2xl font-bold text-blue-600"><h1>Rubrica</h1></span>
        </div>

    

        <!-- Hamburger -->
        <button @click="menuOpen = !menuOpen" class="md:hidden">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

  </nav>



  <div class="home-container">
    <div class="card">
      <h1>Benvenuto nella Rubrica</h1>
      <div class="buttons">
        <button class="btn primary" @click="login">Accedi</button>
       
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container { display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #5b6875; }
.card { background-color: white; padding: 3rem; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); text-align: center; max-width: 400px; width: 90%; }
.card h1 { margin-bottom: 2rem; font-size: 1.8rem; color: #333; }
.buttons { display: flex; justify-content: center; gap: 1rem; }
.btn { padding: 0.75rem 1.5rem; border: none; border-radius: 8px; font-size: 1rem; cursor: pointer; transition: all 0.2s ease-in-out; }
.btn.primary { background-color: #007bff; color: white; }
.btn.secondary { background-color: #6c757d; color: white; }
.btn:hover { opacity: 0.9; transform: scale(1.03); }
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}


.logo span {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2563eb;
  cursor: pointer;
}

/* Menu Desktop */
.nav-menu {
  display: none;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  padding: 0.5rem 0.75rem;
  transition: color 0.3s ease;
  position: relative;
}

.nav-link:hover,
.nav-link.active {
  color: #2563eb;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  right: 0;
  height: 3px;
  background-color: #2563eb;
}

.btn-login {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-login:hover {
  background-color: #1d4ed8;
}

.hamburger {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.hamburger span {
  width: 25px;
  height: 3px;
  background-color: #4b5563;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.hamburger:hover span {
  background-color: #2563eb;
}

/* Menu Mobile */
.mobile-menu {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-top: 1px solid #e5e7eb;
  padding: 1rem 0;
}

.mobile-link {
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
}

.mobile-link:hover {
  background-color: #eff6ff;
  color: #2563eb;
}

.mobile-btn {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  margin: 0.5rem 1rem 0;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.3s ease;
}

.mobile-btn:hover {
  background-color: #1d4ed8;
}

@media (min-width: 768px) {
  .nav-menu {
    display: flex;
  }

  .hamburger {
    display: none;
  }

  .mobile-menu {
    display: none !important;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-menu {
  animation: fadeIn 0.3s ease;
}


</style>
