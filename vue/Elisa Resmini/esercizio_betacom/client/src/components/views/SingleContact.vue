<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useContacts } from '../../api/useContacts.js'
import ContactForm from '../ContactForm.vue'
import LoadingSpinner from '../LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()

const contact = ref(null)
const loading = ref(true)
const saving = ref(false)
const error = ref(null)
const isEditing = ref(false)

// Recupera il contatto dal server
const fetchContact = async () => {
  try {
    loading.value = true
    error.value = null
    isEditing.value = false // Chiudi la modalità modifica quando cambi contatto
    const contactId = route.params.id
    console.log('Caricando contatto con ID:', contactId) // Debug
    const data = await useContacts.getById(contactId)
    contact.value = data
    console.log('Contatto caricato:', data) // Debug
  } catch (err) {
    console.error('Errore nel caricamento del contatto:', err)
    // Se il contatto non viene trovato, reindirizza alla pagina 404
    if (err.message?.includes('404') || err.message?.includes('not found')) {
      router.push('/404')
    } else {
      // Per altri errori, reindirizza comunque alla 404
      router.push('/404')
    }
  } finally {
    loading.value = false
  }
}

// Attiva modalità modifica
const startEdit = () => {
  isEditing.value = true
}

// Annulla modifica
const cancelEdit = () => {
  isEditing.value = false
}

// Salva le modifiche
const handleSave = async (contactData) => {
  try {
    saving.value = true;
    const { _id, ...dataToSend } = contactData;
    await useContacts.update(_id, dataToSend)
    // Ricarica i dati aggiornati dal server
    await fetchContact()
    isEditing.value = false
  } catch (err) {
    error.value = 'Errore nel salvataggio delle modifiche'
    console.error('Errore:', err)
  } finally {
    saving.value = false;
  }
}

// Elimina contatto
const deleteContact = async () => {
  if (confirm('Sei sicuro di voler eliminare questo contatto?')) {
    try {
      await useContacts.delete(contact.value._id)
      router.push('/')
    } catch (err) {
      error.value = 'Errore nell\'eliminazione del contatto'
      console.error('Errore:', err)
    }
  }
}

// Torna alla lista
const goBack = () => {
  router.push('/')
}

// Watcher per reagire ai cambiamenti dell'ID nella route
watch(() => route.params.id, (newId, oldId) => {
  if (newId !== oldId) {
    console.log('ID cambiato da', oldId, 'a', newId) // Debug
    fetchContact()
  }
})

onMounted(() => {
  fetchContact()
})
</script>

<template>
  <div class="single-contact">
    <!-- Loading per il salvataggio -->
    <LoadingSpinner 
      v-if="saving" 
      :fullScreen="true" 
      text="Salvando modifiche..." 
    />
    
    <!-- Loading state -->
    <LoadingSpinner 
      v-if="loading" 
      text="Caricando contatto..." 
    />

    <!-- Contact data -->
    <div v-else-if="contact" class="contact-detail">
      <!-- Header con navigazione -->
      <div class="header">
        <button @click="goBack" class="btn btn-back">← Torna alla lista</button>
        <h1>{{ contact.name }} {{ contact.surname }}</h1>
      </div>

      <!-- Visualizzazione normale -->
      <div v-if="!isEditing" class="view-mode">
        <div class="contact-card">
          <div class="contact-avatar">
            {{ contact.name?.charAt(0)?.toUpperCase() }}{{ contact.surname?.charAt(0)?.toUpperCase() }}
          </div>
          
          <div class="contact-info">
            <h2>{{ contact.name }} {{ contact.surname }}</h2>
            <p class="email">
              <span class="label">Email:</span> 
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </p>
            <p class="phone">
              <span class="label">Telefono:</span> {{ contact.phone }}
            </p>
            <p class="id">
              <span class="label">ID:</span> {{ contact._id }}
            </p>
          </div>
        </div>

        <div class="actions">
          <button @click="startEdit" class="btn btn-primary">✏️ Modifica</button>
          <button @click="deleteContact" class="btn btn-danger">🗑️ Elimina</button>
        </div>
      </div>

      <!-- Modalità modifica -->
      <div v-else class="edit-mode">
        <ContactForm
          :contact="contact"
          :isEdit="true"
          @save="handleSave"
          @cancel="cancelEdit"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.single-contact {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}



.header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.btn-back {
  background: #6c757d;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
}

.btn-back:hover {
  background: #5a6268;
}

.contact-card {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.contact-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4CAF50, #45a049);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: white;
}

.contact-info h2 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 28px;
}

.contact-info p {
  margin: 8px 0;
  font-size: 16px;
}

.label {
  font-weight: bold;
  color: #666;
}

.email a {
  color: #4CAF50;
  text-decoration: none;
}

.email a:hover {
  text-decoration: underline;
}

.id {
  color: #888;
  font-family: monospace;
}

.actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: background-color 0.3s;
}

.btn-primary {
  background: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background: #45a049;
}

.btn-danger {
  background: #e74c3c;
  color: white;
}

.btn-danger:hover {
  background: #c0392b;
}

.btn-success {
  background: #28a745;
  color: white;
}

.btn-success:hover {
  background: #218838;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
}

.edit-mode {
  margin-top: 20px;
}
</style>