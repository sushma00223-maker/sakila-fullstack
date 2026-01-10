const path = require('path');
const multer = require('multer');
const xlsx = require('xlsx');
const pool = require('../config/db');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

exports.uploadImage = [upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ url: `/uploads/${req.file.filename}` });
}];

exports.uploadExcel = [upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);
    for (const row of data) {
      const { 'First Name': first_name, 'Last Name': last_name, Country: country } = row;
      if (!first_name || !last_name) continue;
      const [existing] = await pool.query('SELECT * FROM actor WHERE first_name = ? AND last_name = ?', [first_name, last_name]);
      if (existing.length) {
        await pool.query('UPDATE actor SET country = ? WHERE actor_id = ?', [country, existing[0].actor_id]);
      } else {
        await pool.query('INSERT INTO actor (first_name, last_name, country) VALUES (?, ?, ?)', [first_name, last_name, country]);
      }
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}];
