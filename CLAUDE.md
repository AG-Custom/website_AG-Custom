# CLAUDE.md — Website AG Custom

Site institucional/portfólio da **AG Custom** (estúdio em Vitória/ES que desenvolve sites, aplicativos e sistemas sob medida). Conteúdo e UI em **português (pt-BR)**. Domínio: `https://www.agcustom.com.br`.

> O redesign completo foi implementado no branch `redesign` (nov/2026). Documentos de referência:
> - [docs/design-system.md](docs/design-system.md): tokens e componentes. **Código novo deve seguir esta especificação.**
> - [docs/direcao-redesign.md](docs/direcao-redesign.md): posicionamento ("Digital, com personalidade"), estratégia comercial, portfólio e referências
> - [docs/pendencias.md](docs/pendencias.md): material e decisões ainda em aberto
> - [docs/estudo-de-caso-redesign.md](docs/estudo-de-caso-redesign.md): diagnóstico do site antigo (histórico)
>
> - [docs/posts/README.md](docs/posts/README.md): **posts de Instagram** (artes, carrosséis). Leia antes de gerar qualquer arte. **Tudo da geração de posts é só local** (no `.gitignore`: `docs/posts/`, `marketing/`, `scripts/export-arte.mjs`, `src/app/(arte)/`, `src/components/arte/`). Não commite esses arquivos e não faça código do site depender deles.
>
> **Dois temas (dez/2026).** O site institucional (`(site)`) é **claro e editorial**: fundo branco, tinta preta, Host Grotesk, cor forte só nas fotos e marcas dos clientes, vidro claro sobre imagem. A landing de oferta (`(oferta)`) e as artes continuam no **tema escuro** original. Referência visual aprovada: `docs/propostas/visual-claro/index.html`.
>
> Direção do site em uma linha: sistemas sob medida em primeiro lugar, demonstrações que o visitante usa, projetos reais grandes, títulos enormes, cor e interação em vez de texto corrido, e pouco enfeite (sem eyebrow, numeração 01/02, fonte mono ou palavra colorida em título).

## Stack

- **Next.js 15.3 (App Router)** + **React 19** + **TypeScript 5.8** (`strict`)
- **SCSS**: tokens globais (CSS custom properties) + CSS Modules por componente. `clsx` para classes.
- Fontes via `next/font/google`: site em **Host Grotesk** (`components/layout/SiteTheme.tsx`); oferta e artes em **Geist Sans** + **Geist Mono** (`src/app/layout.tsx`).
- Sem libs de UI, animação ou ícones (animações em CSS + IntersectionObserver; ícones em `components/ui/Icons.tsx`).
- Deploy: Vercel. Alias: `@/*` → `src/*`.

## Comandos

```bash
npm run dev     # http://localhost:7000 (porta 7000)
npm run build   # pare o dev server antes: os dois usam a pasta .next
npm run lint
npx tsc --noEmit
npm run arte -- <slug>   # exporta um post de Instagram em PNG (dev server ligado); ver docs/posts
```

Não há testes automatizados nem CI.

## Estrutura

