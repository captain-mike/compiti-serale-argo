<template>
  <div class="container">
      <h1>Rubrica Contatti</h1>

      <!-- Ricerca -->
      <input
        type="text"
        v-model="searchQuery"
        placeholder="Cerca contatti..."
        class="search"
      />

      <!-- Messaggi -->
      <div v-if="loading" class="alert">Caricamento...</div>
      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>

      <!-- Form -->
      <div class="card">
        <h2>{{ editingContact ? 'Modifica Contatto' : 'Nuovo Contatto' }}</h2>
        <form @submit.prevent="saveContact" class="form">
          <input
            type="text"
            v-model="form.name"
            placeholder="Nome"
            required
          />
          <input
            type="email"
            v-model="form.email"
            placeholder="Email"
            required
          />
          <input
            type="tel"
            v-model="form.phone"
            placeholder="Telefono"
            required
          />
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">
              {{ editingContact ? 'Salva' : 'Aggiungi' }}
            </button>
            <button
              v-if="editingContact"
              type="button"
              @click="cancelEdit"
              class="btn btn-secondary"
            >
              Annulla
            </button>
          </div>
        </form>
      </div>

      <!-- Tabella -->
      <div v-if="!loading && !error" class="card">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefono</th>
              <th class="actions-header">Azioni</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="filteredContacts.length === 0">
              <td colspan="4" style="text-align: center; color: #999;">
                Nessun contatto trovato
              </td>
            </tr>
            <tr v-for="contact in filteredContacts" :key="contact._id">
              <td>{{ contact.name }}</td>
              <td>{{ contact.email }}</td>
              <td>{{ contact.phone }}</td>
              <td class="actions-cell">
                <button @click="editContact(contact)" class="btn-small btn-edit">
                  Modifica
                </button>
                <button @click="deleteContact(contact._id)" class="btn-small btn-delete">
                  Elimina
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { contactsApi } from '../services/api.js';

const contacts = ref([]);
const loading = ref(true);
const error = ref(null);
const successMessage = ref(null);
const searchQuery = ref('');
const editingContact = ref(null);

const form = ref({
  name: '',
  email: '',
  phone: ''
});

const filteredContacts = computed(() => {
  if (!searchQuery.value) {
    return contacts.value;
  }
  const query = searchQuery.value.toLowerCase();
  return contacts.value.filter(contact =>
    contact.name.toLowerCase().includes(query) ||
    contact.email.toLowerCase().includes(query) ||
    contact.phone.toLowerCase().includes(query)
  );
});

const loadContacts = async () => {
  try {
    loading.value = true;
    error.value = null;
    contacts.value = await contactsApi.getAll();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const saveContact = async () => {
  try {
    error.value = null;
    successMessage.value = null;

    if (editingContact.value) {
      await contactsApi.update(editingContact.value._id, form.value);
      successMessage.value = 'Contatto modificato!';
    } else {
      await contactsApi.create(form.value);
      successMessage.value = 'Contatto aggiunto!';
    }

    resetForm();
    await loadContacts();

    setTimeout(() => {
      successMessage.value = null;
    }, 3000);
  } catch (err) {
    error.value = err.message;
  }
};

const editContact = (contact) => {
  editingContact.value = contact;
  form.value = {
    name: contact.name,
    email: contact.email,
    phone: contact.phone
  };
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const cancelEdit = () => {
  resetForm();
};

const deleteContact = async (id) => {
  if (!confirm('Sei sicuro di voler eliminare questo contatto?')) {
    return;
  }

  try {
    error.value = null;
    successMessage.value = null;
    await contactsApi.delete(id);
    successMessage.value = 'Contatto eliminato!';
    await loadContacts();

    setTimeout(() => {
      successMessage.value = null;
    }, 3000);
  } catch (err) {
    error.value = err.message;
  }
};

const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: ''
  };
  editingContact.value = null;
};

onMounted(() => {
  loadContacts();
});
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 30px;
  text-align: center;
}

h2 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
}

.search {
  width: 100%;
  max-width: 400px;
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 20px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.search:focus {
  outline: none;
  border-color: #4CAF50;
}

.alert {
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
}

.alert-error {
  background-color: #ffebee;
  color: #c62828;
  border: 1px solid #ef5350;
}

.alert-success {
  background-color: #e8f5e9;
  color: #2e7d32;
  border: 1px solid #66bb6a;
}

.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 24px;
  margin-bottom: 24px;
}

.form {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px;
  align-items: center;
}

.form input {
  padding: 10px 12px;
  font-size: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.form input:focus {
  outline: none;
  border-color: #4CAF50;
}

.form-actions {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 10px 20px;
  font-size: 15px;
  font-weight: 500;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-primary:hover {
  background-color: #45a049;
}

.btn-secondary {
  background-color: #f0f0f0;
  color: #333;
}

.btn-secondary:hover {
  background-color: #e0e0e0;
}

.btn-small {
  padding: 6px 12px;
  font-size: 13px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  margin-right: 6px;
}

.btn-edit {
  background-color: #2196F3;
  color: white;
}

.btn-edit:hover {
  background-color: #1976D2;
}

.btn-delete {
  background-color: #f44336;
  color: white;
}

.btn-delete:hover {
  background-color: #d32f2f;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: #f5f5f5;
}

th {
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
  color: #555;
  font-size: 14px;
  border-bottom: 2px solid #ddd;
}

td {
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  color: #333;
  font-size: 15px;
}

tbody tr:hover {
  background-color: #fafafa;
}

tbody tr:last-child td {
  border-bottom: none;
}

.actions-header {
  text-align: right;
}

.actions-cell {
  text-align: right;
}

@media (max-width: 1024px) {
  .form {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 20px 10px;
  }
}
</style>
