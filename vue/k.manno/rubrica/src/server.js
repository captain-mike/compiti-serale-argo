require('dotenv').config();
console.log('Variabile di ambiente PORT:', process.env.MONGO_URI);


 

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server avviato su http://localhost:${PORT}`);
// });
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Server attivo su http://localhost:${PORT}`);
});
