# Gitometry Card Demos

Browse the complete card collection in the [live card gallery](https://gitometry.vercel.app/cards). This catalogue documents every currently supported design and gives you a direct SVG preview for each one.

- **25 static designs**
- **25 animated designs**
- **50 designs total**
- **25 supported palette options**

> All previews and copy-ready examples use the public GitHub account `ajay-bhojani`.

## Use a card in your project

Gitometry serves cards as SVG images. You can embed an SVG in Markdown, HTML, React, or Next.js wherever remote SVG images are supported. See the [integration guide](./docs/INTEGRATION.md) for complete examples.

### Markdown

The examples below use `ajay-bhojani`. Choose `kind` (`static` or `animated`) and the design ID from the catalogue.

```md
![Gitometry profile card](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC)
```

### HTML

```html
<img
  src="https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC"
  alt="Gitometry GitHub profile card for ajay-bhojani"
  loading="lazy"
  decoding="async"
/>
```

### Animated Markdown

```md
![Gitometry animated profile card](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=01&palette=carbon&timezone=Asia%2FKolkata)
```

For React and Next.js, use a standard `<img>` element with the same hosted URL; complete copy-ready components are in [examples/](./examples/) and [INTEGRATION.md](./docs/INTEGRATION.md).

### URL parameters

| Parameter | Required | Description |
|---|---:|---|
| `username` | Yes | Public GitHub username (1–39 characters; letters, digits, and internal hyphens). |
| `kind` | No | `static` or `animated`; defaults to `static`. |
| `design` | No | Design ID from `01` to `25`; defaults to `01`. |
| `palette` | No | One of the palette IDs below; defaults to `paper`. |
| `timezone` | No | Valid IANA timezone (up to 80 characters); defaults to `UTC`. |

Example: `https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=01&palette=carbon&timezone=Asia%2FKolkata`\n\nTimezone values use IANA names such as `UTC` and `Asia/Kolkata`. URL-encode them when constructing URLs dynamically. The timezone is validated and affects date/time interpretation in the activity summary.

### Supported palettes

- **Paper & Ink** — `paper`
- **Carbon** — `carbon`
- **Cobalt** — `cobalt`
- **Sage** — `sage`
- **Terracotta** — `terracotta`
- **Ice** — `ice`
- **Plum** — `plum`
- **Citrus** — `citrus`
- **Lagoon** — `lagoon`
- **Rosewood** — `rosewood`
- **Desert Sand** — `sand`
- **Ultramarine** — `ultramarine`
- **Mint** — `mint`
- **Amber** — `amber`
- **Arctic Night** — `arctic`
- **Orchid** — `orchid`
- **Moss** — `moss`
- **Coral** — `coral`
- **Steel** — `steel`
- **Noir** — `noir`
- **Lavender Mist** — `lavender-mist`
- **Pine** — `pine`
- **Copper** — `copper`
- **Blueprint** — `blueprint`
- **Berry** — `berry`

Palette selection is accepted by the API, but a design may retain its own art-directed colours. Do not assume every palette recolours every element of every card. Invalid usernames, kinds, design IDs, palette IDs, or timezone values are rejected with a non-success response; see [ERRORS.md](./docs/ERRORS.md).

## Static card collection

Static cards are designed for profile READMEs, portfolio pages, documentation, and other places where a non-animated visual is preferred.

| ID | Card | Category | Description | Preview |
|:--:|---|---|---|:--:|
| 01 | **Swiss International** | Editorial | A precise asymmetric typographic grid. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC) |
| 02 | **Editorial Magazine** | Editorial | Your developer story as an oversized magazine cover. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=02&palette=paper&timezone=UTC) |
| 03 | **Brutalist Design** | Experimental | Unapologetic type, raw blocks and industrial geometry. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=03&palette=paper&timezone=UTC) |
| 04 | **Retro Computer** | Retro | A phosphor-green CRT with authentic console commands. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=04&palette=paper&timezone=UTC) |
| 05 | **Minimal Monochrome** | Minimal | A quiet black-and-white study in negative space. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=05&palette=paper&timezone=UTC) |
| 06 | **Cyberpunk Poster** | Futuristic | A neon street poster with angular layered typography. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=06&palette=paper&timezone=UTC) |
| 07 | **Blueprint** | Data Visualization | An engineering schematic with measured contribution traces. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=07&palette=paper&timezone=UTC) |
| 08 | **Polaroid Collection** | Experimental | Three tilted snapshots in a developer scrapbook. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=08&palette=paper&timezone=UTC) |
| 09 | **Trading Terminal** | Data Visualization | A compact historical activity tape; no financial claims. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=09&palette=paper&timezone=UTC) |
| 10 | **Architectural Grid** | Minimal | Measured modules and the discipline of architectural plans. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=10&palette=paper&timezone=UTC) |
| 11 | **Newspaper Front Page** | Editorial | A broadsheet front page for your life in open source. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=11&palette=paper&timezone=UTC) |
| 12 | **Vintage Game Manual** | Gaming | An illustrated instruction booklet for your coding journey. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=12&palette=paper&timezone=UTC) |
| 13 | **Luxury Editorial** | Editorial | A restrained serif monograph with a gold seal. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=13&palette=paper&timezone=UTC) |
| 14 | **Bento Composition** | Minimal | Unequal modular panels, each with a clear purpose. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=14&palette=paper&timezone=UTC) |
| 15 | **Typographic Poster** | Experimental | A giant username is the artwork, not an afterthought. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=15&palette=paper&timezone=UTC) |
| 16 | **Isometric World** | Data Visualization | Repository towers laid out on an isometric city block. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=16&palette=paper&timezone=UTC) |
| 17 | **Data Atlas** | Data Visualization | Contours, coordinates and a cartographic activity route. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=17&palette=paper&timezone=UTC) |
| 18 | **Museum Exhibit** | Editorial | A curated specimen with accession labels and exhibit notes. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=18&palette=paper&timezone=UTC) |
| 19 | **Constructivist Poster** | Experimental | Revolutionary diagonals, red wedges and expressive type. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=19&palette=paper&timezone=UTC) |
| 20 | **Pixel Art Poster** | Retro | A pixel landscape beneath an 8-bit profile masthead. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=20&palette=paper&timezone=UTC) |
| 21 | **Gradient Mesh** | Experimental | Atmospheric fields and softly suspended information. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=21&palette=paper&timezone=UTC) |
| 22 | **Technical Documentation** | Minimal | A rigorous specification sheet with revision notes. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=22&palette=paper&timezone=UTC) |
| 23 | **Minimal Dashboard** | Minimal | Clean information hierarchy without decorative noise. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=23&palette=paper&timezone=UTC) |
| 24 | **Collage Art** | Experimental | Cut-paper shapes, textured layers and oversized labels. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=24&palette=paper&timezone=UTC) |
| 25 | **Futuristic Interface** | Futuristic | A precise instrument face with an angular HUD. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=25&palette=paper&timezone=UTC) |

