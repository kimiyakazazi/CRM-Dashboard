# DESIGN.md — nexa CRM design system

Source of truth: Figma file **Foundation** (`BRvJUvQKpVUpA4fpEAe4E3`). This file describes the rules, styles and documentation conventions used in it. If this file and Figma disagree, Figma wins.

Owner: Kimiya Kazazi. Product: **nexa**, a CRM dashboard.

---

## 1. Principles

1. **Use the library, not new shapes.** Build from existing components and variables. Never hard-code colours, radii or spacing when a token exists.
2. **One component, one page.** Every component page has the same three frames (section 6).
3. **Documentation is part of the component.** A component is not finished until it has a set, a verification frame and a usage frame.
4. **Measure, do not guess.** Contrast, heights and token coverage come from the real nodes.
5. **Say what is missing.** Every usage frame ends with a *Known gaps* box.
6. **v9 (`393:2295`) stays untouched.**

## 2. Figma file map

| Page | Purpose |
|---|---|
| `🧩 Foundation`, `🛡️ Tokens Document`, `🛡️ Icons`, `🛡️ Logo`, `🛡️ Thumbnail` | Tokens, icons, brand |
| `💠 <Component>` | One page per component (see section 7) |
| `📃 Layout`, `Dashboard`, `CRM` | Screens built from components |
| `📊 Revenue chart`, `🎬 Motion` | Chart and motion work |
| `Test …` | Scratch pages. Do not build on them |

Page names have leading spaces (for example `   💠 Button`). Find pages by regex, not by exact name.

## 3. Variables (tokens)

Collections: **Brand Tokens**, **Neutral Tokens**, **⭐ Semantic Colors**, **Global Tokens**, **⭐ Semantic Radius**, **⭐ Semantic Spacing**, **Type Global**, **⭐ Semantic Typography**, **💎 Component Tokens**.

Rules:
- Components bind to **Component Tokens** (`button/…`, `field/…`, `checkbox/…`, `tag/…`, `segmented/…`, `pagination/…`, `nav-item/…`) or to **Semantic** tokens (`Surface/primary`, `Text/primary`, `Text/secondary`, `Icon/secondary`, `Border/secondary`).
- Raw palette values (`Colors/gray/500`, `Neutral/500`) are only referenced by tokens, never by components.
- Every fill and stroke in a component should be bound. Token coverage is reported in each verification frame.

Neutral palette contrast on white (use this when choosing a token):

| Token | Hex | Contrast | Use |
|---|---|---|---|
| Neutral/300 | `#d1d5db` | 1.47 | Decorative borders only |
| Neutral/400 | `#9ca3af` | 2.54 | Disabled text only |
| Neutral/500 | `#6b7280` | 4.83 | Placeholder, secondary text, 3:1 borders |
| Neutral/600 | `#4b5563` | 7.56 | Helper text |
| Neutral/800 | `#1f2937` | 14.68 | Body and label text |

Open issue: field borders (`field/border/default` = Neutral/300, `field/border/hover` = Neutral/400) are below 3:1. A mid step (for example Neutral/450) is proposed but not added.

## 4. Component rules

- **Sizes** use the names of the set (`Large/Medium/Small` for fields, `MD/SM/Tiny` for buttons). Large and MD are the default and meet the 44 px target. Smaller sizes are for dense, pointer-driven UI.
- **Radius:** fields and buttons 12 px, tags are pills (999), checkbox box 6 px.
- **States** every interactive component has: Default, Hover, Focus (or Focused), Disabled. Add Pressed, Error, Selected or Active only when the behaviour needs it.
- **Focus** is always visible: a 2 px ring outside (buttons, nav items, checkbox) or a 2 px dark border (fields).
- **Disabled** text is exempt from contrast but must be explained nearby.
- **Colour is never the only signal.** Pair it with text, an icon or a shape.
- **Button:** one Primary per view. Destructive for delete, always with Cancel. Destructive Hover text uses `#b91c1c` on `#fef2f2` (5.91:1).
- **Properties:** use Figma component properties for text, booleans and instance swaps. Keys look like `Label#378:0`. Variant property names are `Style`, `Size`, `State`, `Icon`, `Type`, `Color` and so on.

