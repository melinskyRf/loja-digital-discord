const { SlashCommandBuilder } = require('discord.js');
const Produto = require('../models/Produto');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('addchave')
        .setDescription('Adiciona uma chave/serial a um produto')
        .addStringOption(option =>
            option.setName('produto')
                .setDescription('Nome do produto')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('chave')
                .setDescription('Chave/serial para adicionar')
                .setRequired(true)),

    async execute(interaction) {
        if (!interaction.member.permissions.has('ManageGuild')) {
            return interaction.reply({ content: '❌ Você precisa de permissão para gerenciar o servidor.', ephemeral: true });
        }

        const nomeProduto = interaction.options.getString('produto');
        const chave = interaction.options.getString('chave');

        const produto = await Produto.findOne({ nome: nomeProduto });
        if (!produto) {
            return interaction.reply({ content: '❌ Produto não encontrado.', ephemeral: true });
        }

        produto.chaves.push(chave);
        produto.estoque++;
        await produto.save();

        await interaction.reply(`✅ Chave adicionada ao produto **${nomeProduto}** com sucesso! Estoque atual: ${produto.estoque}`);
    }
};
