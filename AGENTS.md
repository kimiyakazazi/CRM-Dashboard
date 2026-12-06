# AGENTS.md

Project guidance

## Project and commands

- Nexa CRM Dashboard is a React 18 and Vite application. It is currently an English-language dashboard with sample data, not a connected CRM.
- Install dependencies with `npm install`, run locally with `npm run dev`, and create a production build with `npm run build`. Vite prints the local development URL; `npm run preview` serves a built version.
- There is currently no test or lint script. Run the build after code changes and manually check the affected behavior and responsive layout. Report checks actually performed.
- Treat `node_modules/` and `dist/` as generated output; edit source files instead.

## Where things live

- `src/main.jsx` contains the dashboard, navigation, customer dialog, search, and browser state.
- `src/data/sample.js` contains initial customers and follow-ups. Metrics, follow-ups and pipeline figures are illustrative rather than derived from live data.
- `src/components/ui.jsx` defines reusable `Button`, `Card`, `Badge`, `Avatar`, and `SectionHeading` components, exported through `src/components/index.js`. Reuse or extend them when appropriate.
- `src/styles/tokens.css` defines dashboard-specific CSS variables; `src/styles/dashboard.css` contains the dashboard styles. Both are imported in `src/main.jsx`. Static icons live in `public/assets/`.
- `docs/design.md` describes the separately reviewed token export and design guidance. `docs/FIGMA-DOCUMENTATION.md` is a dated snapshot of Foundation documentation. `docs/design-system.html` is a standalone visual reference based on that snapshot. `docs/foundation-site/` is a standalone docs site (tokens, NexaDS preview components, `build.mjs`); edit `src/` or `foundation/` and run `npm run docs:foundation` instead of editing its `index.html`. It is not wired into the app.

## Data and behavior

- Customer creation and customer search use browser-local sample data. The customer list persists under the `nexa-customers` localStorage key; there is no backend or shared synchronization. Preserve existing saved data when changing its shape, or provide a migration.
- Do not imply that placeholder metrics, navigation targets, notifications, or pipeline data are backed by real services. Implement requested functionality explicitly and describe remaining limitations.
- Preserve existing interactions when changing the UI. Check customer creation, validation, search, persistence across reloads, and dialog dismissal when those paths are affected.

## Design and accessibility

- Preserve the existing dashboard's visual language unless the task requests a redesign. Prefer existing components and dashboard tokens over duplicated styles.
- Dashboard tokens are based on unbound Figma values and are not a complete or synchronized Foundation export. Foundation's Figma documentation and the separately reviewed token library describe different snapshots and modes; verify current names, values, aliases, and the relevant mode before mapping or migrating tokens. Do not claim full design-system compliance without reviewing the implementation.
- The external token source identified in `docs/design.md` is not automatically loaded in this app. If using it, verify that it is available and load the required definitions and alias dependencies; preserve case and existing spelling in token names.
- Use semantic HTML, accessible names, visible keyboard focus, associated form labels, and status text in addition to color. Check keyboard and dialog behavior, contrast, and responsive layouts when relevant. Current dashboard breakpoints are 900px and 600px; they are implementation choices, not confirmed Foundation standards.
- Preserve user changes and existing documentation. Update relevant docs when commands, architecture, data behavior, or design decisions change.

## Figma Foundation file (design work)

Apply this section only when the task touches the Figma file. It does not change how the app is built.

- File: **Foundation**, `fileKey` `BRvJUvQKpVUpA4fpEAe4E3`. Use the Figma MCP: call `create_session` once and reuse the `sessionId` on every file call. Scripts are atomic, so a single error applies nothing. Screenshot the result and fix clipping before reporting.
- Reply to the owner (Kimiya Kazazi) in Persian. Keep design text, layer names and documentation in English. Ask when unsure.
- Do not touch v9 (`393:2295`). Do not change tokens or components, and do not delete anything, unless asked. Rename old frames `(previous)` instead of deleting them.
- Use the library’s components and variables. Never type a colour or spacing value that exists as a token. Do not invent token values; if a value is not in the variables, say so and offer options.
- Documentation previews are real component instances. Contrast, heights and token coverage are measured from the nodes, not typed by hand. Text needs 4.5:1, non-text UI 3:1, disabled is exempt.
- Each `💠` component page has three frames side by side (136 px apart, same top): `1 · <Name> — Component set`, `2 · <Name> — Visual verification` (summary tiles, anatomy, specs, states with contrast, tokens) and `3 · <Name> — Usage guidance` (choose, parts, states, do and don’t, content and accessibility, developer handoff, known gaps). Frames are 1480 px wide, radius 32, with 24 px radius cards.
- Page names have leading spaces. Find pages by regex or id. Load Inter Regular, Medium and Semi Bold before editing text.
- Component property keys include an id, such as `Label#378:0`. Read them from `componentPropertyDefinitions`; do not guess. Instance-swap values are component ids, not component set ids.
- Known open issues are listed in each page’s Known gaps box: field and checkbox borders below 3:1, no Loading state on Button, and sizes under the 44 px touch target.
- Do not claim prototype click-through works unless it was run in Preview.

Mapping Figma values into code must follow the Design and accessibility rules above. The Figma documentation frames are a reference, not proof that the app complies.
