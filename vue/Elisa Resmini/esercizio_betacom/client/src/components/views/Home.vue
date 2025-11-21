<script setup>
import { ref, onMounted } from 'vue';
import Contact from '@/components/Contact.vue';
import ContactForm from '@/components/ContactForm.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { useContacts } from '@/api/useContacts.js';

const contacts = ref([]);
const showForm = ref(false);
const editingContact = ref(null);
const loading = ref(false);
const saving = ref(false);

// Funzione per recuperare i dati dall'API
const fetchContacts = async () => {
  try {
    loading.value = true;
    const data = await useContacts.getAll();
    contacts.value = data;
  } catch (error) {
    console.error('Errore nel recupero dei contatti:', error);
  } finally {
    loading.value = false;
  }
};

// Funzione per gestire il salvataggio dal form (nuovo o modifica)
const handleSave = async (contactData) => {
  try {
    saving.value = true;
    
    if (contactData._id) {
      // Modifica contatto esistente
      
      // Rimuovi _id dal body della richiesta
      const { _id, ...dataToSend } = contactData;
      
      await useContacts.update(_id, dataToSend);
    } else {
      // Crea nuovo contatto
      
      // Per la creazione, rimuovi _id se è null
      const { _id, ...dataToSend } = contactData;
      await useContacts.create(dataToSend);
    }
    
    await fetchContacts();
    showForm.value = false;
    editingContact.value = null;
  } catch (error) {
    console.error('Errore nel salvataggio del contatto:', error);
  } finally {
    saving.value = false;
  }
};

// Funzione per gestire l'annullamento dal form
const handleCancel = () => {
  showForm.value = false;
  editingContact.value = null;
};

// Funzione per aprire il form di modifica
const handleEdit = (contact) => {
  editingContact.value = contact;
  showForm.value = true;
};

// Funzione per eliminare un contatto
const handleDelete = async (contactId) => {
  try {
    await useContacts.delete(contactId);
    await fetchContacts();
  } catch (error) {
    console.error('Errore nell\'eliminazione del contatto:', error);
  }
};

// Chiama l'API quando il componente viene montato
onMounted(() => {
  fetchContacts();
});
</script>

<template>
  <div>
    <h1>Lista contatti</h1>
    
    <!-- Loading globale per il salvataggio -->
    <LoadingSpinner 
      v-if="saving" 
      :fullScreen="true" 
      text="Salvando contatto..." 
    />
    
    <!-- Pulsante per mostrare il form -->
    <button 
      v-if="!showForm" 
      @click="showForm = true" 
      class="add-button"
    >
      Aggiungi Contatto
    </button>

    <!-- Form per aggiungere/modificare contatto -->
    <ContactForm
      v-if="showForm"
      :contact="editingContact"
      :isEdit="!!editingContact"
      @save="handleSave"
      @cancel="handleCancel"
    />
    
    <!-- Loading per il caricamento contatti -->
    <LoadingSpinner 
      v-if="loading && !showForm" 
      text="Caricando contatti..." 
    />
    
    <!-- Lista contatti -->
    <div v-else-if="!showForm" class="contacts-list">
      <Contact 
        v-for="contact in contacts" 
        :key="contact._id" 
        :contact="contact"
        @edit="handleEdit"
        @delete="handleDelete"
      />
      
      <!-- Messaggio quando non ci sono contatti -->
      <div v-if="contacts.length === 0" class="no-contacts">
        <h3>📝 Nessun contatto trovato</h3>
        <p>Inizia aggiungendo il tuo primo contatto!</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.add-button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin-bottom: 20px;
}

.add-button:hover {
  background-color: #45a049;
}

.contacts-list {
  margin-top: 20px;
}

.no-contacts {
  text-align: center;
  padding: 40px;
  color: #666;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
}

.no-contacts h3 {
  margin-bottom: 10px;
  color: #495057;
}

.no-contacts p {
  margin: 0;
  font-size: 16px;
}
</style>
