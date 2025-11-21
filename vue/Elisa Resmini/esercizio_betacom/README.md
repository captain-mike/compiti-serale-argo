# esercizio_betacom

Ho preferito inserire il client direttamente nella cartella del server.
In produzione si andrà a fare una .gitignore della cartella client e la build nella cartella public del server così come lo ho impostato il progetto è già adatto a un deploy

[!WARNING]
**Attenzione!** manca la configurazione del deploy fatta nel progetto creato prima del corso https://github.com/MapoDesign/rubricatelefonica_node_mongo_vue (può non avere delle correttezze ma è disponibile online al link https://rubricatelefonica-node-mongo-vue.onrender.com/ purtroppo il servizio su cui mi appoggio, Render, versione free, quando il link è inattivo per alcuni minuti chiude il server e ci vuole qualche secondo per il riavvio)

## per usare il programma:

### Prerequisiti

- [Node.js](https://nodejs.org/) (versione 20.19.0 o superiore)
- [MongoDB](https://www.mongodb.com/) installato e in esecuzione su `localhost:27017`

### Installazione e avvio

#### 1. Installa le dipendenze del server

```bash
npm install
```

#### 2. Installa le dipendenze del client

```bash
cd client
npm install
```

#### 3. Avvia il server backend

```bash
# Dalla root del progetto
npm run dev
```

Il server sarà disponibile su `http://localhost:8000`

#### 4. Avvia il client frontend

```bash
# Dalla cartella client (in un nuovo terminale)
cd client
npm run dev
```

Il client sarà disponibile su `http://localhost:5173`

## Struttura del progetto

```
esercizio_betacom/
├── client/                    # Frontend Vue.js
│   ├── public/               # File statici
│   ├── src/
│   │   ├── assets/          # Risorse (immagini, CSS)
│   │   ├── components/      # Componenti Vue
│   │   ├── views/           # Pagine principali
│   │   │   ├── Home.vue     # Pagina iniziale con lista contatti
│   │   │   ├── SingleContact.vue     # Pagina singolo contatto
│   │   │   └── NotFound.vue # Pagina 404
│   │   ├── App.vue          # Componente principale
│   │   └── main.js          # Entry point
│   ├── index.html           # Template HTML
│   ├── package.json         # Dipendenze client
│   └── vite.config.js       # Configurazione Vite
├── controllers/             # Controller Express.js
│   └── contacts.controller.js
├── models/                  # Modelli MongoDB/Mongoose
│   └── contact.model.js
├── routes/                  # Route API
│   └── contacts.route.js
├── index.js                 # Server principale Express
├── package.json             # Dipendenze server
└── README.md                # Documentazione
```

## Funzionalità implementate

- ✅ CRUD completo per contatti (Create, Read, Update, Delete)
- ✅ Validazione email unica
- ✅ Interfaccia responsive con Vue.js
- ✅ API RESTful con Express.js
- ✅ Database MongoDB con Mongoose

## API Endpoints

- `GET /contacts` - Recupera tutti i contatti
- `GET /contacts/:id` - Recupera un singolo contatto
- `POST /contacts` - Crea un nuovo contatto
- `PUT /contacts/:id` - Aggiorna un contatto
- `DELETE /contacts/:id` - Elimina un contatto

## Tecnologie utilizzate

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: Vue.js 3, Vite
- **Styling**: CSS3
