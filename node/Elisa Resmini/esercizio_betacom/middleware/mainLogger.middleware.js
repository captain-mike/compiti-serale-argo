const mainLogger = (req, res, next) => {
  console.log(
    `Request ricevuta: ${req.method} - ${req.url} - ${new Date().toISOString()}`
  );
  next(); //passo il controllo al middleware successivo
};

module.exports = mainLogger;
