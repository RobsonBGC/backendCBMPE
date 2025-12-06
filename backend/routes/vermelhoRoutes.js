const express = require('express');
const router = express.Router();
const Vermelho = require('../models/Vermelho');
const upload = require('../middleware/upload');

// CREATE
router.post('/', upload.single('foto'), async (req, res) => {
  try {
    const data = req.body;

    if (req.file) data.foto = req.file.filename;

    if (data.latitude && data.longitude) {
      data.endereco = {
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
      };
      delete data.latitude;
      delete data.longitude;
    }

    const novo = new Vermelho(data);
    await novo.save();
    res.status(201).json(novo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const lista = await Vermelho.find().sort({ createdAt: -1 });
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const item = await Vermelho.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Não encontrado' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/:id', upload.single('foto'), async (req, res) => {
  try {
    const data = req.body;

    if (req.file) data.foto = req.file.filename;

    if (data.latitude && data.longitude) {
      data.endereco = {
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
      };
      delete data.latitude;
      delete data.longitude;
    }

    const atualizado = await Vermelho.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(atualizado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Vermelho.findByIdAndDelete(req.params.id);
    res.json({ message: 'Removido' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
