const { SlashCommandBuilder } = require('discord.js');
const Cupom = require('../models/Cupom');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addcupom')
        .setDescription('Cria um cupom de desconto')
        .addStringOption(option =>
            option.setName('codigo')
                .setDescription('Código do cupom (ex: PROMO10)')
                .setRequired(true))
        .addNumberOption(option =>
            option.setName('desconto')
                .setDescription('Desconto em % (ex: 10 para 10%)')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('validade')
                .setDescription('Data de validade (AAAA-MM-DD)')
                .setRequired(true)),

    async execute(interaction) {
        if (!interaction.member.permissions.has('ManageGuild')) {
            return interaction.reply({ content: '❌ Você precisa de permissão para gerenciar o servidor.', ephemeral: true });
        }

        const codigo = interaction.options.getString('codigo').toUpperCase();
        const desconto = interaction.options.getNumber('desconto');
        const validadeStr = interaction.options.getString('validade');
        const validade = new Date(validadeStr);

        if (desconto <= 0 || desconto > 100) {
            return interaction.reply({ content: '❌ Desconto inválido. Deve ser entre 1 e 100.', ephemeral: true });
        }
        if (isNaN(validade.getTime())) {
            return interaction.reply({ content: '❌ Data de validade inválida.', ephemeral: true });
        }

        const cupomExistente = await Cupom.findOne({ codigo });
        if (cupomExistente) {
            return interaction.reply({ content: '❌ Cupom com esse código já existe.', ephemeral: true });
        }

        const novoCupom = new Cupom({ codigo, desconto, validade });
        await novoCupom.save();

        await interaction.reply(`✅ Cupom **${codigo}** criado com ${desconto}% de desconto até ${validade.toLocaleDateString()}.`);
    }
};
