# Loja Digital · Discord

Loja de produtos digitais com catálogo web e um bot de atendimento para Discord.

## Como explorar

Explore o catálogo e o carrinho com uma conta de teste. A interface web e o bot são aplicações independentes.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
cd web
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](web/src/App.tsx)
- [`src/App.tsx`](web/src/App.tsx)
- [Dependências e comandos](web/package.json)

A loja usa armazenamento local para simular contas. Use apenas dados fictícios. O bot fica em bot/ e exige configuração separada. Mantenha os tokens fora do frontend e do Git.

Para configurar o bot, use [bot/.env.example](bot/.env.example) como modelo para `bot/.env`. Instale as dependências em `bot` com `npm ci`. Para carregar o ambiente local, o comando em `bot/` é `node --env-file=.env index.js`. Revise as integrações e as permissões do bot em um servidor de testes. O fluxo de pagamentos não foi validado.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.

