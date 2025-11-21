<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useContacts } from './api/useContacts.js'

const route = useRoute()
const contacts = ref([])

// Recupera tutti i contatti per il menu di navigazione
const getAllContacts = async () => {
  try {
    console.log('Caricamento contatti per il menu...')
    const data = await useContacts.getAll()
    contacts.value = data || []
    console.log('Contatti caricati:', contacts.value.length)
  } catch (error) {
    console.error('Errore nel recupero dei contatti:', error)
    contacts.value = []
  }
}

// Ricarica i contatti quando si naviga (per aggiornare il menu)
watch(() => route.path, () => {
  getAllContacts()
})

onMounted(() => {
  getAllContacts()
})
</script>

<template>
  <div class="app-container">
    <nav class="navigation">
      <router-link to="/" class="nav-link">📋 Home</router-link>
      <router-link 
        v-for="contact in contacts" 
        :key="contact._id"
        :to="`/contact/${contact._id}`" 
        class="nav-link contact-link"
      >
        👤 {{ contact.name }} {{ contact.surname }}
      </router-link>
      <span v-if="contacts.length === 0" class="no-contacts">
        Nessun contatto disponibile
      </span>
    </nav>
    
    <!-- Qui vengono renderizzate le varie pagine -->
    <router-view />
  </div>
</template>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.navigation {
  margin-bottom: 30px;
  padding: 20px 0;
  border-bottom: 1px solid #eee;
}

.nav-link {
  margin-right: 20px;
  text-decoration: none;
  color: #333;
  font-weight: bold;
  padding: 10px 15px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: #4CAF50;
  color: white;
}

.contact-link {
  font-size: 14px;
  padding: 8px 12px;
  margin-right: 10px;
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
}

.contact-link:hover {
  background-color: #4CAF50;
  border-color: #4CAF50;
}

.no-contacts {
  color: #667;
  font-style: italic;
  padding: 8px 12px;
}
</style>
