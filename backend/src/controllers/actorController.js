// Search actor by name (first or last) and list all their films (full details)
exports.searchActorByNameAndListFilms = async (req, res) => {
  const { name } = req.query;
  if (!name) return res.status(400).json({ error: 'name required' });
  try {
    // Find actors where first or last name matches (case-insensitive)
    const [actors] = await pool.query(
      'SELECT actor_id, first_name, last_name FROM actor WHERE LOWER(first_name) LIKE LOWER(?) OR LOWER(last_name) LIKE LOWER(?)',
      [`%${name}%`, `%${name}%`]
    );
    if (actors.length === 0) {
      return res.json([]); // No actors found
    }
    const result = [];
    for (const actor of actors) {
      // Get all films for this actor (full details)
      const [films] = await pool.query(
        'SELECT f.film_id, f.title, f.release_year, f.rating FROM film f JOIN film_actor fa ON f.film_id = fa.film_id WHERE fa.actor_id = ?',
        [actor.actor_id]
      );
      result.push({
        actor: `${actor.first_name} ${actor.last_name}`,
        films
      });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Get paginated grouped films of all actors with a given first name
exports.getPaginatedGroupedFilmsByActorFirstName = async (req, res) => {
  const { first_name, page = 1 } = req.query;
  const limit = 10;
  const offset = (parseInt(page) - 1) * limit;
  if (!first_name) {
    return res.status(400).json({ error: 'first_name is required' });
  }
  try {
    // Get actors with the given first name, paginated
    const [actors] = await pool.query(`
      SELECT actor_id, first_name, last_name
      FROM actor
      WHERE first_name = ?
      ORDER BY last_name
      LIMIT ? OFFSET ?
    `, [first_name, limit, offset]);
    // Get films for each actor
    const result = [];
    for (const actor of actors) {
      const [films] = await pool.query(`
        SELECT f.title
        FROM film f
        JOIN film_actor fa ON f.film_id = fa.film_id
        WHERE fa.actor_id = ?
        ORDER BY f.title
      `, [actor.actor_id]);
      result.push({ name: `${actor.first_name} ${actor.last_name}`, films: films.map(f => f.title) });
    }
    // Get total count for pagination
    const [countRows] = await pool.query(`
      SELECT COUNT(*) as total
      FROM actor
      WHERE first_name = ?
    `, [first_name]);
    const total = countRows[0].total;
    const hasNext = offset + limit < total;
    const hasPrev = offset > 0;
    res.json({
      actors: result,
      page: parseInt(page),
      hasNext,
      hasPrev
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Get films of all actors with a given first name, grouped by actor
exports.getGroupedFilmsByActorFirstName = async (req, res) => {
  const { first_name } = req.query;
  if (!first_name) {
    return res.status(400).json({ error: 'first_name is required' });
  }
  try {
    const [rows] = await pool.query(`
      SELECT a.first_name, a.last_name, f.title
      FROM film f
      JOIN film_actor fa ON f.film_id = fa.film_id
      JOIN actor a ON fa.actor_id = a.actor_id
      WHERE a.first_name = ?
      ORDER BY a.last_name, f.title
    `, [first_name]);
    // Group by actor full name
    const grouped = {};
    rows.forEach(row => {
      const name = `${row.first_name} ${row.last_name}`;
      if (!grouped[name]) grouped[name] = [];
      grouped[name].push(row.title);
    });
    const result = Object.entries(grouped).map(([name, films]) => ({ name, films }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Get paginated films for actors with a given first name
exports.getPaginatedFilmsByActorFirstName = async (req, res) => {
  const { first_name, page = 1 } = req.query;
  const limit = 10;
  const offset = (parseInt(page) - 1) * limit;
  if (!first_name) {
    return res.status(400).json({ error: 'first_name is required' });
  }
  try {
    const [rows] = await pool.query(`
      SELECT a.first_name, a.last_name, f.film_id, f.title, f.release_year, f.rating
      FROM film f
      JOIN film_actor fa ON f.film_id = fa.film_id
      JOIN actor a ON fa.actor_id = a.actor_id
      WHERE a.first_name = ?
      ORDER BY a.last_name, f.title
      LIMIT ? OFFSET ?
    `, [first_name, limit, offset]);
    // Check if there are more records for next page
    const [countRows] = await pool.query(`
      SELECT COUNT(*) as total
      FROM film f
      JOIN film_actor fa ON f.film_id = fa.film_id
      JOIN actor a ON fa.actor_id = a.actor_id
      WHERE a.first_name = ?
    `, [first_name]);
    const total = countRows[0].total;
    const hasNext = offset + limit < total;
    const hasPrev = offset > 0;
    res.json({
      films: rows,
      page: parseInt(page),
      hasNext,
      hasPrev
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const pool = require('../config/db');

// Get all films for a given actor by first and last name
exports.getFilmsByActorName = async (req, res) => {
  const { first_name, last_name } = req.query;
  if (!first_name || !last_name) {
    return res.status(400).json({ error: 'first_name and last_name are required' });
  }
  try {
    const [rows] = await pool.query(`
      SELECT f.film_id, f.title, f.release_year, f.rating
      FROM film f
      JOIN film_actor fa ON f.film_id = fa.film_id
      JOIN actor a ON fa.actor_id = a.actor_id
      WHERE a.first_name = ? AND a.last_name = ?
      ORDER BY f.title
    `, [first_name, last_name]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all films for actors with a given first name
exports.getFilmsByActorFirstName = async (req, res) => {
  const { first_name } = req.query;
  if (!first_name) {
    return res.status(400).json({ error: 'first_name is required' });
  }
  try {
    const [rows] = await pool.query(`
      SELECT a.first_name, a.last_name, f.film_id, f.title, f.release_year, f.rating
      FROM film f
      JOIN film_actor fa ON f.film_id = fa.film_id
      JOIN actor a ON fa.actor_id = a.actor_id
      WHERE a.first_name = ?
      ORDER BY a.last_name, f.title
    `, [first_name]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
