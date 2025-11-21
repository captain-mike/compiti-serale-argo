<script setup lang="ts">
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import FootBar from './components/FootBar.vue'


const route = useRoute()
</script>

<template>
  
  <Navbar v-if="route.meta.showNavbar" />
  <router-view />
  <FootBar/>
</template>


<style scoped>

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}


.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>