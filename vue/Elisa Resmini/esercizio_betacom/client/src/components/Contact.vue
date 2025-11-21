<template>
  <div class="contact-card">
    <h2>{{ contact.name }} {{ contact.surname }}</h2>
    <p><strong>Email:</strong> {{ contact.email }}</p>
    <p><strong>Telefono:</strong> {{ contact.phone }}</p>
    
      <router-link :to="`/contact/${contact._id}`" class="view-button">
        Vedi Dettagli
      </router-link>
    <!-- Debug per vedere l'ID -->
    <!-- <small style="color: #999;">ID: {{ contact._id }}</small> -->
    
    <div class="contact-actions">
      <button @click="handleEdit" class="edit-button btn btn-primary">
        ✏️ Modifica
      </button>
      <button @click="handleDelete" class="delete-button btn btn-danger">
        🗑️ Elimina
      </button>
    </div>
  </div>
</template>

<script setup>
// Definisci le props
const props = defineProps({
  contact: {
    type: Object,
    required: true
  }
});

// Definisci gli eventi che il componente può emettere
const emit = defineEmits(['edit', 'delete']);

// Funzione per gestire la modifica
const handleEdit = () => {
  console.log('Contatto da modificare:', props.contact); // Debug
  emit('edit', props.contact);
};

// Funzione per gestire l'eliminazione
const handleDelete = () => {
  console.log('ID da eliminare:', props.contact._id); // Debug - cambiato in _id
  if (confirm(`Sei sicuro di voler eliminare ${props.contact.name} ${props.contact.surname}?`)) {
    emit('delete', props.contact._id); // <-- CAMBIATO da .id a ._id
  }
};
</script>

<style scoped>
.contact-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
  background-color: #f9f9f9;
}

.contact-card h2 {
  margin: 0 0 10px 0;
  color: #333;
}

.contact-card p {
  margin: 5px 0;
  color: #666;
}

.contact-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
  justify-content: flex-end;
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


.view-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #4CAF50, #45a049);
  color: white;
  padding: 10px 16px;
  text-decoration: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 15px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.view-button:hover {
  background: linear-gradient(135deg, #45a049, #388e3c);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.view-button .icon {
  font-size: 16px;
  transition: transform 0.3s ease;
}

.view-button:hover .icon {
  transform: scale(1.1);
}
</style>
