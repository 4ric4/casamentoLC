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

## Firebase: RSVP e painel administrativo

As confirmações são gravadas na coleção `rsvps` do Firestore. O site aceita novos cadastros sem login; somente contas autorizadas podem consultar essa coleção. O painel de administração fica em `/admin` e usa Firebase Authentication com e-mail e senha.

1. No Firebase Console, crie um projeto e um app Web. Ative **Authentication → Sign-in method → Email/Password** e crie um banco em **Firestore Database**.
2. Copie `.env.example` para `.env.local` e preencha os quatro valores de configuração Web do Firebase. Cadastre os mesmos nomes como variáveis de ambiente no projeto Vercel para Preview e Production.
3. Crie seu usuário em **Authentication → Users → Add user**. Copie o UID gerado.
4. No Firestore, crie a coleção `admins` e um documento com o ID igual ao UID. Adicione o campo booleano `active` com valor `true`. Só então essa conta poderá abrir `/admin` e ler os RSVPs.
5. Publique as regras com Firebase CLI: `firebase deploy --only firestore:rules` (selecione seu projeto Firebase antes do deploy).

As regras em `firestore.rules` deixam o cadastro público somente para criação, validam os campos enviados e bloqueiam a leitura dos dados para visitantes. A configuração Web é pública por natureza; nunca coloque senhas ou chaves de conta de serviço em variáveis `VITE_*`.
# casamentoLC
