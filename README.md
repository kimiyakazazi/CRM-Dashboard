# Nexa CRM dashboard

A React + Vite implementation of the Figma dashboard. Customer creation and search use sample data stored in browser localStorage; there is no backend.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. `npm run build` creates the production build in `dist/`.

## Reuse components and tokens

Import components from `src/components`, for example:

```jsx
import { Button, Card, Badge } from './components';
<Card><Badge tone="green">Active</Badge><Button>Save</Button></Card>
```

Dashboard CSS custom properties live in `src/styles/tokens.css`; use them as `var(--color-brand)` or `var(--space-4)`. They reflect the linked dashboard's visual values, which were not bound to Foundation variables in Figma. They are not a complete or automatically synchronized export of the Foundation design system. Components use `src/styles/dashboard.css`; both stylesheets are imported once in `src/main.jsx`.

## Design documentation

With the development or preview server running, go to `/design-system` for the [Foundation token documentation](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1391-27514). The page covers token architecture, colour, typography, spacing, radius, component coverage, and open findings. Use the Token explorer to search and filter the 566 tokens and inspect their aliases and mode values. The token values come from the dated Figma snapshot in `src/foundation/token-snapshot.json`. The Components tab loads the 16 guides from `docs/components/`. The Mission Edition overview is available at `/design-system?view=mission`.

Firebase Hosting serves the same path and redirects the old documentation URLs.

See [Figma Foundation documentation](docs/FIGMA-DOCUMENTATION.md) for the snapshot of the updated Figma documentation, [design guidelines](docs/design.md) for the separately reviewed token export and project guidance, and the [visual design-system entry point](design-system.html).
