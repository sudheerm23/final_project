const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const greeting = process.env.GREETING || 'Hello from your deployed app!';

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

let items = [
  { name: 'Finish Module 7 deployment' },
  { name: 'Set up environment variable' },
];

app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

app.get('/api/config', (req, res) => {
  res.json({ greeting: greeting });
});

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const name = req.body && req.body.name;
  if (!name) {
    return res.status(400).json({ error: 'name is required' });
  }
  const newItem = { name };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
