# VISION.MOVV - instruções permanentes para agentes de código

## Projeto

Portfólio audiovisual autoral de Alexandre Machado. Linguagem cinematográfica, autoral e precisa. A obra vem antes da interface. Leia também `PRODUCT.md` e `README.md`.

- Repositório oficial: `https://github.com/alexandreacademiapx/VISION.MOVV`
- Produção: `https://visionmovv.vercel.app/`. A Vercel publica automaticamente o que entra na `main`.
- Site estático: HTML, CSS e JavaScript puros, sem Node, sem dependências e sem build. Não reintroduzir framework sem autorização.
- Os caminhos são relativos e o site também precisa abrir direto do arquivo (`file://`): não usar `fetch` nem módulos ES.
- A versão anterior, em Next.js, está na tag `site-anterior-2026-07`.

## Antes de alterar

1. `git status` e, com a árvore limpa, `git pull --ff-only origin main`.
2. Ler os arquivos envolvidos e os commits recentes.
3. Se o pedido for só análise ou explicação, não editar nem publicar.
4. Mostrar mudanças visuais em prévia. Só publicar na `main` depois da aprovação do Alexandre.

## Direção aprovada (dezembro de 2026)

- A logo em recortes, baseada no GIF, aparece somente na abertura. Não repetir na barra nem no rodapé.
- Barra do topo com o nome escrito, controles de tema e idioma animados.
- Cursor: o V da logo recortado, com etiquetas em recortes. Só em computador com mouse.
- Color grading: comparação antes e depois em alta resolução.
- Contato somente pelo Instagram. Não publicar e-mail sem autorização.
- Títulos em Barlow Condensed e textos em Barlow, com as fontes locais de `fontes/`.
- Não inventar textos nem dados de projetos. Os antigos parágrafos de apoio (`body`) foram removidos de propósito.
- Não misturar mídias entre projetos nem remover obras sem autorização.

## Regras técnicas

- Funcionar em PT-BR e EN, nos temas claro e escuro. As escolhas ficam em `localStorage` (`vision-language` e `vision-theme`).
- Animar só `transform`, `opacity` e `clip-path`. Respeitar `prefers-reduced-motion`.
- Alvos de toque com cerca de 44 px. Sem rolagem horizontal.
- Filmes com som começam mudos.

## Validação

1. `node --check` em cada arquivo de `js/`.
2. Conferir em 375 px, tablet e 1440 px, nos dois temas e nos dois idiomas: abertura, projetos, comparador de cor, página de projeto, imagem ampliada e console sem erros.
3. Nunca afirmar que está publicado sem abrir `https://visionmovv.vercel.app/` e conferir.
