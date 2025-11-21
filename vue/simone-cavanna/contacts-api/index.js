// Require di librerie e inizializzo express
require('dotenv').config(); // Installato la libreria per gestione semplice di variabili d'ambiente
const express = require('express');
const server = express();

// Require di file progetto
const logger = require('./middleware/logger.middleware');
const errorLogger = require('./middleware/errorLogger.middleware');
const mongoDbConnection = require('./databases/mongo');
const contactsRoute = require('./routes/contacts.route');

// Middleware globali
server.use(express.json());
server.use(logger);
// Qui ci vorrebbero altri middleware di sicurezza tipo quelli per il cors

// Rotta Healthcheck
server.get('/healthcheck', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
// Rotte contatti
server.use('/api/contacts', contactsRoute);
// Rotta 404 handler
server.use((req, res) => {
    res.status(404).json({ message: 'Route non trovata' });
});

// Error handler: middleware di gestione errori: messo dopo le rotte altrimenti non potrebbe gestirne gli errori
server.use(errorLogger);

// uso async per poter usare await ed essere sicuro che il server parta DOPO la connessione al db
const startServer = async () => {
    await mongoDbConnection(); // Connessione al db mongo
    // Avvio il server
    server.listen(process.env.PORT, async () => {
        console.log(`Server avviato su porta ${process.env.PORT} in ambiente ${process.env.NODE_ENV}`);

        // Test healthcheck: controllo che sia davvero pronto
        try {
            const response = await fetch(`http://localhost:${process.env.PORT}/healthcheck`);
            const health = await response.json();
            console.log('Healthcheck OK:', health);
        } catch (error) {
            console.error('Healthcheck fallito:', error.message);
        }
    });
}
startServer().catch((error) => {
    console.error('Errore avvio server:', error);
    process.exit(1);
});

// Gestione crash del processo
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});