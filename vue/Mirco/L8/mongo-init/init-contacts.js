db = db.getSiblingDB('contacts');
db.contacts.insertMany([
  {
    name: "Mario Rossi",
    email: "mario.rossi@email.com",
    phone: "+39 333 1234567",
    address: "Via Roma 123, Milano",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15")
  },
  {
    name: "Giulia Bianchi",
    email: "giulia.bianchi@email.com",
    phone: "+39 347 9876543",
    address: "Corso Venezia 45, Roma",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20")
  },
  {
    name: "Luca Verdi",
    email: "luca.verdi@email.com",
    phone: "+39 335 5555555",
    address: "Piazza Garibaldi 8, Napoli",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01")
  },
  {
    name: "Anna Neri",
    email: "anna.neri@email.com",
    phone: "+39 320 1111111",
    address: "Via Dante 67, Firenze",
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10")
  },
  {
    name: "Francesco Ferrari",
    email: "francesco.ferrari@email.com",
    phone: "+39 348 7777777",
    address: "Viale Europa 234, Torino",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-15")
  },
  {
    name: "Chiara Galli",
    email: "chiara.galli@email.com",
    phone: "+39 339 9999999",
    address: "Via Mazzini 15, Bologna",
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01")
  },
  {
    name: "Alessandro Conti",
    email: "alessandro.conti@email.com",
    phone: "+39 366 2222222",
    address: "Corso Buenos Aires 78, Milano",
    createdAt: new Date("2024-03-05"),
    updatedAt: new Date("2024-03-05")
  },
  {
    name: "Sofia Ricci",
    email: "sofia.ricci@email.com",
    phone: "+39 334 8888888",
    address: "Via del Corso 156, Roma",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10")
  }
]);

db.contacts.createIndex({ "email": 1 }, { unique: true });
db.contacts.createIndex({ "name": 1 });
print("Database contacts inizializzato con successo!");
print("Contatti inseriti:", db.contacts.countDocuments());