# Convite Leandro & Caroline

Site de convite criado com Vue 3 e Vite. Os dados do evento e os locais estão modelados nas classes `WeddingEvent` e `WeddingLocation`; a contagem regressiva é encapsulada na classe `Countdown`.

A interface está dividida em componentes independentes em `src/components/`: cabeçalho, hero, história, contagem regressiva, locais, presentes, RSVP e rodapé. `src/App.vue` apenas monta as seções e fornece os dados do evento. A arte das alianças e o QR Pix são arquivos locais para entrarem no build sem depender de links externos.

## Desenvolvimento e build

Requer Node.js e npm instalados:

```sh
npm install
npm run dev
npm run build
```

O build de produção é gerado em `dist/`. Para publicar na Vercel, importe a pasta `outputs` como projeto; o comando de build é `npm run build` e a pasta de saída é `dist`. O arquivo `vercel.json` encaminha rotas para a aplicação Vue.

O formulário de presença é apenas visual/local nesta versão: para coletar respostas, será necessário conectá-lo a um serviço ou backend.
# casamentoLC
