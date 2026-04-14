const express = require('express');
const router = express.Router();

// Ruta de prueba
router.get('/', (req, res) => {
  res.json({ mensaje: "Ruta de usuarios funcionando" });
});

// Ruta POST para registrar usuario
router.post('/', (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  // Simulación de registro exitoso
  res.status(201).json({
    mensaje: "Usuario registrado correctamente",
    usuario: { nombre, email, password }
  });
});

module.exports = router;