```
src/
  app/
    layout.tsx               # fontes, metadata/OG base, JSON-LD (ProfessionalService), RevealObserver (sem Header/Footer)
    (site)/                  # site institucional: layout.tsx com SiteTheme (tema claro) + Header + Footer
      page.tsx               # Home: Hero + demos, Projetos, Serviços, Processo, Sobre, FaqChat, CTA
      projetos/page.tsx      # lista completa
      projetos/[slug]/page.tsx # estudo de caso (SSG via generateStaticParams)
      contatos/              # página + ContactForm (client)
      faq/page.tsx           # FAQ completo + JSON-LD FAQPage
      design-system/page.tsx # documentação viva (noindex, bloqueada no robots)
      not-found.tsx + [...rest]/ # 404: o catch-all chama notFound() para usar o layout do site
      opengraph-image.tsx    # imagem de compartilhamento do site (tema claro)
    (oferta)/                # landing pages de tráfego: header mínimo sem menu, barra fixa de WhatsApp, captura de UTM
      site-essencial/page.tsx # oferta "Site Essencial" R$ 150/mês (ver docs/estudo-oferta-site-mensal.md)
    (arte)/arte/             # artes de Instagram (SÓ em dev; 404 em produção): _modelo/ para copiar, <slug>/ por post
    api/contact/route.ts     # valida, honeypot, repassa à API externa (API_URL + API_KEY)
    sitemap.ts, robots.ts, opengraph-image.tsx
  content/                   # TODO o conteúdo editável: site.ts, projects.ts, home.ts, oferta.ts (preço e textos da oferta), demos.ts (dados fictícios das demos)
  lib/                       # whatsapp.ts (link wa.me + código de origem do anúncio), tracking.ts (eventos de conversão)
  components/
    ui/        Button, SectionHead (site), Layout (Container, Tag; Section, SectionHeader, Meta e Eyebrow só na oferta), MediaFrame, Logo, Icons, RevealObserver, GlassCursor e GlassScrollbar (site, client)
    layout/    SiteTheme (tema claro + fonte), Header (client: menu mobile acessível), Footer
    sections/  Hero, demos/ (DemoStage + Pedidos, Financeiro, Agenda; client), ProjectShowcase, Services, Process, About, Faq (lista), FaqChat (client, home), CtaBand (+ LogoVideo client)
    arte/      PostBoard (moldura 1080×1350) + templates/ (tipos de slide dos posts)
    oferta/    OfferChrome, OfferHero (+ HeroShowcase client), OfferSections, SimpleSteps, ExampleSite (sites de exemplo por segmento), SegmentPicker, WhatsAppCta, StickyCta, AttributionCapture
  styles/      tokens.scss, _mixins.scss (up/down/motion/hover/label), globals.scss
scripts/cursor/              # gera public/cursor (cursor de vidro); ver o README de lá
scripts/export-arte.mjs      # PNG dos posts via Chrome headless
marketing/instagram/<slug>/  # artes exportadas + legenda.md + zip (índice em marketing/instagram/README.md)
public/
  logo.svg
  logo-ag.mp4                # animação da logo (fechamento), feita no projeto agcustom-videos
  cursor/                    # seta de vidro (gerada; não edite à mão)
  demo/                      # fotos usadas na demo de pedidos
  projects/<slug>/desktop.webp (2400px) + mobile.webp (780px), opcionais: capa*.webp e telas extras (trocou uma imagem? use nome novo, o cache guarda a antiga)
```

## Regras do Design System

- **Cores, tipos, espaços, raios e durações só via tokens** (`var(--color-accent)`, `var(--space-6)`…). Nada de hex solto em componentes.
- Breakpoints **mobile-first** com `@include up(md)` (sm 640, md 768, lg 1024, xl 1280). Nunca use JS para responsividade.
- **Temas:** os tokens escuros ficam em `:root`; `[data-theme="light"]` (no fim de `tokens.scss`) redefine os mesmos nomes para o site. Componentes usados pelos dois (Button, Layout, Faq, Icons, Logo) têm o ajuste claro num bloco `:global([data-theme="light"])` no fim do módulo. **Mudou um deles? Confira `/site-essencial`.**
- **Violeta no site:** vem das barras da logo. Só em aba ativa, página atual, hover e foco; nunca em palavra de título. Na oferta vale a regra antiga (ação primária + uma palavra `.accent`).
- Server Components por padrão; `"use client"` só para Header, demos, FaqChat, LogoVideo, ContactForm, RevealObserver, GlassCursor, GlassScrollbar e, na oferta, WhatsAppCta, HeroShowcase, SegmentPicker, StickyCta e AttributionCapture.
- **Landing page de oferta:** todo botão leva ao WhatsApp via `WhatsAppCta` (acrescenta o código `SE-<origem>-<anúncio>` e dispara a conversão). O título do hero não usa `data-enter` (é o LCP).
- **Cor no site:** os fundos suaves usam os tokens `--tint-*` (sage, butter, sky, lilac, peach). Seção só com texto em fundo branco, não. Mas sem exagero: o cliente recusou etapas com muitas telas e blocos enormes, e setas flutuando sobre título.
- **Cursor de vidro (`GlassCursor`):** só no `(site)`, com mouse de verdade e sem "reduzir movimento". Em campo de texto volta o cursor do sistema. Cresce sobre h1/h2 a partir de 40px. Clicável novo fora de `a`/`button`/`label`/`summary`? Inclua em `ACTION`.
- Navegação interna sempre com `next/link` (o `Button` com `href` já faz isso; `external` abre em nova aba).
- Animação:
  - **acima da dobra**: `data-enter` (CSS puro, ordem via `style={{ "--enter": n }}`);
  - **abaixo da dobra**: `data-reveal` (+ `data-reveal-delay="120"`), observado pelo `RevealObserver`.
  - Tudo respeita `prefers-reduced-motion`.
