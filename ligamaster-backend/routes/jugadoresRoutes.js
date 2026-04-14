const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const auth = require('../middleware/authMiddleware');
const tenantCheck = require('../middleware/tenantMiddleware');

router.post('/', auth, tenantCheck, async (req, res) => {
  const { nombre, numero, equipo_id } = req.body;

  const result = await pool.query(
    'INSERT INTO jugadores (nombre, numero, equipo_id, tenant_id) VALUES ($1, $2, $3, $4) RETURNING *',
    [nombre, numero, equipo_id, req.user.tenant_id]
  );

  res.json(result.rows[0]);
});

router.get('/', auth, tenantCheck, async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM jugadores WHERE tenant_id = $1',
    [req.user.tenant_id]
  );

  res.json(result.rows);
});

module.exports = router;