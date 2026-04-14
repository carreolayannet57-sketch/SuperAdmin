const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const auth = require('../middleware/authMiddleware');

// ⭐ RUTAS PÚBLICAS (sin autenticación) - DEBEN IR PRIMERO

// Obtener TODOS los equipos (público, para mostrar en EquiposPublicos)
router.get('/publicos/todos', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nombre, tenant_id, creado_en FROM equipos ORDER BY creado_en DESC LIMIT 20'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error al obtener equipos públicos:', err);
    res.status(500).json({ error: 'Error al obtener equipos: ' + err.message });
  }
});

// ⭐ RUTAS PROTEGIDAS (requieren autenticación)

// Crear equipo
router.post('/', auth, async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: 'Nombre del equipo requerido' });
    }

    // Guardar con usuario_id y tenant_id
    const tenant_id = req.user.tenant_id || 1;
    const usuario_id = req.user.id;

    const result = await pool.query(
      'INSERT INTO equipos (nombre, tenant_id, usuario_id) VALUES ($1, $2, $3) RETURNING *',
      [nombre, tenant_id, usuario_id]
    );

    res.status(201).json({ message: 'Equipo creado exitosamente', equipo: result.rows[0] });
  } catch (err) {
    console.error('Error al crear equipo:', err);
    res.status(500).json({ error: 'Error al crear equipo: ' + err.message });
  }
});

// Obtener equipos del usuario actual
router.get('/', auth, async (req, res) => {
  try {
    const usuario_id = req.user.id;
    const tenant_id = req.user.tenant_id || 1;

    // Solo obtener equipos que pertenecen al usuario actual
    const result = await pool.query(
      'SELECT * FROM equipos WHERE usuario_id = $1 AND tenant_id = $2 ORDER BY creado_en DESC',
      [usuario_id, tenant_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Error al obtener equipos:', err);
    res.status(500).json({ error: 'Error al obtener equipos: ' + err.message });
  }
});

// Eliminar equipo
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const usuario_id = req.user.id;

    const result = await pool.query(
      'DELETE FROM equipos WHERE id = $1 AND usuario_id = $2 RETURNING id',
      [id, usuario_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Equipo no encontrado o no tienes permisos' });
    }

    res.json({ message: 'Equipo eliminado correctamente' });
  } catch (err) {
    console.error('Error al eliminar equipo:', err);
    res.status(500).json({ error: 'Error al eliminar equipo: ' + err.message });
  }
});

module.exports = router;