## Animated card collection

Animated cards use motion to interpret available GitHub profile and contribution information. They are SVGs; animation support depends on the platform displaying them. Some platforms sanitize or disable SVG animation, so test the result where you plan to publish it.

| ID | Card | Category | Description | Preview |
|:--:|---|---|---|:--:|
| 01 | **Commit Snake** | Gaming | A nostalgic handheld LCD. Daily contributions become food. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=01&palette=paper&timezone=UTC) |
| 02 | **Commit Arcade** | Gaming | A miniature arcade cabinet with contribution score and stage lights. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=02&palette=paper&timezone=UTC) |
| 03 | **GitHub Space Invaders** | Gaming | Repository formations and contribution-powered pixel lasers. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=03&palette=paper&timezone=UTC) |
| 04 | **Commit Tetris** | Gaming | Daily activity stacks into a falling-block landscape. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=04&palette=paper&timezone=UTC) |
| 05 | **GitHub Racing** | Gaming | A neon circuit with activity-derived racing telemetry. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=05&palette=paper&timezone=UTC) |
| 06 | **Pixel World Adventure** | Gaming | Repository houses and a little explorer in an 8-bit world. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=06&palette=paper&timezone=UTC) |
| 07 | **Git Dungeon** | Gaming | An RPG dungeon with repository rooms and activity doors. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=07&palette=paper&timezone=UTC) |
| 08 | **Git Rhythm** | Gaming | A silent rhythm sequencer driven by daily contribution intensity. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=08&palette=paper&timezone=UTC) |
| 09 | **Developer Mission Control** | Futuristic | An orbital command deck with repository satellites. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=09&palette=paper&timezone=UTC) |
| 10 | **GitHub Hologram** | Futuristic | A floating profile projection inside a rotating data prism. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=10&palette=paper&timezone=UTC) |
| 11 | **Digital Twin** | Futuristic | A living circuit of connected repository modules. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=11&palette=paper&timezone=UTC) |
| 12 | **Git Network Universe** | Futuristic | Repository planets in a speculative orbital composition. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=12&palette=paper&timezone=UTC) |
| 13 | **Cyberpunk Developer Profile** | Futuristic | A neon skyline with signal glitches and terminal identity. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=13&palette=paper&timezone=UTC) |
| 14 | **Matrix Code Rain** | Retro | Repository names flow through phosphor code rain. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=14&palette=paper&timezone=UTC) |
| 15 | **Git Terminal Experience** | Retro | Commands progressively reveal your real profile report. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=15&palette=paper&timezone=UTC) |
| 16 | **Contribution Galaxy** | Data Visualization | Active days become stars; their brightness follows activity. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=16&palette=paper&timezone=UTC) |
| 17 | **Developer Weather Station** | Data Visualization | An activity forecast, not a judgment about productivity. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=17&palette=paper&timezone=UTC) |
| 18 | **GitHub Aquarium** | Experimental | Repository creatures swim through contribution bubbles. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=18&palette=paper&timezone=UTC) |
| 19 | **Living Contribution Garden** | Experimental | Daily contributions bloom into a living botanical field. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=19&palette=paper&timezone=UTC) |
| 20 | **Git Mountain Expedition** | Data Visualization | Daily activity traces an animated alpine expedition. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=20&palette=paper&timezone=UTC) |
| 21 | **Developer Timeline Journey** | Editorial | A moving itinerary of the activity history actually available. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=21&palette=paper&timezone=UTC) |
| 22 | **GitHub City Builder** | Experimental | Repository characteristics shape a slowly growing city. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=22&palette=paper&timezone=UTC) |
| 23 | **Developer Trading Terminal** | Data Visualization | Historical contribution candles, never invented market returns. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=23&palette=paper&timezone=UTC) |
| 24 | **Contribution Fireworks** | Experimental | Active days launch a restrained celebration of contributions. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=24&palette=paper&timezone=UTC) |
| 25 | **Time Machine** | Experimental | A time dial through available monthly contribution history. | [SVG](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=25&palette=paper&timezone=UTC) |

