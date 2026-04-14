const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', require('./routes/authRoutes'));
app.use('/ligas', require('./routes/tenantRoutes'));
app.use('/equipos', require('./routes/equiposRoutes'));
app.use('/jugadores', require('./routes/jugadoresRoutes'));

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});