const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

async function criarPix(valor, descricao) {
    try {
        const txid = uuidv4();
        const response = await axios.post('https://api.openpix.com.br/api/v1/charge', {
            correlationID: txid,
            value: Math.round(valor * 100),
            comment: descricao
        }, {
            headers: {
                Authorization: `App ${process.env.OPENPIX_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });

        return { txid, qrCode: response.data.charge.qrCodeImage, status: response.data.charge.status };
    } catch (err) {
        console.error('Erro ao criar PIX:', err.response ? err.response.data : err);
        return null;
    }
}

module.exports = criarPix;
