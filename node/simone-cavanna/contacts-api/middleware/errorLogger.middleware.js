const errorLogger = (error, req, res, next) => {
    console.error('Errore:', error);
    res.status(500).json({ message: 'Errore interno del server' });
};

module.exports = errorLogger;