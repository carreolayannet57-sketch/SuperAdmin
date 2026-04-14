const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const SECRET = "secreto123";

// Almacenamiento temporal de códigos de recuperación (en producción usar Redis o BD)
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

    // Verificar si el usuario ya existe
    const existing = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1 OR username = $2',
      [email, username]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'El usuario o email ya existe' });
    }

    // Crear nuevo usuario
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

    res.status(201).json({ 
      token, 
      message: 'Registro exitoso', 
      user 
    });
  } catch (err) {
    console.error('Error en registro:', err);
    res.status(500).json({ message: 'Error en el servidor: ' + err.message });
  }
});

// RECUPERAR CONTRASEÑA - STEP 1: Solicitar código
router.post('/recover', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email requerido' });
    }

    const result = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Email no encontrado' });
    }

    // Generar código de 6 dígitos
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Guardar código temporalmente (válido por 10 minutos)
    recoveryCodesMap.set(email, { code, timestamp: Date.now() });

    // En producción, enviar por email real
    console.log(`\n📧 CÓDIGO DE RECUPERACIÓN PARA ${email}: ${code}`);
    console.log(`⏰ Válido por 10 minutos\n`);

    res.json({ 
      success: true, 
      message: 'Código enviado a tu correo (revisa consola para desarrollo)',
      // En desarrollo, devolvemos el código para testing
      devCode: code
    });
  } catch (err) {
    console.error('Error en recover:', err);
    res.status(500).json({ success: false, message: 'Error en el servidor: ' + err.message });
  }
});

// RESET PASSWORD - STEP 3: Actualizar contraseña
router.post('/reset-password', async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;

    if (!email || !code || !newPassword) {
      return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    // Verificar que el código exista y sea correcto
    if (!recoveryCodesMap.has(email)) {
      return res.status(400).json({ success: false, message: 'No hay código de recuperación activo para este email' });
    }

    const storedData = recoveryCodesMap.get(email);
    const currentTime = Date.now();
    const tenMinutesInMs = 10 * 60 * 1000;

    // Verificar que el código no haya expirado
    if (currentTime - storedData.timestamp > tenMinutesInMs) {
      recoveryCodesMap.delete(email);
      return res.status(400).json({ success: false, message: 'El código ha expirado. Solicita uno nuevo.' });
    }

    // Verificar que el código coincida
    if (storedData.code !== code) {
      return res.status(400).json({ success: false, message: 'Código incorrecto' });
    }

    // Actualizar contraseña
    const result = await pool.query(
      'UPDATE usuarios SET password = $1 WHERE email = $2 RETURNING id, username',
      [newPassword, email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    }

    // Eliminar el código usado
    recoveryCodesMap.delete(email);

    res.json({ success: true, message: 'Contraseña actualizada exitosamente' });
  } catch (err) {
    console.error('Error en reset-password:', err);
    res.status(500).json({ success: false, message: 'Error en el servidor: ' + err.message });
  }
});

module.exports = router;