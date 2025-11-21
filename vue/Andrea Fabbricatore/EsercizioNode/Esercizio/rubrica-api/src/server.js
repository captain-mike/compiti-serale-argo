// Load environment variables from project root .env (process.cwd())
// previous code used __dirname which pointed to /src and missed the .env in the project root
require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI;

(async () => {
  await connectDB(URI);
  app.listen(PORT, () => {
    console.log(`🚀 Server ascolta su http://localhost:${PORT}`);
  });
})();