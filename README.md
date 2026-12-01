<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="mobile/assets/images/brand/logo-branco.svg">
    <img src="mobile/assets/images/brand/logo.svg" alt="UniCash" height="72">
  </picture>
</p>

<p align="center">
  Gestão financeira pessoal para estudantes, famílias e a comunidade universitária.<br>
  Projeto da disciplina Requisitos de Software (FGA0313) — UnB/FGA, turma 02, 2026.2.
</p>

<p align="center">
  <a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0"><strong>Baixar APK</strong></a> ·
  <a href="https://mdsreq-fga-unb.github.io/REQ-2026.2-T02-UniCash/"><strong>Documentação</strong></a> ·
  <a href="mobile/README.md">App mobile</a> ·
  <a href=".github/CONTRIBUTING.md">Como contribuir</a>
</p>

---

## Sobre

O UniCash ajuda quem tem renda curta e variável a organizar o dinheiro do mês: registrar receitas e despesas, definir limites por categoria, acompanhar metas e ver para onde o dinheiro está indo. O app funciona sem internet, guarda os dados no próprio aparelho e não pede dados bancários.

A visão do produto, os requisitos (funcionais, não funcionais e regras de negócio), os casos de uso, o processo de engenharia de requisitos e as atas das reuniões com as clientes estão na [documentação do projeto](https://mdsreq-fga-unb.github.io/REQ-2026.2-T02-UniCash/).

## Organização do repositório

| Onde | O quê |
| --- | --- |
| [`mobile/`](mobile/) | app em React Native com Expo (SDK 58), Expo Router e TypeScript, com Firebase (Auth e Firestore) |
| branch [`docs`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/tree/docs) | documentação em MkDocs Material, publicada no GitHub Pages |
| [`.github/`](.github/) | CI/CD, templates de issue e PR, políticas do repositório |
| `docker-compose.yml` | ambiente de desenvolvimento do app em container |
| `.env.example` | modelo das variáveis de ambiente (Docker e Firebase); o `.env` real não vai para o git |

## Baixar o UniCash para Android

1. Abra a [release v1.0.0 no GitHub](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0).
2. Na seção **Assets**, baixe o arquivo `.apk`.
3. Abra o arquivo no seu celular Android e siga as instruções de instalação.

O APK também está disponível na [página do build no Expo](https://expo.dev/accounts/sevenspecs/projects/unicash/builds/fbf7aaf9-0654-488f-9f0a-172e5b54e920).

## Rodar o app

```bash
git clone git@github.com:mdsreq-fga-unb/REQ-2026.2-T02-UniCash.git
cd REQ-2026.2-T02-UniCash/mobile
nvm use
npm install
cp ../.env.example .env   # preencha as chaves do Firebase
npm start
```

Leia o QR code com o [Expo Go](https://expo.dev/go) no celular. As chaves do Firebase, o uso do Docker, a geração de builds no EAS e os workflows do GitHub Actions estão explicados no [README do app](mobile/README.md).

## Contribuir

Toda mudança parte de uma issue, segue em uma branch com prefixo (`feat/`, `fix/`, `docs/`, `chore/`) e entra por pull request com commits no padrão Conventional Commits. Os detalhes estão em [CONTRIBUTING](.github/CONTRIBUTING.md). Leia também o [código de conduta](.github/CODE_OF_CONDUCT.md), a [política de segurança](.github/SECURITY.md) e as [diretrizes de acessibilidade](.github/ACCESSIBILITY.md).

## Uso de IA

Este trabalho contou com apoio de ferramentas de inteligência artificial na análise dos requisitos, na redação da documentação, na geração de código e testes e na revisão. Todo o conteúdo foi conferido, ajustado e validado pela equipe, que é responsável pelas decisões e pelo resultado final.

## Equipe SevenSpecs

Bruno Duarte · Caio Pacheco · Dante Scarpati · Erick Alves · Evellyn Rocha · Leonardo Alves · Natan França

## Licença

[MIT](LICENSE) © 2026 Equipe UniCash (sevenspecs) — FGA/UnB
