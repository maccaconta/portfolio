## v9
- Explore Case abre diretamente a apresentação técnica (#case).
- Controles dos cases incluem botão Home.
- Work redesenhado como showcase editorial com thumbnails dos primeiros slides e botão Back to home.

# Marcelo Maccaferri — Portfolio v3

## Como trocar rapidamente fotos e logos

A versão v3 foi construída para que **foto de capa e logo não fiquem presos ao HTML**.

### Opção mais simples: substituir o arquivo mantendo o mesmo nome

- Fotos: `assets/images/heroes/`
- Logos: `assets/logos/`

Exemplo: para trocar a foto do case Toyota, substitua `assets/images/heroes/automotive-motion.webp` por outra imagem com o mesmo nome.
Para trocar o logo, substitua `assets/logos/logo-toyota.svg` por um SVG com o mesmo nome.

### Opção centralizada: editar um único arquivo

Abra `assets/js/portfolio-config.js`. Cada projeto possui os campos:

- `hero`: arquivo de foto
- `logo`: arquivo de logo
- `position`: enquadramento CSS da foto

A home lê esse arquivo automaticamente.

## Publicação no GitHub Pages

Faça upload do conteúdo desta pasta para a raiz do repositório e habilite Settings > Pages > Deploy from a branch > main / root.

## Observação sobre logos

Os logos incluídos nesta versão são wordmarks neutros em SVG apenas para prototipagem. Substitua-os pelos arquivos oficiais das marcas antes da publicação definitiva, preservando os mesmos nomes de arquivo.


## v4 sections
- Home hero with company label + logo, animated Explore Case and scroll cue.
- Profile with impact metrics and executive capabilities.
- Education with compact institutional marks.
- Architecture with direct links to selected Lucid diagrams.
- CV section before final scope/footer.

### Education logos
The education marks in assets/logos/ are compact web renditions based on the institutions' public brand references. For formal trademark usage, replace them with the institutions' authorized official assets according to each brand policy.

## v5 refinements
- Removed the generic home Scroll cue; only project pages keep the animated Scroll to Case CTA.
- Removed duplicate company logo/name on the home hero (company name is now the primary identifier).
- Added subtle typographic color accents across Work/Profile/Architecture/project pages.
- Updated positioning to AI LEADERSHIP · EXECUTIVE TECHNOLOGY MANAGEMENT.
- Prevented big-number line breaks and added contact details to Profile.
