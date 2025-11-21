<template>
  <div class="detail-container">
    <div v-if="loading" class="loading">Caricamento...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else-if="contact">
      <!-- Modalità visualizzazione -->
      <div v-if="!isEditing" class="view-mode">
        <div class="field">
          <label>Nome</label>
          <p>{{ contact.name }}</p>
        </div>

        <div class="field">
          <label>Telefono</label>
          <p>{{ contact.phone }}</p>
        </div>

        <div class="field">
          <label>Email</label>
          <p>{{ contact.email || 'Non specificata' }}</p>
        </div>

        <div v-if="contact.address" class="field">
          <label>Indirizzo</label>
          <p>{{ contact.address }}</p>
        </div>

        <div v-if="contact.city" class="field">
          <label>Città</label>
          <p>{{ contact.city }}</p>
        </div>

        <div v-if="contact.notes" class="field">
          <label>Note</label>
          <p>{{ contact.notes }}</p>
        </div>

        <div class="button-group">
          <button @click="isEditing = true" class="btn-edit">✏️ Modifica</button>
          <button @click="goBack" class="btn-back">← Torna alla lista</button>
        </div>
      </div>

      <!-- Modalità modifica -->
      <div v-else class="edit-mode">
        <form @submit.prevent="saveContact">
          <div class="form-field">
            <label>Nome *</label>
            <input v-model="editForm.name" required />
          </div>

          <div class="form-field">
            <label>Telefono *</label>
            <input v-model="editForm.phone" required />
          </div>

          <div class="form-field">
            <label>Email</label>
            <input v-model="editForm.email" type="email" />
          </div>

          <div class="form-field">
            <label>Indirizzo</label>
            <input v-model="editForm.address" placeholder="Opzionale" />
          </div>

          <div class="form-field">
            <label>Città</label>
            <input v-model="editForm.city" placeholder="Opzionale" />
          </div>

          <div class="form-field">
            <label>Note</label>
            <textarea v-model="editForm.notes" rows="3" placeholder="Opzionale"></textarea>
          </div>

          <div class="button-group">
            <button type="submit" class="btn-save">💾 Salva</button>
            <button type="button" @click="cancelEdit" class="btn-cancel">✕ Annulla</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const API_URL = 'http://localhost:3000/api/contacts'

const contact = ref(null)
const editForm = ref({})
const isEditing = ref(false)
const loading = ref(true)
const error = ref(null)

async function fetchContact() {
  try {
    loading.value = true
    error.value = null
    const res = await fetch(`${API_URL}/${route.params.id}`)

    if (!res.ok) throw new Error('Contatto non trovato')

    contact.value = await res.json()
    editForm.value = { ...contact.value }
  } catch (err) {
    error.value = err.message
    console.error('❌ Errore:', err)
  } finally {
    loading.value = false
  }
}

async function saveContact() {
  try {
    const res = await fetch(`${API_URL}/${route.params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm.value)
    })

    if (!res.ok) throw new Error('Errore nell\'aggiornamento')

    contact.value = await res.json()
    isEditing.value = false
    alert('✅ Contatto aggiornato con successo!')
  } catch (err) {
    error.value = err.message
    console.error('❌ Errore:', err)
  }
}

function cancelEdit() {
  editForm.value = { ...contact.value }
  isEditing.value = false
}

function goBack() {
  router.push('/')
}

onMounted(fetchContact)
</script>

<style scoped>
.detail-container {
  margin-top: 20px;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  font-size: 18px;
}

.error {
  color: #e74c3c;
}

.view-mode .field {
  margin-bottom: 20px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #6b8e23; /* Verde oliva */
  transition: 0.2s;
}

.view-mode .field:hover {
  background: #f0f8f0;
  border-left-width: 6px;
}

.view-mode label {
  display: block;
  font-weight: bold;
  color: #555;
  margin-bottom: 5px;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.view-mode p {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.form-field {
  margin-bottom: 15px;
}

.form-field label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: 0.2s;
}

.form-field input:focus,
.form-field textarea:focus {
  outline: none;
  border-color: #6b8e23; /* Verde oliva al focus */
  box-shadow: 0 0 0 3px rgba(107, 142, 35, 0.1);
}

.form-field textarea {
  resize: vertical;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

button {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: 0.3s;
}

.btn-edit {
  background: #d4a017; /* Color senape/mostarda */
  color: white;
}

.btn-edit:hover {
  background: #b8860b; /* Senape scuro */
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(212, 160, 23, 0.4);
}

.btn-save {
  background: #6b8e23; /* Verde oliva */
  color: white;
}

.btn-save:hover {
  background: #556b2f; /* Verde oliva scuro */
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(107, 142, 35, 0.4);
}

.btn-back {
  background: #95a5a6; /* Grigio */
  color: white;
}

.btn-back:hover {
  background: #7f8c8d;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(149, 165, 166, 0.4);
}

.btn-cancel {
  background: #8b4513;
  color: white;
}

.btn-cancel:hover {
  background: #6b3410;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(231, 76, 60, 0.4);
}
</style>