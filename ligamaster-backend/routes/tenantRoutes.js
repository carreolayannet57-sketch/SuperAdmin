const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.post('/', async (req, res) => {
  const { nombre_liga, slug, plan } = req.body;

  const result = await pool.query(
    'INSERT INTO tenants (nombre_liga, slug, plan, estatus_pago) VALUES ($1, $2, $3, true) RETURNING *',
    [nombre_liga, slug, plan]
  );

  res.json(result.rows[0]);
});

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM tenants');
  res.json(result.rows);
});

router.put('/:id/desactivar', async (req, res) => {
  await pool.query('UPDATE tenants SET estatus_pago = false WHERE id = $1', [req.params.id]);
  res.json({ mensaje: 'Liga desactivada' });
});

router.put('/:id/activar', async (req, res) => {
  await pool.query('UPDATE tenants SET estatus_pago = true WHERE id = $1', [req.params.id]);
  res.json({ mensaje: 'Liga activada' });
});

module.exports = router;