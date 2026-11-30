const express = require('express');
const app = express();
app.use(express.json());

const USER = { username: 'admin', password: '1234' };

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }
  if (username === USER.username && password === USER.password) {
    return res.status(200).json({ message: 'Login successful' });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

module.exports = app;