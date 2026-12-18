const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const criarPix = require('../utils/criarPix');
const criarPagamentoMP = require('../utils/mercadoPago');
const criarPagamentoPayPal = require('../utils/paypal');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('assinatura')
        .setDescription('Assine o VIP mensal'),

    async execute(interaction) {
        const preco = 19.90;

        const embed = new EmbedBuilder()
            .setTitle('Assinatura VIP')
            .setDescription(`Assine VIP por R$${preco.toFixed(2)}/mês\nEscolha um método de pagamento:`)
            .setColor(0xffd700);

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder().setCustomId('vip_pix').setLabel('PIX').setStyle(ButtonStyle.Primary),
                new ButtonBuilder().setCustomId('vip_mp').setLabel('Mercado Pago').setStyle(ButtonStyle.Success),
                new ButtonBuilder().setCustomId('vip_paypal').setLabel('PayPal').setStyle(ButtonStyle.Danger),
            );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};
