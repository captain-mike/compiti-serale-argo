const API_URL = 'http://localhost:3000/api';

export const contactsApi = {
  async getAll() {
    const response = await fetch(`${API_URL}/contacts`);
    if (!response.ok) {
      throw new Error('Errore nel caricamento dei contatti');
    }
    const data = await response.json();
    return data.data;
  },

  async getById(id) {
    const response = await fetch(`${API_URL}/contacts/${id}`);
    if (!response.ok) {
      throw new Error('Contatto non trovato');
    }
    const data = await response.json();
    return data.data;
  },

  async create(contact) {
    const response = await fetch(`${API_URL}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contact),
    });
    if (!response.ok) {
      throw new Error('Errore nella creazione del contatto');
    }
    const data = await response.json();
    return data.data;
  },

  async update(id, contact) {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contact),
    });
    if (!response.ok) {
      throw new Error('Errore nell\'aggiornamento del contatto');
    }
    const data = await response.json();
    return data.data;
  },

  async delete(id) {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Errore nell\'eliminazione del contatto');
    }
    return true;
  },
};
