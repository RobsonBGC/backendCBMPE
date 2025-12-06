const mongoose = require("mongoose");

const VermelhoSchema = new mongoose.Schema({
  protocolo: String,
  ome: String,
  razao: String,
  cnpj: String,
  validade: String,
  encaminhado: String,
  processo: String,
  ambiente: String,
  atuacao: String,
  pontoBase: String,
  aviso: String,
  dataAviso: String,
  desastre: String,
  foto: String,
  codDesastre: String,
  grupo: String,
  subgrupo: String,
  tipoClassificacao: String,

  endereco: {
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null }
  }
}, { timestamps: true });

module.exports = mongoose.model("Vermelho", VermelhoSchema);
