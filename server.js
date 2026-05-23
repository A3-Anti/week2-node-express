const express = require('express');
const dotenv = require('dotenv');


dotenv.config();

const server = express();
const PORT = process.env.PORT || 3000;


const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};


server.use(requestLogger);
server.use(express.json()); 
server.use(express.static('public')); 

server.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});



server.post('/user', (req, res) => {
  const { name, email } = req.body;
  
 
  if (!name || !email) {
    return res.status(404).json({ 
      error: 'Missing required fields',
      message: 'Both name and email are required'
    });
  }
  
 
  res.status(200).json({ 
    message: `Hello, ${name}!`,
    email: email 
  });
});


server.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({ 
    message: `User ${id} profile`,
    userId: id
  });
});


server.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});


server.listen(PORT, () => {
  console.log(`Raw Server running on http://'localhost':${PORT}`);
});

