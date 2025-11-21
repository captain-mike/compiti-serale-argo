const API_BASE_URL = "http://localhost:8000";

export const useContacts = {
  // Recupera tutti i contatti
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}/contacts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Errore nel recupero dei contatti:", error);
      throw error;
    }
  },

  // Recupera un singolo contatto per ID
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/contacts/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Errore nel recupero del contatto:", error);
      throw error;
    }
  },

  // Crea un nuovo contatto
  async create(contact) {
    try {
      const response = await fetch(`${API_BASE_URL}/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Errore nella creazione del contatto:", error);
      throw error;
    }
  },

  // Aggiorna un contatto - CONTROLLA QUESTA FUNZIONE
  async update(id, contact) {
    try {
      console.log(`Chiamata PUT a: ${API_BASE_URL}/contacts/${id}`); // Debug
      console.log("Dati da inviare:", contact); // Debug

      const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Errore nell'aggiornamento del contatto:", error);
      throw error;
    }
  },

  // Elimina un contatto
  async delete(id) {
    try {
      console.log(`Chiamata DELETE a: ${API_BASE_URL}/contacts/${id}`); // Debug

      const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return true;
    } catch (error) {
      console.error("Errore nell'eliminazione del contatto:", error);
      throw error;
    }
  },
};