## Data and interpretation notes

- Cards are generated from information Gitometry can retrieve from GitHub. Missing or restricted upstream information may not appear.
- Contribution-based visuals represent the available contribution history; they are not a complete record of all development work.
- Some scenes are illustrative metaphors. A visual score, building, route, or animation is not a measure of developer skill or productivity.
- Trading-terminal themed designs are visual treatments of historical activity, not financial data or investment performance.
- Gitometry does not invent unavailable historical activity to fill gaps.

## Usage considerations

The card-library route advertises shared caching for successful SVG responses. Avoid cache-busting URLs and repeated forced refreshes. Exact service thresholds are not published; do not assume unlimited requests. See [RATE-LIMITS.md](./docs/RATE-LIMITS.md).

- The hosted card endpoint is rate-limited. Avoid embedding dozens of unique cards on a single page or repeatedly refreshing them.
- SVG rendering and animation behaviour vary by destination platform. Keep a sensible fallback or use a static design if the destination does not support SVG animation.
- Use the live [card gallery](https://gitometry.vercel.app/cards) to explore the designs interactively.

## Project and licensing

This catalogue documents the hosted Gitometry card service; it is not a distribution of the application's source code or a self-hosting package. The MIT license in this repository applies only to the documentation and visual assets included here. It does not grant rights to the private application source code or change the terms of the hosted service.

---

[Back to the Gitometry project overview](./README.md) · [Open Gitometry](https://gitometry.vercel.app)