- `SectionHeader` com `as="h1"` usa `data-enter`; com h2, usa `data-reveal`.
- **Vidro:** no site, só na navegação e sobre foto ou cor (sobre branco ele some). Use os mixins `glass($level, $sheen, $radius, $liquid)` e `glass-lift` (em `_mixins.scss`). Nunca recrie blur/borda à mão. O vidro marca hierarquia: navegação e menus `strong`, painéis `base`, detalhes `subtle`. Texto corrido e footer continuam sólidos. Superfície clicável = `$sheen: true` + `glass-lift` + atributo `data-sheen`. Detalhes na seção 0 do docs/design-system.md.

## Conteúdo

- **Projetos**: edite `src/content/projects.ts`. Cada projeto precisa de `public/projects/<slug>/desktop.webp` e `mobile.webp`, `surface` (cores da marca) e `layout` (`cover` = bloco grande, `tile` = cartão, `row` = linha na home). `url` é opcional: sem ela o botão "Visitar" some. `hideInOffer` tira o projeto do carrossel da oferta; `demoData` avisa que as telas têm dados fictícios. As imagens atuais são **capturas provisórias** dos sites em produção (Chrome headless). Substitua quando o cliente enviar as definitivas.
- Textos institucionais, serviços, diferenciais, processo, sobre e FAQ: `src/content/home.ts`. Contatos e números: `src/content/site.ts`.
- Não invente números, depoimentos ou resultados: só use o que estiver nos arquivos de conteúdo ou em `docs/pendencias.md`.

## Armadilhas conhecidas

- **Especificidade em CSS Modules:** uma classe de quem usa `Button`/`MediaFrame` tem o mesmo peso que a do componente, e a ordem de carregamento decide. Para sobrescrever `display`/`position`, aumente a especificidade (ex.: `.actions .cta`). Por isso o `MediaFrame` não define `position`.
- **404 fora do grupo `(site)` perde estilos:** o Next remove do `not-found` da raiz o CSS que o layout do site também usa. Por isso o 404 fica em `(site)/not-found.tsx` + `[...rest]`.
- O `RevealObserver` marca com o **atributo** `data-revealed` (não com classe), porque o React reescreve o `className` em re-renders. Se o JS não iniciar em 4 s, a classe `reveal-fallback` mostra tudo.
- `/api/contact` mantém o contrato da API externa `{ name, email, phone, assunto }`. Sem `API_URL`, a rota responde 503 e o formulário oferece o WhatsApp. O campo `website` é honeypot.
- **Vidro "não aparece" no Windows:** com "Efeitos de transparência" desligado (Configurações > Personalização > Cores), o navegador envia `prefers-reduced-transparency: reduce` e o vidro fica quase opaco, de propósito. Para testar o efeito completo, ligue essa opção.
- `@include glass(...)` vai **depois** das declarações do bloco (senão o Sass avisa e a sua `box-shadow` é sobrescrita).
- `npm run build` com o dev server ligado corrompe o `.next` do dev (erro "Cannot find module './447.js'"). Pare o dev, apague `.next` e reinicie.
