const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello!</h1>
    <p>This is a basic website running on Node.js and Express.</p>
    <p><strong>Creator:</strong> A leading tech company</p>
    <p><strong>Purpose:</strong> To assist with learning, creativity, and problem-solving</p>
    <p><strong>Features:</strong> Answer questions, write code, generate content, and more</p>
  `);
});

app.listen(3000, () => {
  console.log('Website is running at http://localhost:3000');
});