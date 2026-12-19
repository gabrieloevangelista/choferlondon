# Brand Book & Design System: Chofer em Londres

> Guia oficial de identidade visual, tokens de interface, direção fotográfica, overlay azulado executivo, layouts digitais e regras de uso da marca **Chofer em Londres** (Private Chauffeur Edition).
>
> Versão interativa e imprimível (PDF): [docs/design-system-brand-book.html](file:///c:/Users/Dell/PROJETOS/choferlondon/docs/design-system-brand-book.html)
> Resumo técnico do repositório: [DESIGN.md](file:///c:/Users/Dell/PROJETOS/choferlondon/DESIGN.md)

---

## 1. Identidade & Posicionamento de Marca

### Essência
**Mayfair Quiet-Luxury Executivo.** A marca combina hospitalidade brasileira próxima e confiável com pontualidade e sobriedade britânicas. Cada ponto de contato (site, sistema administrativo, proposta comercial, post estático ou vídeo vertical) transmite calma, discrição e preço claro antes do embarque.

### Dial Criativo
- **ENERGY 2 (Composed Prestige):** Prestígio calmo inspirado em concierges de Mayfair e aviação executiva. Confiança construída com espaço negativo generoso, linhas finas de `1px` e ausência de ruído promocional.
- **RHYTHM 3 (Varied):** Alternância equilibrada entre superfícies escuras cinematográficas (Midnight Navy com overlay sobre foto/vídeo) e superfícies claras serenas (Porcelain White com bordas Slate).
- **MOTION 1 (Calm):** Transições serenas (`250ms` a `500ms`, `ease-out`), zero quiques ou loops frenéticos, respeito total a `prefers-reduced-motion`.

### Atributos da Marca
1. **Executiva e discreta:** nunca grita com banners neon, descontos agressivos ou excesso de emojis.
2. **Brasileira em Londres:** fala português claro, próximo e direto, sem perder o padrão britânico.
3. **Transparente nos números:** tarifas fechadas por veículo (não por pessoa), horários e capacidades sempre visíveis com algarismos tabulares.
4. **Sob medida:** ritmo adaptado ao viajante, à família ou ao grupo.

### Público-Alvo
Viajantes do Brasil e de Portugal indo a Londres ou arredores (famílias, executivos, casais e pequenos grupos de até 8 passageiros) que valorizam chegada tranquila no aeroporto, motorista que fala português e roteiros privativos sem grupos fechados.

### Dados Oficiais da Marca (Imutáveis em Todo Material)
- **Nome:** Chofer em Londres (`Private Chauffeur`)
- **Fundação:** Fundada por Bruno Reis (mais de 20 anos de atuação em Londres)
- **WhatsApp / Telefone:** `+44 7753 144044`
- **E-mail:** `contato@choferemlondres.com`
- **Site:** `choferemlondres.com`
- **Idiomas:** Português, Inglês e Espanhol (`PT · EN · ES`)
- **Capacidade por veículo:** Até 8 passageiros e até 9 malas (5 malas grandes e 4 de mão)
- **Operação de transfers:** Agendada 24 horas por dia, 7 dias por semana, com acompanhamento de voo em tempo real
- **Aeroportos atendidos (tarifas fixas por veículo):**
  - Heathrow (LHR): `£180`
  - Gatwick (LGW): `£160`
  - Stansted (STN): `£180`
  - Luton (LTN): `£150`
  - London City (LCY): `£150`
- **Tour principal de referência:** City Tour em Londres (8h privativas, a partir de `£690` por veículo)
- **Política de cancelamento:** Gratuito até 24 horas antes do tour (50% de taxa com menos de 24h)

---

## 2. Logotipo & Aplicações

**Arquivo oficial:** [public/LogoMain.png](file:///c:/Users/Dell/PROJETOS/choferlondon/public/LogoMain.png)

### Anatomia
Selo circular inspirado no roundel londrino clássico: anel externo vermelho com "CHOFER EM" no topo e "VENHA VIVER ESSA EXPERIÊNCIA" na base, faixa horizontal azul real com "LONDRES" em serifada branca, indicação interna "DESDE 2010" e cinco estrelas azuis centrais.

> **Nota de governança de marca:** A arte atual do selo (`LogoMain.png`) traz a inscrição `"DESDE 2010"`, enquanto os textos do site citam `"Desde 2005"` e `"Mais de 20 anos"`. Ao reeditar a arte-mestra do logotipo ou criar novas variações de assinatura, alinhe o ano oficial entre o selo e a comunicação institucional.

### Área de Respiro & Tamanhos Mínimos
- **Área de respiro (clear space):** mínimo de `0.25×` o diâmetro do selo em todos os quatro lados. Nenhum texto, borda, ícone ou botão pode invadir essa margem.
- **Tamanho mínimo (digital / avatar / favicon):** `48 × 48 px`
- **Tamanho padrão (header web):** `112 px` a `136 px` de largura visual ou versão tipográfica horizontal (`CHOFER EM LONDRES` em `DM Sans` uppercase com tracking `0.22em`)
- **Tamanho padrão (end card 1080×1920 ou 1080×1350):** `190 px` a `220 px`

### Fundos Aprovados
1. **Midnight Navy (`#0B1528`) ou fotografia com overlay azulado executivo:** aplicar com sombra suave `filter: drop-shadow(0 12px 28px rgba(11, 21, 40, 0.65))`.
2. **Branco (`#FFFFFF`) ou Soft Porcelain (`#F8F9FB`):** aplicação limpa direta sem sombra extra.
3. **Header ou rodapé minimalista:** quando o espaço vertical for reduzido, priorizar o wordmark tipográfico `CHOFER EM LONDRES` com hairline Champagne Brass (`#B08D57`).

### Usos Proibidos do Logotipo
- Distorcer proporção horizontal ou vertical.
- Recortar a faixa azul para fora do anel vermelho.
- Alterar o vermelho ou o azul do selo para preto, dourado, gradiente ou monocromático sem arquivo oficial aprovado.
- Aplicar diretamente sobre fotografia clara ou poluída sem o scrim Midnight Navy por trás.
- Girar, inclinar ou aplicar contorno (stroke) externo branco ou preto.

---

## 3. Sistema de Cores & Tokens

### Regra de Proporção (60 / 30 / 10)
- **60% Base:** `#FFFFFF` / `#F8F9FB` (sistemas e páginas claras) ou `#0B1528` (peças executivas escuras, vídeos, banners, rodapé).
- **30% Estrutura & Fotografia:** Fotos tratadas sob o overlay azulado Midnight Navy, superfícies Slate (`#F1F5F9`, `#E2E8F0`) e cartões Glass translúcidos.
- **10% Destaque Cirúrgico:** Royal Navy (`#1E40AF`) para ações interativas e Champagne Brass (`#B08D57` / `#E5C99B` / `#8E6F3E`) para linhas finas, kickers, numerais de índice e itálicos de ênfase.

### Tabela Oficial de Cores e Contraste WCAG

| Token | Nome | HEX | RGB | Uso Principal | Contraste Verificado |
|---|---|---|---|---|---|
| `--color-midnight` | Midnight Navy | `#0B1528` | `11 21 40` | Superfície escura, base do overlay azulado, botões primários, rodapé | `18.23:1` vs `#FFFFFF` (AAA) |
| `--color-deep-royal` | Deep Royal | `#172554` | `23 37 84` | Superfícies secundárias escuras, degradês institucionais | `14.69:1` vs `#FFFFFF` (AAA) |
| `--color-royal` | Royal Navy Blue | `#1E40AF` | `30 64 175` | Botão secundário, links ativos, hover primário, anel de foco | `8.72:1` vs `#FFFFFF` (AAA) |
| `--color-brass-text` | Champagne Brass Ink | `#8E6F3E` | `142 111 62` | Texto de kickers e labels sobre fundo claro (`#FFFFFF` / `#F8F9FB`) | `4.67:1` vs `#FFFFFF` (AA) |
| `--color-brass` | Champagne Brass | `#B08D57` | `176 141 87` | Hairlines (`1px`–`1.5px`), bordas de cards escuros, divisores, acentos | `5.90:1` vs `#0B1528` (AA) / `3.09:1` vs `#FFFFFF` (uso decorativo) |
| `--color-brass-kicker` | Champagne Kicker | `#D4B483` | `212 180 131` | Kickers uppercase sobre fundo escuro ou foto com scrim | `9.25:1` vs `#0B1528` (AAA) |
| `--color-gold-italic` | Champagne Gold | `#E5C99B` | `229 201 155` | Frase em itálico no título escuro, preços `£` no Glass Card, métricas | `11.42:1` vs `#0B1528` (AAA) |
| `--color-sand` | Champagne Sand | `#E2D4BC` | `226 212 188` | Topbar `CHOFER EM LONDRES`, índices `01 / 05`, telefone e domínio no escuro | `12.48:1` vs `#0B1528` (AAA) |
| `--color-porcelain` | Porcelain White | `#FFFFFF` | `255 255 255` | Fundo principal claro, títulos em fundo escuro, pill de CTA WhatsApp | Base |
| `--color-soft-porcelain` | Soft Porcelain | `#F8F9FB` | `248 249 251` | Fundos alternados de seção, áreas de leitura | Base |
| `--color-hairline` | Slate Hairline | `#E2E8F0` | `226 232 240` | Divisórias `1px` e bordas de cards claros | Estrutural |
| `--color-body` | Slate Body | `#334155` | `51 65 85` | Texto corrido principal em fundo claro | `10.35:1` vs `#FFFFFF` (AAA) |
| `--color-muted` | Slate Muted | `#475569` | `71 85 105` | Legendas, textos de apoio e rótulos em fundo claro | `7.58:1` vs `#FFFFFF` (AAA) |
| `--color-success` | Emerald Success | `#059669` | `5 150 105` | Ícones e status positivos (para texto pequeno em branco, usar tom mais escuro) | `3.77:1` vs `#FFFFFF` (ícones/gráficos) |
| `--color-warning` | Amber Warning | `#B45309` | `180 83 9` | Alertas moderados e avisos de agenda | `5.02:1` vs `#FFFFFF` (AA) |
| `--color-error` | Crimson Error | `#DC2626` | `220 38 38` | Validações e erros de formulário | `4.83:1` vs `#FFFFFF` (AA) |

### Tokens CSS Prontos (`:root`)
```css
:root {
  /* Marca */
  --cl-midnight: #0B1528;
  --cl-midnight-rgb: 11 21 40;
  --cl-deep-royal: #172554;
  --cl-royal: #1E40AF;
  --cl-royal-rgb: 30 64 175;

  /* Champagne Brass */
  --cl-brass: #B08D57;
  --cl-brass-ink: #8E6F3E;     /* usar para texto em fundo claro (AA 4.67:1) */
  --cl-brass-kicker: #D4B483;  /* usar para kicker em fundo escuro (AAA) */
  --cl-gold-italic: #E5C99B;   /* usar para ênfase itálica e preços no escuro */
  --cl-sand: #E2D4BC;          /* usar para topbar e contatos no escuro */

  /* Neutros */
  --cl-white: #FFFFFF;
  --cl-porcelain: #F8F9FB;
  --cl-hairline: #E2E8F0;
  --cl-body: #334155;
  --cl-muted: #475569;

  /* Glass & Overlay Executivo */
  --cl-glass-bg: rgba(11, 21, 40, 0.80);
  --cl-glass-border: rgba(176, 141, 87, 0.50);
  --cl-glass-divider: rgba(226, 232, 240, 0.14);
  --cl-shadow-glass: 0 20px 50px rgba(5, 10, 22, 0.45);
  --cl-shadow-cta: 0 14px 36px rgba(11, 21, 40, 0.45);

  /* Raios */
  --cl-radius-sm: 4px;
  --cl-radius-md: 6px;
  --cl-radius-lg: 8px;
  --cl-radius-xl: 12px;
  --cl-radius-glass: 16px;
  --cl-radius-pill: 9999px;

  /* Fontes */
  --cl-font-display: 'Cormorant Garamond', Georgia, Cambria, 'Times New Roman', serif;
  --cl-font-sans: 'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}
```

### Tokens JSON (Figma Tokens Studio / Canva / Design Tools)
```json
{
  "brand": {
    "midnightNavy": "#0B1528",
    "deepRoyal": "#172554",
    "royalNavy": "#1E40AF",
    "champagneBrass": "#B08D57",
    "champagneBrassInk": "#8E6F3E",
    "champagneKicker": "#D4B483",
    "champagneGold": "#E5C99B",
    "champagneSand": "#E2D4BC"
  },
  "neutral": {
    "white": "#FFFFFF",
    "porcelain": "#F8F9FB",
    "hairline": "#E2E8F0",
    "body": "#334155",
    "muted": "#475569"
  },
  "font": {
    "display": "Cormorant Garamond",
    "sans": "DM Sans"
  },
  "radius": {
    "button": "6px",
    "card": "12px",
    "glassCard": "16px",
    "pill": "9999px"
  }
}
```

---

## 4. Sistema Tipográfico

### Par Oficial de Fontes
- **Display / Títulos:** `Cormorant Garamond` (pesos `400`, `500`, estilos `normal` e `italic`). Serifada editorial britânica que separa a Chofer em Londres de agências de turismo comuns. A expressão emocional ou diferencial da frase recebe `<em>` em itálico Champagne Gold (`#E5C99B` no escuro, `#8E6F3E` no claro).
- **UI / Corpo / Dados:** `DM Sans` (pesos `400`, `500`, `600`). Sans humanista de alta legibilidade. **Obrigatório** ativar `font-variant-numeric: tabular-nums` em preços (`£180`, `£690`), horários, contadores (`01 / 05`), métricas (`20+ anos`) e telefone (`+44 7753 144044`).

### Escala para Website & Sistemas

| Papel | Fonte | Tamanho | Peso | Line Height | Tracking |
|---|---|---|---|---|---|
| Display Hero | `Cormorant Garamond` | `48px` a `64px` | `500` | `1.05` | `-0.015em` |
| H1 Página | `Cormorant Garamond` | `36px` a `48px` | `500` | `1.08` | `-0.01em` |
| H2 Seção | `Cormorant Garamond` | `30px` a `36px` | `500` | `1.12` | `-0.01em` |
| H3 Card Editorial | `Cormorant Garamond` | `24px` | `500` | `1.20` | `0` |
| H4 / Subtítulo UI | `DM Sans` | `18px` | `500` | `1.30` | `-0.01em` |
| Body Padrão | `DM Sans` | `16px` | `400` | `1.60` | `0` |
| Body Compacto / UI | `DM Sans` | `14px` | `400`–`500` | `1.50` | `0` |
| Kicker Editorial | `DM Sans` | `11px` | `500` | `1.20` | `+0.18em` (uppercase) |

### Escala para Posts Estáticos & Vídeos (base `1080px` de largura)

| Papel | Fonte | Tamanho | Peso | Line Height | Tracking |
|---|---|---|---|---|---|
| Headline Principal | `Cormorant Garamond` | `74px` a `88px` | `500` | `1.03` | `-0.01em` |
| Headline End Card | `Cormorant Garamond` | `64px` | `500` | `1.06` | `-0.01em` |
| Subtítulo / Apoio | `DM Sans` | `30px` a `32px` | `400` | `1.42` | `0` |
| Botão Pill WhatsApp | `DM Sans` | `28px` | `600` | `1.00` | `0` |
| Preço / Valor Glass Card | `DM Sans` | `28px` | `600` | `1.20` | `tabular-nums` |
| Rótulo / Linha Glass Card | `DM Sans` | `25px` | `500` | `1.30` | `0` |
| Métrica de Prova (`20+ anos`) | `Cormorant Garamond` | `40px` | `500` | `1.05` | `tabular-nums` |
| Kicker com Linha Brass | `DM Sans` | `20px` a `22px` | `500` | `1.20` | `+0.20em` (uppercase) |
| Topbar Marca / Índice `01 / 05` | `DM Sans` | `20px` | `500` | `1.00` | `+0.22em` / `+0.14em` |
| Telefone / Domínio End Card | `DM Sans` | `26px` | `500` | `1.20` | `+0.06em` (`tabular-nums`) |

---

## 5. O Overlay Azulado Executivo & Direção Fotográfica

O **Midnight Navy Scrim** é a assinatura visual que unifica vídeos, posts estáticos e o hero do site em um tom azulado profundo, executivo e legível sem escurecer a foto de maneira chapada preta.

### Receitas Oficiais de Gradiente (CSS)

#### A. Vertical 9:16 (`1080×1920` Reels, Stories, TikTok, Shorts)
```css
background: linear-gradient(
  180deg,
  rgba(11, 21, 40, 0.72) 0%,
  rgba(11, 21, 40, 0.22) 26%,
  rgba(11, 21, 40, 0.34) 52%,
  rgba(11, 21, 40, 0.88) 78%,
  rgba(11, 21, 40, 0.92) 100%
);
```
> Mantém o terço médio-superior aberto para mostrar o carro, o chauffeur ou o ponto turístico, enquanto ancora o texto no topo (`topbar`) e na zona segura inferior-central com contraste acima de `11:1`.

#### B. Feed Retrato 4:5 (`1080×1350`) e Quadrado 1:1 (`1080×1080`)
```css
background: linear-gradient(
  180deg,
  rgba(11, 21, 40, 0.62) 0%,
  rgba(11, 21, 40, 0.16) 32%,
  rgba(11, 21, 40, 0.32) 56%,
  rgba(11, 21, 40, 0.90) 86%,
  rgba(11, 21, 40, 0.94) 100%
);
```

#### C. Hero Web / Banner Horizontal 16:9 (`1920×1080`)
```css
background: linear-gradient(
  90deg,
  rgba(11, 21, 40, 0.86) 0%,
  rgba(11, 21, 40, 0.56) 46%,
  rgba(11, 21, 40, 0.22) 78%,
  rgba(11, 21, 40, 0.38) 100%
);
```

#### D. Regra para Overlay em Vídeo/Motion
Sempre aplique o scrim como uma camada **estática** full-bleed sobre o vídeo/foto. Nunca anime o scrim deslizando junto com o texto, pois isso gera uma fresta sem contraste na borda superior durante os primeiros quadros.

### Receita do Cartão Executivo Glassmorphism
Usado sobre fotos/vídeos para tabelas de tarifas (`Heathrow £180`), listas de fatos (`20+ anos`) e resumos de serviço:
```css
.cl-glass-card {
  background: rgba(11, 21, 40, 0.80);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(176, 141, 87, 0.50);
  border-radius: 16px;
  padding: 28px 32px;
  box-shadow: 0 20px 50px rgba(5, 10, 22, 0.45);
}
```
- **Divisórias internas:** `1px solid rgba(226, 232, 240, 0.14)`
- **Nota de rodapé do card:** `DM Sans` `23px` (ou `13px` na web), cor `rgba(226, 212, 188, 0.90)`

### Color Grading (Foto e Vídeo)
- **FFmpeg padrão editorial:** `eq=contrast=1.06:saturation=0.92:brightness=-0.03`
- **Para fotos com Ken Burns suave:** `eq=contrast=1.05:saturation=0.95:brightness=-0.02`
- **Direção no Lightroom / Photoshop:** reduzir saturação em `-8%` a `-12%`, levar sombras levemente para azul-marinho frio, preservar o dourado suave em lâmpadas de Mayfair, pôr do sol e pedras de Cotswolds.

### Direção Fotográfica
- **Temas aprovados:** Mercedes-Benz V-Class preta limpa, hora azul em Londres, pórticos georgianos de estuque branco (Mayfair/Belgravia), interior em couro preto com marcos londrinos (Big Ben, Tâmisa) pela janela, motorista em terno Midnight Navy com camisa branca e gravata escura, vilarejos de pedra cor de mel em Cotswolds, Tower Bridge e St. Paul's ao entardecer.
- **Evitar:** Fotos de aperto de mão corporativo, filtros neon/magenta, placas de carro com texto aleatório, sorrisos forçados de banco de imagens, excesso de HDR.

---

## 6. Biblioteca de Componentes UI (Web, Sistemas & Peças)

### Botões (altura mínima `44px`, raio `6px`)
1. **Primary Midnight:** Fundo `#0B1528`, texto `#FFFFFF`, hover `#1E40AF`, active `#1E3A8A`. Usado na ação principal em fundos claros.
2. **Secondary Royal:** Fundo `#1E40AF`, texto `#FFFFFF`, hover `#1E3A8A`. Usado para ações de confirmação/pagamento.
3. **Light:** Fundo `#FFFFFF`, borda `1px solid #E2E8F0`, texto `#0F172A`, hover `#F8F9FB`.
4. **Outline:** Fundo transparente, borda `1px solid #CBD5E1`, texto `#0F172A`, hover borda e texto `#1E40AF`.
5. **CTA Principal (sobre escuro):** Fundo `#FFFFFF`, texto `#0B1528`, borda `1px solid rgba(176,141,87,0.35)`, raio `6px` (`rounded-md`), sombra `0 14px 36px rgba(11,21,40,0.45)`. Texto principal padrão: `"Reservar agora"`.
- **Acessibilidade obrigatória:** `focus-visible` com `outline: 2px solid #1E40AF; outline-offset: 2px;`. Cursor `pointer` em elementos clicáveis e `not-allowed` em desabilitados.

### Inputs & Selects
- Altura mínima `44px`, fundo `#FFFFFF`, borda `1px solid #CBD5E1`, raio `6px`, padding `10px 14px`, placeholder `#94A3B8`, foco borda `#1E40AF` + anel `rgba(30,64,175,0.15)`.

### Editorial Kicker & Topbar
- **Kicker (claro):** `DM Sans 11px`, uppercase, tracking `0.18em`, cor `#8E6F3E`.
- **Kicker (escuro/mídia):** Linha brass horizontal (`36px × 1.5px` em `#B08D57`) + texto `DM Sans 20–22px`, uppercase, tracking `0.20em`, cor `#D4B483`.
- **Topbar editorial (carrosséis e vídeos):** `CHOFER EM LONDRES` à esquerda (`#E2D4BC`), linha `1px` (`rgba(176,141,87,0.55)`) preenchendo o meio, índice `01 / 05` à direita em `tabular-nums`.

### Cards
- **Card Editorial Claro (catálogo web/admin):** Fundo `#FFFFFF`, borda `1px solid rgba(226,232,240,0.90)`, raio `8px` a `12px`, foto em `aspect-[4/3]` ou `aspect-[16/10]`, preço em `DM Sans` `tabular-nums`.
- **Glass Card Escuro (tarifas e provas sobre foto/vídeo):** Especificação da Seção 5.

### Iconografia
- Linguagem única **outline fina** (`Lucide Icons`, `strokeWidth={1.5}` na web e `1.75` em botões grandes de vídeo/social).
- Ícone de WhatsApp sempre em outline minimalista (evitar o selo verde preenchido berrante dentro de layouts de luxo).

### Sombras (sempre tintadas em Midnight Navy)
- `sm`: `0 1px 2px 0 rgba(11, 21, 40, 0.05)`
- `md`: `0 8px 24px -6px rgba(11, 21, 40, 0.09)`
- `lg`: `0 16px 36px -8px rgba(11, 21, 40, 0.14)`
- `xl`: `0 24px 48px -12px rgba(11, 21, 40, 0.20)`

---

## 7. Grid, Espaçamento & Disposições por Formato

### A. Website & Sistemas Internos
- **Container:** `max-width: 1280px` (`max-w-7xl`), padding lateral `20px` (mobile), `24px` (tablet), `40px` (desktop).
- **Grid de seções:** 12 colunas (`gap: 32px` a `48px`). Composições assinadas: Hero full-bleed sob scrim azulado, Catálogo em 3 colunas, Experiências em `7/5`, História/Sobre em `5/7`, Faixa Concierge full-bleed em Midnight Navy `#0B1528`.
- **Ritmo vertical:** `py-12` (`48px`) a `py-20` (`80px`). Escala de espaçamento em múltiplos de `4px`/`8px`.

### B. Posts Estáticos Feed 4:5 (`1080×1350`) e Quadrado 1:1 (`1080×1080`)
- **Margens seguras:** `72px` em todos os lados (`left`, `right`, `top`, `bottom`).
- **4 arquétipos prontos:**
  1. **Capa Editorial:** Foto full-bleed + Scrim 4:5 + Topbar (`CHOFER EM LONDRES — 01 / 05`) + Kicker com linha brass + Headline `Cormorant Garamond 76px` com itálico `#E5C99B` no terço inferior.
  2. **Post de Tarifas / Lista:** Foto discreta + Scrim 4:5 + Headline curta (`64px`) + Glass Card com grade 2 colunas (ex.: `Heathrow £180`, `Gatwick £160`) + nota "Valor por veículo, não por passageiro".
  3. **Slide de Carrossel (Roteiro / Dica):** Mesma Topbar com índice progressivo (`02 / 05`, `03 / 05`), foto temática do destino e bloco editorial único com no máximo 1 título + 1 frase de apoio.
  4. **Slide Final de Conversão:** Logo `LogoMain.png` centralizado (`200px`), divisor brass (`64px × 1.5px`), headline `56–64px`, pill branco com `"Reservar agora"`, telefone `+44 7753 144044 · choferemlondres.com`.

### C. Reels, Stories, TikTok & Vídeos 9:16 (`1080×1920`)
- **Zonas seguras obrigatórias:**
  - Topo livre: `0px` a `250px` (14% para barra de perfil/nome da conta)
  - Base livre: `1248px` a `1920px` (35% para legenda, música e botão de anúncio)
  - Lateral esquerda: mínimo `84px`
  - Lateral direita: mínimo `145px` (para ícones de curtir, comentar, compartilhar)
  - Área ativa de texto/cards: `top: 256px` (topbar) até `bottom: 684px` (`y: 1236px`).
- **Estrutura de narrativa recomendada (5 cenas, ~19,5s):**
  - Cena 1 (`0.0–3.5s`): Gancho (dor ou promessa clara)
  - Cena 2 (`3.5–7.5s`): Serviço ou diferencial `01`
  - Cena 3 (`7.5–11.5s`): Benefício de conforto / destino `02`
  - Cena 4 (`11.5–15.5s`): Prova ou tarifa fixa em Glass Card `03`
  - Cena 5 (`15.5–19.5s`): End Card com `LogoMain.png` + CTA WhatsApp + contato
- **Motion & Áudio:** Crossfade `0.40s`, entrada de texto com fade `0.40s` + slide-up suave `22px` (`ease-out` quadrático), Ken Burns `1.00` para `1.07`, taxa `30 fps`, H.264 `yuv420p`, áudio normalizado em `-14 LUFS`, pico `-1.5 dBTP`.

### D. Banners, Apresentações & Propostas (16:9 `1920×1080` e PDF A4)
- Composição assimétrica com texto à esquerda (ocupando `45%`–`50%` da largura sobre scrim horizontal) e sujeito fotográfico (veículo, motorista ou marco londrino) à direita.
- Em documentos A4 impressos/PDF: capa escura Midnight Navy com logo + hairline brass; miolo claro Porcelain `#FFFFFF` com títulos `Cormorant Garamond`, texto `DM Sans` `#334155`, tabelas de tarifas com linhas `#E2E8F0` e valores em `tabular-nums`.

---

## 8. Tom de Voz & Regras de Copywriting

### Como a marca fala
- Direta, educada, segura e concreta. Escreve como um concierge experiente, não como um vendedor gritando nem como um folheto genérico.
- Prioriza fatos verificáveis: aeroportos nominais, libras (`£`), número de passageiros (`até 8`), malas (`até 9`), cancelamento (`até 24h antes`).

### Vocabulário
- **Preferir:** privativo, exclusivo para seu grupo, tarifa fixa por veículo, acompanhamento de voo em tempo real, motorista brasileiro, recepção no desembarque, no seu ritmo, sob medida, concierge.
- **Evitar:** incrível, imperdível, luxuoso demais, inesquecível, sem igual, revolucionário, elevar sua experiência, jornada transformadora, clique agora mesmo, só hoje, imperdível.

### Regras Mecânicas de Texto
- Zero travessões (`—`) em textos corridos ou legendas; usar ponto, vírgula ou dois-pontos.
- Zero excesso de caixa alta em frases inteiras (caixa alta reservada a kickers curtos e topbar com tracking largo).
- Zero emojis decorativos em títulos editoriais e headings de página.
- Sempre deixar explícito quando um preço é **por veículo (até 8 passageiros)**, evitando dúvida de preço por pessoa.
- CTAs sempre diretos e objetivos: `"Reservar agora"` (padrão principal), `"Consultar datas no WhatsApp"` ou `"Falar com o Concierge"`.

---

## 9. O Que Fazer vs O Que Não Fazer (Do's & Don'ts)

### Logotipo
| Fazer | Não Fazer |
|---|---|
| Manter respiro mínimo de `0.25×` o diâmetro ao redor do selo | Encostar textos, botões ou bordas no anel vermelho |
| Usar sobre fundo branco, Porcelain ou foto com scrim Midnight Navy | Jogar o selo direto em foto clara ou cheia de contraste |
| Aplicar `drop-shadow` sutil azulado em fundos escuros | Alterar as cores originais do selo ou esticar a imagem |

### Cores & Overlay Azulado
| Fazer | Não Fazer |
|---|---|
| Usar o gradiente Midnight Navy (`rgba(11,21,40,x)`) sobre fotos/vídeos | Usar preto puro chapado (`#000000`) sem tom azulado |
| Usar `#8E6F3E` para texto Champagne em fundo claro (`4.67:1` AA) | Usar `#B08D57` para texto pequeno em fundo branco (`3.09:1`) |
| Reservar Champagne Brass para hairlines, kickers e itálicos | Pintar fundos inteiros ou botões grandes de dourado metálico |
| Respeitar a proporção 60/30/10 com muito respiro | Misturar roxo, neon, verde-WhatsApp berrante ou gradientes arco-íris |

### Tipografia
| Fazer | Não Fazer |
|---|---|
| Combinar `Cormorant Garamond` (títulos) com `DM Sans` (corpo/dados) | Usar uma terceira fonte decorativa ou fontes condensadas pesadas |
| Destacar apenas 1 expressão-chave em *itálico* `#E5C99B` no título | Colocar parágrafos inteiros em itálico ou negrito |
| Ativar `tabular-nums` em tarifas `£`, telefones e índices `01 / 05` | Deixar números desalinhados em tabelas de preço |
| Usar caixa alta apenas em kickers curtos com tracking largo | Escrever headlines ou frases de apoio inteiras em CAPS LOCK |

### Posts Estáticos, Carrosséis & Vídeos 9:16
| Fazer | Não Fazer |
|---|---|
| Manter textos e botões dentro da zona segura (`top >= 250px`, `bottom <= 1248px`) | Colocar preços ou CTA no rodapé onde o Instagram/TikTok cobre com legenda |
| Usar 1 ideia central por slide ou cena (título curto + apoio objetivo) | Encher um único post com 5 parágrafos e 6 badges diferentes |
| Manter o scrim estático e animar apenas a camada de texto | Deslizar o scrim junto com o texto, expondo faixa clara na borda |
| Fechar todo anúncio com `LogoMain.png` + botão pill WhatsApp + `+44 7753 144044` | Terminar o vídeo sem contato, sem site ou com telefone de placeholder |

### Interface Web & Sistemas
| Fazer | Não Fazer |
|---|---|
| Manter botões/inputs com altura mínima `44px` e `focus-visible` nítido | Criar controles minúsculos ou remover o contorno de foco |
| Usar ícones outline finos (`strokeWidth={1.5}`) e WhatsApp outline | Misturar ícones preenchidos, 3D, cartoon e outline na mesma tela |
| Aplicar sombras suaves tintadas em `#0B1528` | Usar sombras pretas duras ou bordas neon |
| Respeitar `prefers-reduced-motion` | Colocar elementos piscando ou pulando em loop |

---

## 10. Checklist de Aprovação (Antes de Publicar)

- [ ] **Paleta:** Usa Midnight Navy `#0B1528`, Porcelain `#FFFFFF/#F8F9FB`, Royal Navy `#1E40AF` e Champagne Brass sem cores intrusas?
- [ ] **Overlay:** Fotos e vídeos com texto possuem o scrim azulado Midnight Navy adequado ao formato (9:16, 4:5 ou 16:9)?
- [ ] **Tipografia:** Apenas `Cormorant Garamond` e `DM Sans`, com `tabular-nums` em valores `£`, índices e telefone?
- [ ] **Contraste:** Texto pequeno claro/escuro passa WCAG AA (atenção: `#8E6F3E` no claro, `#D4B483`/`#E5C99B`/`#E2D4BC` no escuro)?
- [ ] **Zona segura:** Em 9:16, todo texto, Glass Card e CTA ficam entre `y: 256px` e `y: 1236px`, `left >= 84px`, `right >= 145px`?
- [ ] **Logotipo:** `LogoMain.png` sem distorção, com respiro de `0.25×` e fundo limpo/scrimmed?
- [ ] **Dados reais:** Telefone `+44 7753 144044`, e-mail `contato@choferemlondres.com`, site `choferemlondres.com`, preços por veículo corretos?
- [ ] **Copy:** Zero travessões, zero buzzwords infladas, zero promessas sem evidência?
