# The Field of the Screen

> A spatial archive of web and digital design, 1950–2026.

This repository is a static GitHub Pages site. It has two complementary surfaces:

- **Human view** (`/`): a WebGL helix of era-relics. Scroll or use `j` / `k` to travel. Each stop is a history of a movement with notable examples.
- **Agent view** (`/agent.html`, or toggle Agent on the archive): production briefs — tokens, type, layout grammar, motion, stack, prompt recipe, CSS recipe, don’ts.

Canonical machine data: [`/data/movements.json`](./data/movements.json)

## Local

Any static server from the repo root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.

## Deep links

- `#/human/<id>` — narrative
- `#/agent/<id>` — spec

IDs: `swiss`, `parc-gui`, `desktop-publishing`, `mosaic-web`, `web1-maximalism`, `flash-cinema`, `web2-gloss`, `mobile-skeuo`, `responsive`, `flat-metro`, `material`, `brutalism`, `design-systems`, `variable-kinetic`, `dark-glass`, `immersive-webgl`, `new-ugly`, `bento-spatial`, `ai-native`

## Stack

Plain HTML / CSS / ES modules. Three.js r170 from jsDelivr. No build step.

## License

MIT. Historical names and works are cited as examples, not reproduced as assets.
