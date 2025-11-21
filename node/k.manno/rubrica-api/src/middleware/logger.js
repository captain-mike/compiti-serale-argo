const morgan = require('morgan');
const fs = require('fs');
const path = require('path');


const logDirectory = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logDirectory)) fs.mkdirSync(logDirectory);


const accessLogStream = fs.createWriteStream(
  path.join(logDirectory, 'access.log'),
  { flags: 'a' }
);


morgan.token('query', (req) => JSON.stringify(req.query));
morgan.token('body', (req) => JSON.stringify(req.body));
morgan.token('params', (req) => JSON.stringify(req.params));
morgan.token('date', () => new Date().toISOString());
morgan.token('error', (req, res) => res.locals.error || '');


const format =
  '[:date] :method :url :status :response-time ms - query=:query - body=:body - params=:params - error=:error';


const consoleLogger = morgan(format, { immediate: false });
const fileLogger = morgan(format, { stream: accessLogStream, immediate: false });


const logger = (req, res, next) => {

  const originalJson = res.json;
  res.json = function (data) {
    if (data && data.error) {
      res.locals.error = data.error; 
    }
    return originalJson.call(this, data);
  };

  consoleLogger(req, res, () => {});
  fileLogger(req, res, next);
};

module.exports = logger;
