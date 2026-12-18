const paypal = require('@paypal/checkout-server-sdk');

const environment = new paypal.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_SECRET);
const client = new paypal.core.PayPalHttpClient(environment);

async function criarPagamentoPayPal(valor, descricao) {
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer('return=representation');
    request.requestBody({
        intent: 'CAPTURE',
        purchase_units: [{ amount: { currency_code: 'BRL', value: valor.toFixed(2) }, description: descricao }],
        application_context: {
            return_url: 'https://seu-dominio.com/paypal-sucesso',
            cancel_url: 'https://seu-dominio.com/paypal-cancelado'
        }
    });

    const order = await client.execute(request);
    return order.result.links.find(link => link.rel === 'approve').href;
}

module.exports = criarPagamentoPayPal;
