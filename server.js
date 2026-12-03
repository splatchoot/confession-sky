const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'stars.json');

app.use(express.json());
app.use(express.static(__dirname));

// helper: read stars from file
function readStars() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

// helper: write stars to file
function writeStars(stars) {
  fs.writeFileSync(DB_FILE, JSON.stringify(stars, null, 2));
}

// GET all stars
app.get('/api/stars', (req, res) => {
  res.json(readStars());
});

// POST a new star
app.post('/api/stars', (req, res) => {
  const { x, y, text, color, size } = req.body;
  const stars = readStars();
  const star = {
    id: 'star-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
    x, y, text, color, size,
    time: Date.now()
  };
  stars.push(star);
  writeStars(stars);
  res.status(201).json(star);
});

// DELETE a star
app.delete('/api/stars/:id', (req, res) => {
  let stars = readStars();
  stars = stars.filter(s => s.id !== req.params.id);
  writeStars(stars);
  res.json({ ok: true });
});

// DELETE all
app.delete('/api/stars', (req, res) => {
  writeStars([]);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`✦ confession sky running on http://localhost:${PORT}`);
});
