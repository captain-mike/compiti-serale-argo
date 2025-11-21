
// const errorHandler = (err, req, res, next) => {
//     const logMessage = `[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl} - ${err.message}`;
    

//     console.error(logMessage);
  
  
//     const fs = require('fs');
//     const path = require('path');
//     const logPath = path.join(__dirname, '..', 'logs', 'errors.log');
//     fs.appendFileSync(logPath, logMessage + '\n');
  
  
//     res.status(err.status || 500).json({ error: err.message });
//   };
  
//   module.exports = errorHandler;
  