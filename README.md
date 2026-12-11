# Portfólio Profissional — Dayse Monteiro

Portfólio existente aprimorado com Astro 4, Tailwind CSS 3 e TypeScript, mantendo a identidade escura e os detalhes em índigo.

## Executar localmente

```sh
npm install
npm run dev
npm run build
```

A página inicial é `src/pages/index.astro`; os cinco estudos de caso são gerados por `src/pages/cases/[slug].astro`, usando `src/config/cases.ts`. Os materiais originais ficam em `public/cases/`.

## Publicação

Atualize os arquivos no repositório original e teste a implantação de prévia na Vercel antes de incorporar à branch main. Não substitua o projeto ou domínio.

## Pontos a revisar

- A instalação de dependências não pôde ser testada neste ambiente por falha de DNS no registro npm. Execute `npm install` e `npm run build` antes da publicação.
- Os cases de Movvi e Conecta Educação SLZ são resumos iniciais, sem interfaces originais ou links de protótipos.
- Confirme as contribuições individuais em projetos de equipe, a autorização para publicar os materiais e os links públicos do Figma.
- Os resultados simulados do Ponto de Sabores e as etapas pendentes de validação estão identificados.
- A configuração atual usa a integração oficial Tailwind 3. Alguns componentes legados não são utilizados pelas páginas atuais e foram preservados.
