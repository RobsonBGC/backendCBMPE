const mongoose = require('mongoose');

const AmareloSchema = new mongoose.Schema({
  protocolo: String,
  pontoBase: String,
  ome: String,
  data: String,
  hora: String,
  descricao: String,
  viatura: String,
  responsavel: String,
  natureza: String,
  aviso: String,
  dataAviso: String,
  desastre: String,
  codDesastre: String,
  tipoProduto: String,
  situacaoProduto: String,
  regularidades: String,
  razao: String,
  cnpj: String,
  validade: String,
  foto: String,
  encaminhado: String,

  endereco: {
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null }
  }

}, { timestamps: true });

module.exports = mongoose.model('Amarelo', AmareloSchema);
