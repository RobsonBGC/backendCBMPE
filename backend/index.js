require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const vermelhoRoutes = require('./routes/vermelhoRoutes');
const amareloRoutes = require('./routes/amareloRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB conectado'))
.catch(err => {
  console.error('Erro MongoDB:', err.message);
  process.exit(1);
});

app.use('/uploads', express.static('uploads'));

app.use('/api/amarelo', amareloRoutes);
app.use('/api/vermelho', vermelhoRoutes);

app.get('/', (req, res) => res.send({ ok: true }));

app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
