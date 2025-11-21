<template>
    <div class="contatti-container">
      <h1>Lista Contatti</h1>
  
      <button class="btn insert" @click="openInsertModal">
        Inserisci Nuovo Contatto
      </button>
  
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Cognome</th>
            <th>Telefono</th>
            <th>Email</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="contact in contacts" :key="contact._id">
            <td>{{ contact.nome }}</td>
            <td>{{ contact.cognome }}</td>
            <td>{{ contact.telefono }}</td>
            <td>{{ contact.email }}</td>
            <td>
              <button class="btn update" @click="openUpdateModal(contact)">Update</button>
              <button class="btn delete" @click="openDeleteModal(contact)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
  
      <!-- Modale Inserisci -->
      <div v-if="isInsertModalOpen" class="modal-overlay">
        <div class="modal">
          <h2>Inserisci Nuovo Contatto</h2>
          <form @submit.prevent="submitInsert">
            <label>Nome</label>
            <input v-model="newContact.nome" required />
  
            <label>Cognome</label>
            <input v-model="newContact.cognome" required />
  
            <label>Telefono</label>
            <input v-model="newContact.telefono" required />
  
            <label>Email</label>
            <input v-model="newContact.email" type="email" required />
  
            <div class="modal-buttons">
              <button type="submit" class="btn insert">Salva</button>
              <button type="button" class="btn delete" @click="closeInsertModal">Annulla</button>
            </div>
          </form>
        </div>
      </div>
  
      <!-- Modale Update -->
      <div v-if="isUpdateModalOpen" class="modal-overlay">
        <div class="modal">
          <h2>Aggiorna Contatto</h2>
          <form @submit.prevent="submitUpdate">
            <label>Nome</label>
            <input v-model="modalContact.nome" required />
  
            <label>Cognome</label>
            <input v-model="modalContact.cognome" required />
  
            <label>Telefono</label>
            <input v-model="modalContact.telefono" required />
  
            <label>Email</label>
            <input v-model="modalContact.email" type="email" required />
  
            <div class="modal-buttons">
              <button type="submit" class="btn update">Salva</button>
              <button type="button" class="btn delete" @click="closeUpdateModal">Annulla</button>
            </div>
          </form>
        </div>
      </div>
  
      <!-- Modale Conferma Delete -->
      <div v-if="isDeleteModalOpen" class="modal-overlay">
        <div class="modal">
          <h2>Sei sicuro di voler cancellare?</h2>
          <p><strong>{{ contactToDelete?.nome }} {{ contactToDelete?.cognome }}</strong></p>
          <div class="modal-buttons">
            <button class="btn delete" @click="confirmDelete">Sì, elimina</button>
            <button class="btn update" @click="closeDeleteModal">No, annulla</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, reactive, onMounted } from 'vue'
  import api from '../services/api'
  
  interface Contact {
    _id?: string
    nome: string
    cognome: string
    telefono: string
    email: string
  }
  
  const contacts = ref<Contact[]>([])
  
  const fetchContacts = async () => {
    try {
      const response = await api.get('/api/contacts')
      contacts.value = response.data
    } catch (error) {
      console.error('Errore nella connessione:', error)
    }
  }
  
  onMounted(fetchContacts)
  
  // ---------- Modale Update ----------
  const isUpdateModalOpen = ref(false)
  const modalContact = reactive<Contact>({
    _id: '',
    nome: '',
    cognome: '',
    telefono: '',
    email: ''
  })
  
  const openUpdateModal = (contact: Contact) => {
    Object.assign(modalContact, contact)
    isUpdateModalOpen.value = true
  }
  
  const closeUpdateModal = () => {
    isUpdateModalOpen.value = false
  }
  
  const submitUpdate = async () => {
    try {
      await api.put(`/api/contacts/${modalContact._id}`, modalContact)
      isUpdateModalOpen.value = false
      fetchContacts()
    } catch (error) {
      console.error('Errore aggiornamento contatto:', error)
      alert('Errore durante l\'aggiornamento')
    }
  }
  
  // ---------- Modale Insert ----------
  const isInsertModalOpen = ref(false)
  const newContact = reactive<Contact>({
    nome: '',
    cognome: '',
    telefono: '',
    email: ''
  })
  
  const openInsertModal = () => {
    Object.assign(newContact, { nome: '', cognome: '', telefono: '', email: '' })
    isInsertModalOpen.value = true
  }
  
  const closeInsertModal = () => {
    isInsertModalOpen.value = false
  }
  
  const submitInsert = async () => {
    try {
      await api.post('/api/contacts', newContact)
      isInsertModalOpen.value = false
      fetchContacts()
    } catch (error) {
      console.error('Errore inserimento contatto:', error)
      alert('Errore durante l\'inserimento')
    }
  }
  
  // ---------- Modale Delete ----------
  const isDeleteModalOpen = ref(false)
  const contactToDelete = ref<Contact | null>(null)
  
  const openDeleteModal = (contact: Contact) => {
    contactToDelete.value = contact
    isDeleteModalOpen.value = true
  }
  
  const closeDeleteModal = () => {
    isDeleteModalOpen.value = false
    contactToDelete.value = null
  }
  
  const confirmDelete = async () => {
    if (!contactToDelete.value?._id) return
    try {
      await api.delete(`/api/contacts/${contactToDelete.value._id}`)
      closeDeleteModal()
      fetchContacts()
    } catch (error) {
      console.error('Errore eliminazione contatto:', error)
      alert('Errore durante la cancellazione')
    }
  }
  </script>
  
  <style scoped>
  .contatti-container {
    max-width: 900px;
    margin: 2rem auto;
    padding: 1rem;
  }
  
  h1 {
    text-align: center;
    margin-bottom: 1rem;
  }
  
  button.btn {
    padding: 0.4rem 0.8rem;
    margin: 0 0.2rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: all 0.2s ease-in-out;
  }
  
  button.btn.insert {
    margin-bottom: 1rem;
    background-color: #28a745;
    color: white;
  }
  
  button.btn.update {
    background-color: #007bff;
    color: white;
  }
  
  button.btn.delete {
    background-color: #dc3545;
    color: white;
  }
  
  button.btn:hover {
    opacity: 0.9;
    transform: scale(1.03);
  }
  
  table {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
  
  th, td {
    padding: 0.75rem 1rem;
    border: 1px solid #ddd;
    text-align: left;
  }
  
  th {
    background-color: #007bff;
    color: white;
  }
  
  tbody tr:nth-child(even) {
    background-color: #f8f8f8;
  }
  
  /* Stili modali */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  
  .modal {
    background-color: white;
    padding: 2rem;
    border-radius: 12px;
    width: 400px;
    max-width: 90%;
    text-align: center;
  }
  
  .modal form {
    display: flex;
    flex-direction: column;
  }
  
  .modal label {
    margin-top: 0.5rem;
    margin-bottom: 0.2rem;
    font-weight: bold;
  }
  
  .modal input {
    padding: 0.5rem;
    border-radius: 6px;
    border: 1px solid #ccc;
  }
  
  .modal-buttons {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1rem;
  }
  </style>
  