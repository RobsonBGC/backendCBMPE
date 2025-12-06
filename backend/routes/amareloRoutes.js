const express = require("express");
const router = express.Router();
const Amarelo = require("../models/Amarelo");
const upload = require("../middleware/upload");
// multer

// CREATE
router.post("/", upload.single("foto"), async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.foto = req.file.filename; // salva o nome do arquivo
    }

    // transforma lat/lng em objeto
    if (data.latitude && data.longitude) {
      data.endereco = {
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
      };
      delete data.latitude;
      delete data.longitude;
    }

    const novo = new Amarelo(data);
    await novo.save();
    res.status(201).json(novo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  try {
    const lista = await Amarelo.find().sort({ createdAt: -1 });
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get("/:id", async (req, res) => {
  try {
    const item = await Vermelho.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Não encontrado" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", upload.single("foto"), async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.foto = req.file.filename;
    }

    if (data.latitude && data.longitude) {
      data.endereco = {
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
      };
      delete data.latitude;
      delete data.longitude;
    }

    const atualizado = await Amarelo.findByIdAndUpdate(req.params.id, data, {
      new: true,
    });
    res.json(atualizado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Amarelo.findByIdAndDelete(req.params.id);
    res.json({ message: "Removido" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
