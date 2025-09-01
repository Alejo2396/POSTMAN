const express = require('express');
const { Usuario } = require('./models');

const app = express();
app.use(express.json());

app.post('/usuarios', async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.json(usuario);
  } catch (err) {
    console.error(err); // 👈 para ver detalles en consola
    res.status(400).json({ error: err.message, detalles: err.errors });
  }
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));