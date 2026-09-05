const mongoose = require('mongoose');

const cupomSchema = new mongoose.Schema({
    codigo: String,
    desconto: Number,
    validade: Date
});

module.exports = mongoose.model('Cupom', cupomSchema);
