const { Client, GatewayIntentBits, Partials, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, PermissionFlagsBits } = require('discord.js');
const Produto = require('./models/Produto');
const Cupom = require('./models/Cupom');
const Assinatura = require('./models/Assinatura');
const criarPix = require('./utils/criarPix');
const verificarPix = require('./utils/verificarPix');
const criarPagamentoMP = require('./utils/mercadoPago');
const criarPagamentoPayPal = require('./utils/paypal');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages, GatewayIntentBits.GuildMessages],
    partials: [Partials.Channel]
});

client.on('interactionCreate', async interaction => {
    if (interaction.isButton()) {
        const [action, produtoId, extra] = interaction.customId.split('_');

        if (action === 'comprar') {
            // Modal para cupom
            const modal = new ModalBuilder()
                .setCustomId(`cupom_${produtoId}`)
                .setTitle('Cupom de Desconto (Opcional)');

            const input = new TextInputBuilder()
                .setCustomId('codigo')
                .setLabel('Digite seu cupom (ou deixe vazio)')
                .setStyle(TextInputStyle.Short)
                .setRequired(false);

            modal.addComponents(new ActionRowBuilder().addComponents(input));
            await interaction.showModal(modal);
        }

        if (action === 'pagamento') {
            // Pagamento pelo método escolhido (pix, mp, paypal)
            const metodo = produtoId; // aqui o método vem no lugar de produtoId no customId
            const idCompra = extra;   // idCompra é o ID do produto comprado

            const produto = await Produto.findById(idCompra);
            if (!produto) return interaction.reply({ content: 'Produto não encontrado.', ephemeral: true });

            if (metodo === 'pix') {
                // Gerar PIX via OpenPix
                const pix = await criarPix(produto.preco, `Compra ${produto.nome}`);
                if (!pix) return interaction.reply({ content: 'Erro ao gerar PIX.', ephemeral: true });

                const embed = new EmbedBuilder()
                    .setTitle('💳 Pagamento via PIX')
                    .setDescription(`Produto: **${produto.nome}**\nPreço: R$${produto.preco.toFixed(2)}\n\nEscaneie o QR Code:`)
                    .setImage(pix.qrCode)
                    .setColor(0x00ff00);

                const btnConfirmar = new ActionRowBuilder()
                    .addComponents(new ButtonBuilder().setCustomId(`confirmarPix_${produto._id}_${pix.txid}`).setLabel('Já paguei').setStyle(ButtonStyle.Success));

                return interaction.reply({ embeds: [embed], components: [btnConfirmar], ephemeral: true });
            }

            if (metodo === 'mp') {
                const link = await criarPagamentoMP(`Compra ${produto.nome}`, produto.preco);
                if (!link) return interaction.reply({ content: 'Erro ao gerar pagamento Mercado Pago.', ephemeral: true });

                const embed = new EmbedBuilder()
                    .setTitle('💳 Pagamento via Mercado Pago')
                    .setDescription(`[Clique aqui para pagar](${link})\nProduto: **${produto.nome}**\nPreço: R$${produto.preco.toFixed(2)}`)
                    .setColor(0x00ff00);

                return interaction.reply({ embeds: [embed], ephemeral: true });
            }

            if (metodo === 'paypal') {
                const link = await criarPagamentoPayPal(produto.preco, `Compra ${produto.nome}`);
                if (!link) return interaction.reply({ content: 'Erro ao gerar pagamento PayPal.', ephemeral: true });

                const embed = new EmbedBuilder()
                    .setTitle('💳 Pagamento via PayPal')
                    .setDescription(`[Clique aqui para pagar](${link})\nProduto: **${produto.nome}**\nPreço: R$${produto.preco.toFixed(2)}`)
                    .setColor(0x00ff00);

                return interaction.reply({ embeds: [embed], ephemeral: true });
            }
        }

        if (action === 'confirmarPix') {
            // Confirmar pagamento PIX
            const produtoId = extra; // pegar produtoId do final do customId
            const txid = produtoId;

            const pago = await verificarPix(txid);
            if (!pago) return interaction.reply({ content: 'Pagamento não confirmado ainda. Tente mais tarde.', ephemeral: true });

            const produto = await Produto.findById(extra);
            if (!produto || produto.chaves.length === 0 || produto.estoque <= 0) {
                return interaction.reply({ content: 'Produto sem estoque.', ephemeral: true });
            }

            // Entrega da chave e atualização de estoque
            const chave = produto.chaves.shift();
            produto.estoque--;
            await produto.save();

            await interaction.user.send(`Sua chave para **${produto.nome}**:\n\`\`\`${chave}\`\`\``)
                .catch(() => interaction.reply({ content: 'Não consegui enviar a chave no privado. Ative suas DMs.', ephemeral: true }));

            await interaction.update({ content: 'Pagamento confirmado! Chave enviada no privado.', embeds: [], components: [] });
            // Aqui você pode adicionar criação de ticket e log de venda...
        }
    }

    if (interaction.isModalSubmit()) {
        if (interaction.customId.startsWith('cupom_')) {
            const produtoId = interaction.customId.split('_')[1];
            const codigoCupom = interaction.fields.getTextInputValue('codigo').toUpperCase();

            const produto = await Produto.findById(produtoId);
            if (!produto) return interaction.reply({ content: 'Produto não encontrado.', ephemeral: true });

            let precoFinal = produto.preco;
            if (codigoCupom) {
                const cupom = await Cupom.findOne({ codigo: codigoCupom, validade: { $gte: new Date() } });
                if (cupom) precoFinal = precoFinal * (1 - cupom.desconto / 100);
            }

            // Perguntar método de pagamento
            const embed = new EmbedBuilder()
                .setTitle('Escolha o método de pagamento')
                .setDescription(`Produto: **${produto.nome}**\nPreço final: R$${precoFinal.toFixed(2)}`)
                .setColor(0x6c63ff);

            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder().setCustomId(`pagamento_pix_${produtoId}`).setLabel('PIX').setStyle(ButtonStyle.Primary),
                    new ButtonBuilder().setCustomId(`pagamento_mp_${produtoId}`).setLabel('Mercado Pago').setStyle(ButtonStyle.Success),
                    new ButtonBuilder().setCustomId(`pagamento_paypal_${produtoId}`).setLabel('PayPal').setStyle(ButtonStyle.Danger),
                );

            return interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
        }
    }
});

