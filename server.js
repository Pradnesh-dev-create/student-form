const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/submit', (req, res) => {
  const { name, std } = req.body;
  if (!name || !std) return res.status(400).json({ error: 'Name and Std required' });

  console.log('Local submission:', { name, std });
  res.json({ success: true });
});

const port = 3000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
