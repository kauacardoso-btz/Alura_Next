# Alura Next.js — Conheça o framework React

Repositório de estudos e projeto prático do curso **Next.js: conheça o framework React**, da Alura. O projeto `code-connect` é uma rede social para pessoas desenvolvedoras, construída com Next.js e React para explorar rotas, carregamento de dados, cache, paginação e otimização de imagens.

## Propósito

Registrar o aprendizado sobre os recursos do App Router do Next.js, aplicando layouts compartilhados, páginas dinâmicas, componentes assíncronos, `Suspense`, cache de dados, paginação por parâmetros da URL, otimização de imagens e conversão de Markdown para HTML.

## Aprendizados

- uso do componente `Image`, de `next/image`, para otimizar imagens locais e externas;
- configuração de domínios permitidos para imagens remotas com `images.remotePatterns`;
- organização de rotas com `layout.js` e `page.js` no App Router;
- importação e aplicação de fontes do Google com `next/font/google`;
- carregamento assíncrono de dados em componentes do servidor;
- uso de `cacheComponents` e da diretiva `"use cache"` para reaproveitar resultados;
- renderização progressiva com `Suspense` e conteúdo de fallback;
- paginação controlada por `searchParams` e links internos com `next/link`;
- criação de rotas dinâmicas com o segmento `[slug]`;
- conversão de Markdown para HTML usando `remark` e `remark-html`;
- registro de informações e erros em arquivos com `winston`.

## Organização dos exemplos

| Arquivo ou diretório | Conceito principal |
| --- | --- |
| `code-connect/app/layout.js` | layout raiz, metadados, fonte `Prompt` e estrutura compartilhada da aplicação |
| `code-connect/app/page.js` | listagem de posts, busca assíncrona, cache, `Suspense`, paginação e `searchParams` |
| `code-connect/app/posts/[slug]/page.js` | rota dinâmica de post, carregamento por `slug`, conversão de Markdown e fallback para post inexistente |
| `code-connect/app/components/Aside/Aside.jsx` | componente compartilhado com `Image` para exibir o logo |
| `code-connect/app/components/Avatar/Avatar.jsx` | componente reutilizável de avatar com imagem otimizada |
| `code-connect/app/components/CardPost/CardPost.jsx` | card de post, composição de componentes, links internos e imagem em destaque |
| `code-connect/next.config.mjs` | `cacheComponents`, prefetch parcial, Turbopack e autorização de imagens externas |
| `code-connect/data/posts.json` | dados de exemplo dos posts, autores, capas e conteúdo em Markdown |
| `code-connect/app/logger.js` | configuração do `winston` para os arquivos `error.log` e `combined.log` |
| `code-connect/package.json` | scripts de desenvolvimento, build, execução e lint, além das dependências do projeto |

## Como executar

Com o Node.js instalado, entre no diretório da aplicação e instale as dependências:

```bash
cd code-connect
npm install
```

O projeto busca os posts em `http://localhost:3042/posts`. Portanto, a API esperada precisa estar disponível nessa porta antes de abrir a aplicação. O repositório contém os dados de referência em `data/posts.json`, mas não define um script ou dependência para iniciar essa API.

Em seguida, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Para validar ou executar outras etapas disponíveis no projeto:

```bash
npm run lint
npm run build
npm start
```
