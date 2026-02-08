const express = require('express');
const app = express();
const PORT = 3000;
const pool = require('./config/db');
const actorRoutes = require('./routes/actorRoutes');
const filmRoutes = require('./routes/filmRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const cors = require('cors');



app.use(cors());
app.use(express.json()); // <-- Add this line to parse JSON bodies
app.use('/actors', actorRoutes);
app.use('/films', filmRoutes);
app.use('/upload', uploadRoutes);

app.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT actor_id, first_name, last_name FROM actor LIMIT 10');
    let html = '<table border="1"><tr><th>ID</th><th>First Name</th><th>Last Name</th></tr>';
    rows.forEach(row => {
      html += `<tr><td>${row.actor_id}</td><td>${row.first_name}</td><td>${row.last_name}</td></tr>`;
    });
    html += '</table>';
    res.send(html);
  } catch (err) {
    res.status(500).send('Database error: ' + err.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
