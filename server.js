const express = require('express');
const app = express();
app.use(express.json());

// API بسيطة
app.get('/api/restaurants', (req, res) => {
  res.json([
    { id: 'r1', name: 'Dar Tajine', emoji: '🍲', fee: 10 },
    { id: 'r2', name: 'Pizza Napoli', emoji: '🍕', fee: 8 },
    { id: 'r3', name: 'Burger House', emoji: '🍔', fee: 7 }
  ]);
});

// servir l-frontend
app.use(express.static('public'));
app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('🚀 Mosrati Express on port ' + PORT));
