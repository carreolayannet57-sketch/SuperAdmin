const express = require('express');
const app = express();
const usuariosRoutes = require('./routes/usuarios');

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// Rutas de usuarios
app.use('/usuarios', usuariosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
