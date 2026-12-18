const axios = require('axios');

async function verificarPix(txid) {
    try {
        const response = await axios.get(`https://api.openpix.com.br/api/v1/charge/${txid}`, {
            headers: { Authorization: `App ${process.env.OPENPIX_TOKEN}` }
        });
        return response.data.charge.status === 'COMPLETED';
    } catch (err) {
        console.error('Erro ao verificar PIX:', err);
        return false;
    }
}

module.exports = verificarPix;
