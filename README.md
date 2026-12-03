# Controle de Acesso Mobile

Aplicativo em Expo e React Native para autenticação local e gerenciamento de usuários, desenvolvido como trabalho prático da matéria de Mobile Applications do MBA Impacta.

## Funcionalidades

- Login usando os usuários armazenados no dispositivo.
- Listagem, cadastro e edição de usuários.
- Validação de campos obrigatórios, login único e confirmação de senha.
- Persistência local com AsyncStorage.

## Requisitos

- Node.js e npm.
- Expo Go em um dispositivo ou um emulador Android/iOS para executar o aplicativo.

## Executar

```bash
npm ci
npm start
```

Use `a` no terminal do Expo para abrir no Android, `i` para iOS ou `w` para web. Também estão disponíveis `npm run android`, `npm run ios` e `npm run web`.

## Estrutura

- `App.js`: navegação entre login, listagem e formulário.
- `components/`: telas de login, usuários e cadastro/edição.
- `data/`: usuários iniciais, armazenamento local e validação.
- `RELATORIO-TELA-2.md` e `RELATORIO-TELA-3.md`: detalhes das telas e decisões de implementação.

## Limitações

Os dados ficam somente no dispositivo; não há backend nem sincronização. As senhas são armazenadas localmente em texto puro, adequado apenas ao contexto acadêmico descrito no relatório, não para produção.
