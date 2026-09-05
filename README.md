# Discord Bot Store

> **Conteúdo Educativo** - Projeto de estudo sobre desenvolvimento de bots para Discord, integração com gateways de pagamento e gerenciamento de produtos digitais.

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](#)
[![Discord.js](https://img.shields.io/badge/Discord.js-14-5865F2?style=flat-square&logo=discord&logoColor=white)](#)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=flat-square&logo=mongodb&logoColor=white)](#)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](#)

## Sobre o Projeto

Bot Discord para venda de produtos digitais com suporte a múltiplos métodos de pagamento (PIX, MercadoPago, PayPal).

### Objetivo Educativo

- Desenvolvimento de bots Discord com Discord.js v14
- Integração com gateways de pagamento (OpenPix, MercadoPago, PayPal)
- Modelagem de dados com MongoDB/Mongoose
- Sistema de assinaturas e VIP roles
- Gerenciamento de cupons e chaves de ativação

## Funcionalidades

### Produtos
- Cadastro de produtos via comando slash
- Gerenciamento de estoque e chaves
- Entrega automática via DM

### Pagamentos
- **PIX** (OpenPix) - QR Code instantâneo
- **MercadoPago** - Checkout Redirecionado
- **PayPal** - Pagamento web

### Assinaturas
- Planos VIP mensais (R$19,90/mês)
- Atribuição automática de cargo Discord
- Renovação e cancelamento

### Cupons
- Criação de cupons com desconto
- Limites de uso
- Validade configurável

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| Node.js | Runtime |
| Discord.js v14 | API Discord |
| MongoDB/Mongoose | Banco de dados |
| OpenPix API | Pagamento PIX |
| MercadoPago API | Pagamento cartão |
| PayPal API | Pagamento web |

## Como Rodar

```bash
cd "Bot discod"
npm install
# Configure o .env com suas credenciais
node deploy-commands.js
node index.js
```

## Configuração (.env)

```env
DISCORD_TOKEN=seu_token
CLIENT_ID=seu_client_id
OPENPIX_API_KEY=sua_api_key
MERCADOPAGO_ACCESS_TOKEN=seu_token
PAYPAL_CLIENT_ID=seu_client_id
PAYPAL_CLIENT_SECRET=seu_secret
MONGODB_URI=mongodb://localhost:27017/loja
```

## Estrutura

```
Bot discod/
├── index.js              # Bot principal
├── deploy-commands.js    # Deploy dos comandos
├── models/
│   ├── Produto.js        # Modelo de produto
│   ├── Cupom.js          # Modelo de cupom
│   └── Assinatura.js     # Modelo de assinatura
├── commands/
│   ├── addproduto.js     # Adicionar produto
│   ├── addchave.js       # Adicionar chave
│   ├── addcupom.js       # Adicionar cupom
│   ├── assinatura.js     # Gerenciar assinatura
│   └── vendas.js         # Relatório de vendas
├── utils/
│   ├── criarPix.js       # Criar pagamento PIX
│   ├── verificarPix.js   # Verificar pagamento
│   ├── mercadoPago.js    # Integração MercadoPago
│   └── paypal.js         # Integração PayPal
└── .env                  # Variáveis de ambiente
```

## Autor

**Rafael Melinsky** - Desenvolvedor Full Stack

- GitHub: [@melinskyRf](https://github.com/melinskyRf)
- Site: [devmelinsky.site](https://devmelinsky.site)

---

> 📚 **Conteúdo Educativo** - Para aprender sobre bots Discord e pagamentos.
