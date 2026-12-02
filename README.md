# OW Café — site

Landing page da **OW Café e Gastronomia** (São José do Rio Preto, SP): cafeteria de cafés especiais com cara de rua — tijolo preto, cano amarelo, lambe-lambe e spray.

## Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **motion** (animações do cardápio de bebidas)
- Estrutura compatível com **shadcn/ui** (`components.json`, alias `@/`, `cn()` em `src/lib/utils.ts`)

## Comandos

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera dist/
npm run preview   # serve dist/ localmente
```

## Estrutura

```
index.html                     página estática (todo o conteúdo e o SVG da marca)
public/                        favicon.svg, ow-logo.svg
src/
  main.tsx                     entrada: CSS, scripts do site e carga preguiçosa do React
  site.ts                      header, menu mobile, ano, animações de entrada
  bar.tsx                      monta a "ilha" React em #bar-menu
  index.css                    Tailwind (escaneia só src/)
  styles/site.css              visual do site, dentro de @layer site
  lib/utils.ts                 cn() — clsx + tailwind-merge
  components/
    ui/coffee-pour-menu.tsx    componente original, sem alterações
    ow-bar-menu.tsx            bebidas da OW + pele da marca aplicada ao componente
```

### Por que `src/components/ui`

É o caminho que o shadcn CLI usa por padrão (`components.json → aliases.ui`). Quem roda `npx shadcn@latest add button` recebe o arquivo ali, e os imports resolvem como `@/components/ui/...`. Manter essa pasta separa os **primitivos** (genéricos, reutilizáveis, atualizáveis pelo CLI) dos **componentes compostos** da marca, que ficam em `src/components/`. Por isso o `coffee-pour-menu.tsx` segue intacto em `ui/` e toda a personalização da OW mora em `ow-bar-menu.tsx`: se o componente original for atualizado, a marca não se perde.

Para adicionar outros componentes shadcn:

```bash
npx shadcn@latest add <componente>
```

### Arquitetura de ilha

O site é HTML estático. O React só é baixado quando o visitante se aproxima da seção "A casa": um `IntersectionObserver` faz o prefetch a 600 px de distância e monta o componente quando 25% dele está visível. O JS inicial fica em torno de 2 KB gzip. Sem JavaScript, a seção mostra uma lista simples de bebidas.

### Camadas de CSS

Os dois arquivos de CSS declaram `@layer theme, base, site, components, utilities;`. O reset do site fica em `site`, abaixo das utilities do Tailwind, então não anula o padding nem a margem do componente.

## Deploy

O site precisa do build. Na Vercel ou na Netlify, o Vite é detectado sozinho (build `npm run build`, saída `dist`). No GitHub Pages, publique `dist/` por meio de um workflow do Actions. O `base: "./"` no `vite.config.ts` já gera caminhos relativos.

## A confirmar com a casa

- Horário de funcionamento (há fontes divergentes)
- Endereço exato: número 4557 ou 4559
- Bebidas reais do cardápio (as do balcão são clássicos de espresso)
- Preço atual do kit degustação
- @ do Instagram
- Fotos reais do espaço, que podem entrar no hero e na seção "A casa"
