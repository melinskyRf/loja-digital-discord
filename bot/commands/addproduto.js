const { SlashCommandBuilder } = require('discord.js');
const Produto = require('../models/Produto');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addproduto')
        .setDescription('Adiciona um novo produto à loja')
        .addStringOption(option =>
            option.setName('nome')
                .setDescription('Nome do produto')
                .setRequired(true))
        .addNumberOption(option =>
            option.setName('preco')
                .setDescription('Preço do produto (R$)')
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName('estoque')
                .setDescription('Quantidade em estoque')
                .setRequired(true)),

    async execute(interaction) {
        if (!interaction.member.permissions.has('ManageGuild')) {
            return interaction.reply({ content: '❌ Você precisa de permissão para gerenciar o servidor.', ephemeral: true });
        }

        const nome = interaction.options.getString('nome');
        const preco = interaction.options.getNumber('preco');
        const estoque = interaction.options.getInteger('estoque');

        if (preco <= 0 || estoque < 0) {
            return interaction.reply({ content: '❌ Preço e estoque devem ser números válidos.', ephemeral: true });
        }

        const produtoExistente = await Produto.findOne({ nome });
        if (produtoExistente) {
            return interaction.reply({ content: '❌ Produto com esse nome já existe.', ephemeral: true });
        }

        const novoProduto = new Produto({ nome, preco, estoque, chaves: [] });
        await novoProduto.save();

        await interaction.reply(`✅ Produto **${nome}** criado com sucesso!`);
    }
};
