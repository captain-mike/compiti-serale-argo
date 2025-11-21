function errorHandler(err, req, res, next) {
    console.error('💥 Errore', err);
    const status = err.statusCode || 500;
    res.status(status).json({
      message: err.message || 'Errore interno',
    });
  }
  
  module.exports = errorHandler;