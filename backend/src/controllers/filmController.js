const pool = require('../config/db');

// Update film description
exports.updateFilmDescription = async (req, res) => {
  const film_id = req.params.id;
  const { description } = req.body;
  if (!description) return res.status(400).json({ error: 'description required' });
  try {
    await pool.query('UPDATE film_text SET description = ? WHERE film_id = ?', [description, film_id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