client.login(process.env.TOKEN);

client.on('interactionCreate', async interaction => {
    // ... outros handlers

    if (interaction.isButton()) {
        // VIP
        if (interaction.customId === 'vip_pix') {
            const preco = 19.90;
            const pix = await criarPix(preco, 'Assinatura VIP mensal');
            if (!pix) return interaction.reply({ content: 'Erro ao gerar PIX.', ephemeral: true });

            const embed = new EmbedBuilder()
                .setTitle('Pagamento VIP via PIX')
                .setDescription(`Escaneie o QR Code para pagar a assinatura VIP.\nValor: R$${preco}`)
                .setImage(pix.qrCode)
                .setColor(0x00ff00);

            const btnConfirmar = new ActionRowBuilder()
                .addComponents(new ButtonBuilder().setCustomId(`confirmarVipPix_${pix.txid}`).setLabel('Já paguei').setStyle(ButtonStyle.Success));

            return interaction.reply({ embeds: [embed], components: [btnConfirmar], ephemeral: true });
        }

        if (interaction.customId === 'vip_mp') {
            const preco = 19.90;
            const link = await criarPagamentoMP('Assinatura VIP mensal', preco);
            if (!link) return interaction.reply({ content: 'Erro ao gerar pagamento Mercado Pago.', ephemeral: true });

            const embed = new EmbedBuilder()
                .setTitle('Pagamento VIP Mercado Pago')
                .setDescription(`[Clique para pagar](${link})\nValor: R$${preco}`)
                .setColor(0x00ff00);

            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (interaction.customId === 'vip_paypal') {
            const preco = 19.90;
            const link = await criarPagamentoPayPal(preco, 'Assinatura VIP mensal');
            if (!link) return interaction.reply({ content: 'Erro ao gerar pagamento PayPal.', ephemeral: true });

            const embed = new EmbedBuilder()
                .setTitle('Pagamento VIP PayPal')
                .setDescription(`[Clique para pagar](${link})\nValor: R$${preco}`)
                .setColor(0x00ff00);

            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        // Confirmar pagamento PIX VIP
        if (interaction.customId.startsWith('confirmarVipPix_')) {
            const txid = interaction.customId.split('_')[1];
            const pago = await verificarPix(txid);
            if (!pago) return interaction.reply({ content: 'Pagamento não confirmado.', ephemeral: true });

            // Salvar assinatura VIP no banco e adicionar cargo
            const userId = interaction.user.id;
            const vipRoleId = process.env.VIP_ROLE_ID;
            const guild = interaction.guild;

            // Salvar no DB
            const hoje = new Date();
            const renovacao = new Date();
            renovacao.setMonth(renovacao.getMonth() + 1);

            await Assinatura.findOneAndUpdate(
                { userId },
                { ativo: true, metodo: 'PIX', renovacao },
                { upsert: true }
            );

            // Dar cargo VIP
            const member = await guild.members.fetch(userId);
            if (member) await member.roles.add(vipRoleId);

            await interaction.update({ content: 'Assinatura VIP ativa! Cargo adicionado.', embeds: [], components: [] });
        }
    }
});
