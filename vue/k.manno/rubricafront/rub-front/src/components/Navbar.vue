<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const isMenuOpen = ref(false)
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }

const route = useRoute()

const activeLink = computed(() => {
  // ritorna 'home', 'dati' o 'inserisci' in base al path
  if (route.path === '/') return 'home'
  if (route.path.startsWith('/dati')) return 'dati'
  if (route.path.startsWith('/inserisci')) return 'inserisci'
  return ''
})

const closeMenu = () => { isMenuOpen.value = false }
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-logo">
        <router-link to="/">Rubrica</router-link>
      </div>

      <button class="nav-toggle" @click="toggleMenu" aria-label="Toggle menu">
        <span :class="{ 'active': isMenuOpen }"></span>
        <span :class="{ 'active': isMenuOpen }"></span>
        <span :class="{ 'active': isMenuOpen }"></span>
      </button>

      <ul class="nav-menu" :class="{ 'active': isMenuOpen }">
        <li class="nav-item">
          <router-link
            to="/"
            class="nav-link"
            :class="{ active: activeLink === 'home' }"
            @click.native="closeMenu"
          >Home</router-link>
        </li>
        <li class="nav-item">
          <router-link
            to="/dati"
            class="nav-link"
            :class="{ active: activeLink === 'dati' }"
            @click.native="closeMenu"
          >Dati</router-link>
        </li>
  
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #333;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
  box-sizing: border-box;
}

.nav-container {
  max-width: 100%;
  margin: 0;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
}

.nav-logo a {
  color: #fff;
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  transition: color 0.3s ease;
}

.nav-logo a:hover {
  color: #4CAF50;
}

.nav-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.nav-item {
  margin: 0;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  display: block;
}

.nav-link:hover {
  background-color: #555;
  color: #4CAF50;
}

.nav-link.active {
  background-color: #4CAF50;
  color: #fff;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  gap: 4px;
  z-index: 1001;
}

.nav-toggle span {
  width: 25px;
  height: 3px;
  background-color: #fff;
  transition: all 0.3s ease;
  border-radius: 2px;
}

/* Responsive */
@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    left: -100%;
    top: 0;
    flex-direction: column;
    background-color: #333;
    width: 100%;
    height: 100vh;
    text-align: center;
    transition: left 0.3s ease;
    box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
    padding-top: 80px;
    gap: 0;
    justify-content: flex-start;
  }

  .nav-menu.active {
    left: 0;
  }

  .nav-item {
    margin: 0.5rem 0;
    width: 100%;
  }

  .nav-link {
    width: 100%;
    padding: 1rem;
  }

  .nav-toggle span.active:nth-child(1) {
    transform: rotate(-45deg) translate(-5px, 6px);
  }

  .nav-toggle span.active:nth-child(2) {
    opacity: 0;
  }

  .nav-toggle span.active:nth-child(3) {
    transform: rotate(45deg) translate(-5px, -6px);
  }
}
</style>