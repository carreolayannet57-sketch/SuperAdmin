const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());              // Permite peticiones desde el frontend
app.use(express.json());      // Permite leer JSON en las peticiones

// Importar rutas
const usuariosRoutes = require('./routes/usuarios');
app.use('/usuarios', usuariosRoutes);

const authRoutes = require('./routes/authRoutes'); // nombre consistente
app.use('/auth', authRoutes);

// Levantar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});
