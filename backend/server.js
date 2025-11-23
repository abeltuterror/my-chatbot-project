require('dotenv').config();

const express = require('express');
const cors = require('cors');
const webhookRoutes = require('./routes/webhook');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/webhook', webhookRoutes);

app.get('/', (req, res) => {
  res.send('Servidor de chatbots funcionando!');
});

app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
