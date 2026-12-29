# Portfólio de Vitor Hugo Nascimento

Site pessoal em português (`/`) e inglês (`/en/`). Páginas estáticas feitas com Astro e TypeScript. O único JavaScript no navegador é o botão de tema.

## Rodar

Precisa do Node 22.23.4 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site e atualiza a cada mudança |
| `npm run check` | Confere os tipos. Acusa texto sem tradução |
| `npm test` | Testes unitários: datas, endereços, lista de projetos e pares de imagens |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Abre o que está em `dist/` |
| `npm run conferir` | Depois do build: confere rolagem lateral, acessibilidade, nitidez das imagens, animações e links internos em todas as páginas |
| `npm run conferir -- --capturas capturas` | Salva na pasta `capturas` uma imagem de cada página, largura e tema |
| `npm run logos` | Refaz `marca/logos/` a partir de `src/data/logos.ts` |
| `npm run kit` | Refaz `marca/kit/`: logos em PNG, peças de divulgação, carrossel e manual da marca |
| `npm run arquivos` | Depois do build: refaz os currículos em PDF e as imagens de compartilhamento |

Os quatro últimos usam o Chromium do Playwright. Instale com `npx playwright install chromium` ou aponte outro navegador na variável `CHROME_PATH`.

## Como mudar o site

A `main` só recebe mudanças por pull request.

1. Crie uma branch a partir da `main`: `git switch -c feat/nome-da-mudanca`.
2. Rode `npm run check`, `npm test`, `npm run build` e `npm run conferir`.
3. Envie a branch e abra o pull request. A CI (`.github/workflows/ci.yml`) repete essas quatro etapas.
4. Junte quando a CI ficar verde.

O GitHub recusa push direto na `main` e só libera a junção com a CI verde. O `npm install` também ativa `.githooks/pre-push`, que avisa antes de enviar.

## Onde fica cada coisa

- `src/data/`: todo o conteúdo. Projetos, certificações, ensino, formação e textos da interface, sempre com `pt` e `en`.
- `src/views/`: uma página por arquivo, usada pelos dois idiomas.
- `src/pages/`: só liga cada endereço à sua página.
- `src/components/` e `src/layouts/`: as peças e a base comum.
- `src/lib/rotas.ts`: o endereço de cada página nos dois idiomas.

## Adicionar um projeto

1. Copie um arquivo de `src/data/projetos/`. `genieops.ts` serve para um projeto de dados e `extrato.ts` para um aplicativo.
2. Troque `id`, `slug` e os textos. Em `area`, use `dados`, `ciencia`, `apps` ou `social`. A seção de ciência de dados só aparece quando tiver o primeiro projeto.
3. Coloque as imagens em `src/assets/img/` em dois tamanhos: `nome@1.webp` e `nome@2.webp`, este com o dobro da largura. Telas de computador usam 1104 e 2208 px. Telas de celular usam 320 e 640 px.
4. Inclua o projeto na lista de `src/data/projetos/index.ts`. A ordem da lista é a ordem no site.
5. Rode `npm run check`, `npm test`, `npm run build` e `npm run conferir`.
6. Rode `npm run arquivos` para o projeto entrar no currículo em PDF.

A página do projeto, o cartão no início, o rodapé e o currículo saem do mesmo arquivo. Com `publicado: false`, o projeto some de todos esses lugares.

A seção Próximos projetos sai de `src/data/proximos.ts`. Quando um deles ficar pronto, siga os passos acima e tire o item dessa lista. Com a lista vazia, a seção some.

Para uma certificação nova, basta um item em `src/data/certificacoes.ts`.

## Publicar na Vercel

1. Na Vercel, escolha **Add New > Project** e importe o repositório. Ela reconhece o Astro e não precisa de ajuste.
2. Quando houver domínio próprio, crie a variável `SITE_URL` com o endereço completo, como em `.env.example`. Sem ela, o site usa o endereço de produção da Vercel.
3. Publique e confira se `/robots.txt` mostra o endereço certo.

`SITE_URL` alimenta os links canônicos, o `hreflang`, as imagens de compartilhamento e o sitemap.
