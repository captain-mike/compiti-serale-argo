const jsonErrorHandler = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Formato JSON non valido" });
  }
  next(err);
};

module.exports = jsonErrorHandler;
