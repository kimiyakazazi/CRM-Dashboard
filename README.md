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

See [Figma Foundation documentation](docs/FIGMA-DOCUMENTATION.md) for the snapshot of the updated Figma documentation, [design guidelines](docs/design.md) for the separately reviewed token export and project guidance, the [visual design-system reference](docs/design-system.html), and the [Foundation docs site](docs/foundation-site/README.md). The docs site is a HeroUI-style page with live components for every Foundation token and component; rebuild it with `npm run docs:foundation`.