## 5. Writing rules (UI copy and documentation)

- Sentence case. No full stop in labels. No “Click here”, no “Please”.
- Labels are short nouns or verbs: *Email*, *Save changes*, *Add contact*.
- Errors say what is wrong and how to fix it.
- Design text is **English**. Do not translate design text into Persian.

## 6. Documentation convention (per component page)

Three frames side by side, left to right, 136 px apart, aligned at the same top:

1. **`1 · <Name> — Component set`** — the component set(s), arranged as a matrix. White frame, radius 32.
2. **`2 · <Name> — Visual verification`** — read from the set itself:
   - Title (44 Semi Bold), subtitle, nav chips.
   - Four summary tiles (green = pass, amber = issue): Variants · Fills use tokens · Contrast · Height.
   - Numbered sections: Anatomy (live instance with numbered markers and legend) · specs per axis (Size, Type, …) · States and contrast (live instance + ratios) · Tokens.
3. **`3 · <Name> — Usage guidance`** — for designers and developers:
   - Choose (style, size, type) cards with live previews.
   - Build / parts cards.
   - States cards.
   - Do and don’t (green and red cards, one sentence each).
   - Content and accessibility (two cards: Writing, Accessibility).
   - Developer handoff (Figma property → code prop, and tokens).
   - **Known gaps** (amber box).

Visual style of the frames:

| Item | Value |
|---|---|
| Frame width | 1480 (content 1352, margin 64) |
| Frame radius | 32 |
| Card | `#f5f6f8`, radius 24; preview area white, radius 16 |
| Section header | 36 px grey circle with number, title 24 Semi Bold, description 14 muted |
| Title / body | Inter Semi Bold 44 / Regular 13–16 |
| Text colours | text `#1a1d23`, muted `#5b6270`, border `#e5e7eb` |
| Pass / fail / warn | `#16a34a` / `#dc2626` / `#d97706` |
| Accent (markers) | `#0369a1` |

Rules for documentation:
- Previews are **real component instances**, never redrawn shapes.
- Keep tables to a minimum. Prefer cards with a title, one sentence and one note.
- Contrast values are computed from the variant fills. Do not type them by hand.
- Do not delete earlier documentation. Rename it `(previous)` and move it away.

## 7. Component status

See the [component documentation index](components/README.md) for the latest usage guidance, visual verification, and direct Figma frame links for each component.

| Page | Frames 1–3 | Notable gaps |
|---|---|---|
| Button | done | No Loading state. SM and Tiny below 44 px. Old `button` set still on the page |
| Text Field | done | Default and Hover border below 3:1. No Read-only or textarea |
| Dropdown & Select | done | Same border issue. No multi-select, search or empty state |
| Checkbox | done | Box border below 3:1 in Default, Focus, Hover. SM is 16 px |
| Search Bar | done | Border below 3:1. No clear button |
| Tags | done | Action tag has no loading state. Outlined and Dot contrast not measured |
| Segmented Control | done | 2 to 4 options only. No icon-only |
| Pagination | done | SM below touch target. No rows-per-page |
| Nav Item | done | No sub-menu. No tooltip in set |
| Sidebar | done | Toggle border 1.24:1. No mobile layout |
| Stat Card | done | No loading, empty or error state |
| Goal Card | done | 7 of 91 paints not bound to tokens. Only title and subtitle are properties |
| Deal Card | done | No selected or dragging state |
| Contact Card | done | Edit shows on hover only |
| Contact Drawer | done | One variant. No saving or error state |
| Date Picker | done | Outside days 2.54:1. No min and max date |

Not yet documented in the 3-frame format: Dashboard and CRM screens, Logo, Revenue chart, Motion.

## 8. Accessibility baseline

- Text 4.5:1. Non-text UI (borders, icons that carry meaning) 3:1.
- Touch target 44 px. Document every exception.
- Keyboard: every control reachable, visible focus, logical order.
- Do not rely on colour alone. Do not rely on placeholder as a label.
- Screen readers: real elements (`button`, `input`, `label`, `nav`), `aria-current`, `aria-invalid`, `aria-expanded` where relevant.
