<script setup>
import { ref, watch } from 'vue';

// Props per ricevere dati dal componente padre
const props = defineProps({
  contact: {
    type: Object,
    default: null
  },
  isEdit: {
    type: Boolean,
    default: false
  }
});

// Eventi che il componente può emettere
const emit = defineEmits(['save', 'cancel']);

// Dati del form - USA _id invece di id
const formData = ref({
  _id: null,
  name: '',
  surname: '',
  email: '',
  phone: ''
});

// Watch per popolare il form quando si modifica un contatto
watch(() => props.contact, (newContact) => {
  if (newContact) {
    formData.value = { 
      _id: newContact._id, // Cambiato da id a _id
      name: newContact.name,
      surname: newContact.surname || '',
      email: newContact.email,
      phone: newContact.phone
    };
  } else {
    formData.value = {
      _id: null,
      name: '',
      surname: '',
      email: '',
      phone: ''
    };
  }
}, { immediate: true });

// Validazione del telefono in tempo reale
const validatePhoneInput = (event) => {
  const value = event.target.value;
  // Permetti solo numeri, +, spazi, trattini, punti e parentesi
  // Il + è permesso solo all'inizio
  const phonePattern = /^(\+)?[0-9\s\-\(\)\.]*$/;
  
  if (!phonePattern.test(value)) {
    // Rimuovi i caratteri non validi
    const cleanValue = value.replace(/[^+0-9\s\-\(\)\.]/g, '');
    // Se c'è un + che non è all'inizio, rimuovilo
    const finalValue = cleanValue.replace(/(?<!^)\+/g, '');
    formData.value.phone = finalValue;
    event.target.value = finalValue;
  }
};

// Funzione per salvare
const handleSave = () => {
  emit('save', formData.value);
};

// Funzione per annullare
const handleCancel = () => {
  emit('cancel');
};
</script>

<template>
  <div class="form-container">
    <h2>{{ isEdit ? 'Modifica Contatto' : 'Nuovo Contatto' }}</h2>
    
    <!-- Debug per vedere l'ID -->
    <p v-if="isEdit" style="font-size: 12px; color: #666;">ID: {{ formData._id }}</p>
    
    <form @submit.prevent="handleSave" class="contact-form">
      <div class="form-group">
        <label for="name">Nome:</label>
        <input 
          id="name"
          v-model="formData.name" 
          type="text" 
          required 
          placeholder="Inserisci il nome"
        />
      </div>

      <div class="form-group">
        <label for="surname">Cognome:</label>
        <input 
          id="surname"
          v-model="formData.surname" 
          type="text" 
          required 
          placeholder="Inserisci il cognome"
        />
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          id="email"
          v-model="formData.email" 
          type="email" 
          required 
          placeholder="Inserisci l'email"
        />
      </div>

      <div class="form-group">
        <label for="phone">Telefono:</label>
        <input 
          id="phone"
          v-model="formData.phone" 
          type="tel" 
          required 
          pattern="^\+?[0-9\s\-\(\)\.]*$"
          title="Inserisci un numero di telefono valido (solo numeri, spazi, trattini, parentesi e + opzionale all'inizio)"
          placeholder="Inserisci il telefono (es: +39 123 456 7890)"
          @input="validatePhoneInput"
        />
      </div>

      <div class="form-buttons">
        <button type="submit" class="save-button">
          {{ isEdit ? 'Aggiorna' : 'Salva' }}
        </button>
        <button type="button" @click="handleCancel" class="cancel-button">
          Annulla
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

.form-group input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
}

.form-buttons {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.save-button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.save-button:hover {
  background-color: #45a049;
}

.cancel-button {
  background-color: #f44336;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.cancel-button:hover {
  background-color: #da190b;
}
</style>