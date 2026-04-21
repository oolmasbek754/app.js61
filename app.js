const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Bosh sahifa
app.get('/', (req, res) => {
  res.send('Salom, bu mening app.js faylim!');
});

// Foydalanuvchilar ro‘yxati (fake)
let users = [
  { id: 1, name: 'Ali' },
  { id: 2, name: 'Vali' }
];

// Barcha userlarni olish
app.get('/users', (req, res) => {
  res.json(users);
});

// Yangi user qo‘shish
app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(newUser);
  res.json(newUser);
});

// Serverni ishga tushirish
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishlayapti`);
});
