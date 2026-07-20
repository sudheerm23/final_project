// server.js
// back-end of server
// this gives me help in order to load and add my tasks.

const express = require('express');
const path = require('path');

const app = express();

// render func sets the port deployed,the reason I set it to 3000 is for running at home.
const PORT = process.env.PORT || 3000;
// the env variable i is set in render. its the message at the top of my page
// this allows me to prove that the env var changes after i redeploy.
const GREETING = process.env.DASHBOARD_GREETING || 'Welcome to my dashboard!';


// middleware

// server is read and the json func on the front end sends the post
app.use(express.json());

// log is allowed and every request allows for what can see whats happening in the render logs
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// serve my html, css and js from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// my data
// not a real database, just a list that stays around while the server is running.
// fine for this project.
let tasks = [
  { id: 1, name: 'Orgo 2 problem set', note: 'due Friday' },
  { id: 2, name: 'MCAT practice', note: 'chem section' },
  { id: 3, name: 'United2Heal meeting', note: 'plan the fundraiser' },
];


// routes

// sends the greeting from my env variable. the front end grabs this for the banner.
app.get('/api/config', (req, res) => {
  res.json({ greeting: GREETING });
});

// GET /api/items allows to sends back my whole task list as json
app.get('/api/items', (req, res) => {
  res.json(tasks);
});
// POST /api/items  takes a new task from the body and adds it
app.post('/api/items', (req, res) => {
  const { name, note } = req.body;
  
  // this part dont let empty tasks get added
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Task name is required' });
  }
  

  const newTask = {
    id: Date.now(),
    name: name.trim(),
    note: note ? note.trim() : '',
  };
  

//201 is created
  tasks.push(newTask);
  res.status(201).json(newTask);
   
});

//starts it again
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});