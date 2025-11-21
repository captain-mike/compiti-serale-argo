<template>
  <div>
    <form @submit.prevent="addContact" class="contact-form">
      <input v-model="newContact.name" type="text" placeholder="Nome" required />
      <input v-model="newContact.phone" type="text" placeholder="Telefono" required />
      <input v-model="newContact.email" type="email" placeholder="Email" required />
      <button type="submit">Aggiungi</button>
    </form>

    <div v-if="contacts.length" class="contact-list">
      <div v-for="contact in contacts" :key="contact._id" class="contact-card">
        <div class="info">
          <strong>{{ contact.name }}</strong>
          <span>{{ contact.phone }}</span>
          <small>{{ contact.email }}</small>
        </div>
        <div class="actions">
          <button class="detail" @click="viewDetails(contact._id)">👁️</button>
          <button class="delete" @click="deleteContact(contact._id)">✕</button>
        </div>
      </div>
    </div>

    <p v-else class="empty">Nessun contatto presente.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const API_URL = 'http://localhost:3000/api/contacts'

const contacts = ref([])
const newContact = ref({ name: '', phone: '', email: '' })

async function fetchContacts() {
  const res = await fetch(API_URL)
  contacts.value = await res.json()
}

async function addContact() {
  if (!newContact.value.name || !newContact.value.phone) return
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newContact.value)
  })
  newContact.value = { name: '', phone: '', email: '' }
  fetchContacts()
}

async function deleteContact(id) {
  if (!id) return console.error('❌ ID non valido')
  if (!confirm('Sei sicuro di voler eliminare questo contatto?')) return

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Errore durante l\'eliminazione')
    fetchContacts()
  } catch (err) {
    console.error('❌ Errore deleteContact:', err)
  }
}

function viewDetails(id) {
  router.push(`/contact/${id}`)
}

onMounted(fetchContacts)
</script>

<style scoped>
.contact-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.contact-form input {
  flex: 1;
  min-width: 120px;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.contact-form button {
  background: #6b8e23; /* Verde oliva */
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
  font-weight: 600;
}

.contact-form button:hover {
  background: #556b2f; /* Verde oliva scuro */
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(107, 142, 35, 0.3);
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fafafa;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px 15px;
  transition: 0.2s;
}

.contact-card:hover {
  background: #f0f8ff;
  transform: translateX(5px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info strong {
  color: #2c3e50;
  font-size: 16px;
}

.info span {
  color: #6b8e23; /* Verde oliva per il telefono */
  font-weight: 500;
}

.info small {
  color: #7f8c8d;
}

.actions {
  display: flex;
  gap: 8px;
}

.detail {
  background: #6b8e23; /* Verde oliva */
  color: white;
  border: none;
  font-size: 16px;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.detail:hover {
  background: #556b2f;
  transform: scale(1.1);
}

.delete {
  background: #8b4513;
  color: white;
  border: none;
  font-size: 18px;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.delete:hover {
  background: #6b3410;
  transform: scale(1.1);
}

.empty {
  text-align: center;
  color: #888;
  padding: 20px;
  font-style: italic;
}
</style>