# Kit da marca

| Preciso de | Arquivo |
|---|---|
| Regras da marca | `manual-da-marca.pdf` |
| Logos em PNG, com fundo transparente | `logos/` |
| Logos em SVG, para impressão e tamanhos grandes | `../logos/` |
| Fontes | `fonte/`, com a licença em `fonte/OFL.txt` |
| Capa do perfil no LinkedIn, em português e inglês | `pecas/capa-linkedin-3168x792.png` e `pecas/capa-linkedin-en-3168x792.png` |
| Post e story do site, da família e de cada app | `pecas/post-*.png` e `pecas/story-*.png` |
| Apresentação dos apps em uma página | `pecas/ficha-a4.pdf` |
| Cartão de visita, 90 x 50 mm com 3 mm de sangria | `pecas/cartao-de-visita.pdf` |
| Carrosséis do LinkedIn | `linkedin/` |

Nos logos, `para-fundo-claro` tem o nome em preto e `para-fundo-escuro`, em branco.

As fontes trazem os caracteres do português e do inglês. As famílias completas estão no Google Fonts: [Barlow](https://fonts.google.com/specimen/Barlow) e [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed).

O Dia Redondo também tem kit próprio, no repositório dele, com carrossel e manual.

## Gerar de novo

`npm run kit` refaz logos, peças, carrossel e manual. As cores e os símbolos vêm de `src/data/logos.ts`. As fontes, os textos em `.txt` e `.md` e as capturas do site em `telas/` não são gerados. Refaça as capturas quando a página inicial mudar.
