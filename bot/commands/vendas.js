const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');
const Produto = require('../models/Produto');
const Cupom = require('../models/Cupom');
const criarPix = require('../utils/criarPix');
const criarPagamentoMP = require('../utils/mercadoPago');
const criarPagamentoPayPal = require('../utils/paypal');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('vendas')
        .setDescription('Lista os produtos disponíveis para compra'),

    async execute(interaction) {
        const produtos = await Produto.find();
        if (!produtos.length) return interaction.reply('❌ Nenhum produto disponível.');

        const embed = new EmbedBuilder()
            .setTitle('🛒 Loja Oficial')
            .setDescription('Clique no botão para comprar um produto.')
            .setColor(0x6c63ff);

        const row = new ActionRowBuilder();
        produtos.forEach(produto => {
            embed.addFields({ name: produto.nome, value: `💰 R$${produto.preco.toFixed(2)}\n📦 Estoque: ${produto.estoque}` });
            if (produto.estoque > 0) {
                row.addComponents(
                    new ButtonBuilder()
                        .setCustomId(`comprar_${produto._id}`)
                        .setLabel(`Comprar ${produto.nome}`)
                        .setStyle(ButtonStyle.Primary)
                );
            }
        });

        await interaction.reply({ embeds: [embed], components: [row] });
    }
};
