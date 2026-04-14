const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

// Ruta para obtener todos los usuarios
router.get('/', usuariosController.getUsuarios);

// Ruta para obtener un usuario por ID
router.get('/:id', usuariosController.getUsuarioById);

module.exports = router;

router.post('/', async (req, res) => {
  const { nombre, correo } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO usuarios (nombre, correo) VALUES ($1, $2) RETURNING *",
      [nombre, correo]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al insertar usuario");
  }
});
