const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
    nome: String,
    preco: Number,
    estoque: Number,
    chaves: [String]
});

module.exports = mongoose.model('Produto', produtoSchema);
