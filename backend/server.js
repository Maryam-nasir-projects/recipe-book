const express = require('express');
const cors = require('cors');
require('dotenv').config();

const supabase = require('./supabase');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Recipe Book Backend is running!');
});

app.get('/recipes', async (req, res) => {
  const { data, error } = await supabase
    .from('recipes')
    .select('*');

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});