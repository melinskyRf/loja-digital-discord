const mercadopago = require('mercadopago');
mercadopago.configure({ access_token: process.env.MERCADOPAGO_TOKEN });

async function criarPagamentoMP(descricao, valor) {
    const preference = {
        items: [{ title: descricao, quantity: 1, currency_id: 'BRL', unit_price: valor }],
        back_urls: {
            success: 'https://seu-dominio.com/sucesso',
            failure: 'https://seu-dominio.com/falha'
        },
        auto_return: 'approved'
    };

    const result = await mercadopago.preferences.create(preference);
    return result.body.init_point;
}

module.exports = criarPagamentoMP;
