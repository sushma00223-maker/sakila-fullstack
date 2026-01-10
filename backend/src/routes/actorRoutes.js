
const express = require('express');
const router = express.Router();
const actorController = require('../controllers/actorController');
const filmController = require('../controllers/filmController');
const uploadController = require('../controllers/uploadController');
const pool = require('../config/db');

// Search actor by name and list films (first or last name, case-insensitive, returns full film details)
router.get('/search-films', actorController.searchActorByNameAndListFilms);

// Paginated actors list
router.get('/paginated', async (req, res) => {
	const { page = 1 } = req.query;
	const limit = 10;
	const offset = (parseInt(page) - 1) * limit;
	try {
		const [actors] = await pool.query('SELECT actor_id, first_name, last_name, last_update FROM actor ORDER BY actor_id LIMIT ? OFFSET ?', [limit, offset]);
		const [countRows] = await pool.query('SELECT COUNT(*) as total FROM actor');
		const total = countRows[0].total;
		const hasNext = offset + limit < total;
		const hasPrev = offset > 0;
		res.json({ actors, page: parseInt(page), hasNext, hasPrev });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

// Add film to actor
router.post('/:id/add-film', async (req, res) => {
	const actor_id = req.params.id;
	const { film_id } = req.body;
	if (!film_id) return res.status(400).json({ error: 'film_id required' });
	try {
		await pool.query('INSERT INTO film_actor (actor_id, film_id) VALUES (?, ?)', [actor_id, film_id]);
		res.json({ success: true });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

// Update actor details
router.put('/:id', async (req, res) => {
	const actor_id = req.params.id;
	const { first_name, last_name } = req.body;
	if (!first_name || !last_name) return res.status(400).json({ error: 'first_name and last_name required' });
	try {
		await pool.query('UPDATE actor SET first_name = ?, last_name = ? WHERE actor_id = ?', [first_name, last_name, actor_id]);
		res.json({ success: true });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

// GET /actors/films-grouped-by-firstname-paginated?first_name=PENELOPE&page=1
router.get('/films-grouped-by-firstname-paginated', actorController.getPaginatedGroupedFilmsByActorFirstName);

// GET /actors/films-grouped-by-firstname?first_name=PENELOPE
router.get('/films-grouped-by-firstname', actorController.getGroupedFilmsByActorFirstName);

// GET /actors/films-by-firstname-paginated?first_name=PENELOPE&page=1
router.get('/films-by-firstname-paginated', actorController.getPaginatedFilmsByActorFirstName);

// GET /actors/films?first_name=PENELOPE&last_name=CRONYN
router.get('/films', actorController.getFilmsByActorName);

// GET /actors/films-by-firstname?first_name=PENELOPE
router.get('/films-by-firstname', actorController.getFilmsByActorFirstName);

module.exports = router;
