# DESIGN.md — Chofer em Londres (Private Chauffeur Edition)

> Documentação completa do Brand Book & Design System (cores, tokens CSS/JSON, tipografia, overlay azulado executivo, componentes, layouts 9:16 / 4:5 / 16:9 e Do's & Don'ts):
> - Especificação completa em Markdown: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)
> - Brand Book visual interativo (com impressão em PDF): [docs/design-system-brand-book.html](docs/design-system-brand-book.html)

## Brand Direction & Design Read

> Reading this as: Bespoke London private chauffeur and curated tours concierge for discerning Brazilian and Portuguese travelers, in a Mayfair quiet-luxury British navy-and-porcelain editorial style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

- **ENERGY 2 (Composed Prestige):** Quiet luxury hospitality inspired by Mayfair concierges and private aviation. Confidence through restraint, generous negative space, crisp hairlines, and unhurried editorial rhythm.
- **RHYTHM 3 (Varied):** Cinematic full-bleed video hero, structured private catalog, asymmetric 7/5 curated London experiences, 5/7 editorial chauffeur ethos, and midnight-navy concierge band.
- **MOTION 1 (Calm):** Unhurried transitions (250-500ms ease-out), zero bounce loops, full `prefers-reduced-motion` support, and continuous ambient hero video with discreet pause/audio controls.

## Preserved Color Palette (R-01, R-25, R-29)

Preserves the brand's British Royal Navy family with heightened editorial refinement:

- **Core Midnight Navy:** `#0B1528` (`11 21 40`) — dark editorial surfaces, hero scrim, footer, high-prestige concierge accents.
- **Deep Royal:** `#172554` (`23 37 84`) — secondary dark surfaces.
- **Core Royal Navy Blue:** `#1E40AF` (`30 64 175`) — brand signature primary actions and active states.
- **Core Porcelain & Crisp White:** `#FFFFFF` / `#F8F9FB` — serene light surfaces with thin `1px` slate hairlines (`#E2E8F0`).
- **Champagne Brass Family:** `#8E6F3E` (text/kickers on light, `4.67:1` AA), `#B08D57` (hairlines & dark-surface accents), `#D4B483` (dark-surface kickers), `#E5C99B` (italic display highlight & dark-surface fares), `#E2D4BC` (metadata & contact on dark).
- **Iconography (R-04):** Unified thin-stroke outline language (`strokeWidth={1.5}`), including custom outline `WhatsAppIcon` across every WhatsApp touchpoint.

## Signature Executive Overlay & Glass Card

- **Midnight Navy Scrim (9:16 social/video):** `linear-gradient(180deg, rgba(11,21,40,0.72) 0%, rgba(11,21,40,0.22) 26%, rgba(11,21,40,0.34) 52%, rgba(11,21,40,0.88) 78%, rgba(11,21,40,0.92) 100%)`
- **Midnight Navy Scrim (16:9 web hero):** `linear-gradient(90deg, rgba(11,21,40,0.86) 0%, rgba(11,21,40,0.56) 46%, rgba(11,21,40,0.22) 78%, rgba(11,21,40,0.38) 100%)`
- **Executive Glass Card (over media):** `background: rgba(11,21,40,0.80); border: 1px solid rgba(176,141,87,0.50); border-radius: 16px; box-shadow: 0 20px 50px rgba(5,10,22,0.45);`

## Typography (R-06)

- **Display / Headings:** `Cormorant Garamond` (weights 400, 500 + italic) — architectural British editorial serif that immediately distinguishes a private chauffeur concierge from generic travel templates.
- **Body & UI:** `DM Sans` (weights 400, 500, 600) — high-legibility humanist sans with `tabular-nums` on GBP fares (`£`), durations, indices, and phone numbers.
