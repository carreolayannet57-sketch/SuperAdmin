const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

const SECRET = "secreto123";
const recoveryCodesMap = new Map();

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Usuario y contraseña requeridos' });
    }

    const result = await pool.query(
      'SELECT * FROM usuarios WHERE username = $1 AND password = $2',
      [username, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
    }

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, username: user.username, rol: user.rol, tenant_id: user.tenant_id },
      SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, message: 'Login exitoso' });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ message: 'Error en el servidor: ' + err.message });
  }
});

// REGISTRO
router.post('/register', async (req, res) => {
  try {
    const { email, username, password } = req.body;

    if (!email || !username || !password) {
      return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    const existing = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1 OR username = $2',
      [email, username]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'El usuario o email ya existe' });
    }

    const result = await pool.query(
      'INSERT INTO usuarios (email, username, password, rol, tenant_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, email',
      [email, username, password, 'user', 1]
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, username: user.username, rol: 'user', tenant_id: 1 },
      SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, message: 'Registro exitoso', user });
  } catch (err) {
    console.error('Error en registro:', err);
    res.status(500).json({ message: 'Error en el servidor: ' + err.message });
  }
});

module.exports = router;
