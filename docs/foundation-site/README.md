# Foundation docs site

This is a standalone documentation site for the Foundation / Nexa-CRM design system. Its layout follows the HeroUI component docs: a sidebar, an "On this page" rail, live playgrounds, examples with View code, styling references and API tables. It has pages for Colors, Typography, Spacing and Radius, plus 30 components.

Open `index.html` in a browser. The page loads Inter and React 18 from public CDNs, so it needs an internet connection.

## What is inside

| path | what |
| --- | --- |
| `index.html` | The built page. It is self-contained apart from the CDN fonts and React. |
| `src/template.html` | The page shell and site styles. |
| `src/app.js` | The docs app: routing, pages, playgrounds and the component page specs. |
| `foundation/tokens.json` | Every Figma variable (566) as tokens: primitives, brand and neutral scales, semantic Light/Dark colours, spacing, radius, typography and component tokens. |
| `foundation/bundle.js`, `foundation/bundle.css` | The `window.NexaDS` React components used in the previews. |
| `foundation/index.d.ts` | The component props, kept as documentation. |
| `build.mjs` | Puts the pieces above together into `index.html`. |

## Rebuild

```sh
npm run docs:foundation
```

Run this after you change anything in `src/` or `foundation/`, and commit the regenerated `index.html`.

## Notes

- The token values are read from the Figma file on 6 December 2026. They are not wired into the dashboard app: the app still uses `src/styles/tokens.css`.
- Only the Dark theme's semantic colours have dark values. Many component tokens point straight at primitives, so some components read dark on dark in Dark. The site shows this as it is and flags it.
- The `import { Button } from "nexa-foundation"` lines in the code samples show the intended API. No such package is published.
- These pages are documentation previews. They do not prove that the dashboard app complies with the design system.
