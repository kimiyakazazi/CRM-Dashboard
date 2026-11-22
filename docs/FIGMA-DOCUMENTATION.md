# Foundation design system documentation

Source: [Foundation documentation in Figma](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Foundation?node-id=237-536). Transcribed from the linked frame on 21 November 2026. This is a snapshot of the documentation displayed in Figma, not a generated export of live variables. Names below follow the documentation; verify the actual variable names and aliases before using them in code.

## Token architecture

The Figma documentation describes 444 variables across eight modes. Values flow from global primitives to semantic roles and then component tokens:

| Tier | Collections and documented counts | Purpose |
| --- | --- | --- |
| Global | Global Tokens: 290; Type Global: 46 | Raw palette, type and other values; avoid using them directly in layouts. |
| Semantic | Brand Tokens: 11; Neutral Tokens: 11; Semantic Colors: 46; Semantic Spacing: 11; Semantic Radius: 6; Semantic Typography: 9 | Role-based values used by screens and themes. |
| Component | Component Tokens: 14 | Values scoped to a specific component. |

Example: `button/Filled/primary/background/default` → `Surface/brand/medium/default` → `Brand/500` → `Colors/sky/500` (`#0EA5E9`). The documented modes include default/indigo brand, gray/zinc neutral, Light/Dark semantic colors, and default/new font semantic typography.

## Color

The default brand scale is sky; the alternate is indigo. The default neutral scale is gray; the alternate is zinc. Screens should use semantic color roles. The documentation recommends 500–600 for primary actions and 50–100 for soft brand surfaces.

| Step | Default brand: sky | Default neutral: gray |
| --- | --- | --- |
| 50 | `#F0F9FF` | `#F9FAFB` |
| 100 | `#E0F2FE` | `#F3F4F6` |
| 200 | `#BAE6FD` | `#E5E7EB` |
| 300 | `#7DD3FC` | `#D1D5DB` |
| 400 | `#38BDF8` | `#9CA3AF` |
| 500 | `#0EA5E9` | `#6B7280` |
| 600 | `#0284C7` | `#4B5563` |
| 700 | `#0369A1` | `#374151` |
| 800 | `#075985` | `#1F2937` |
| 900 | `#0C4A6E` | `#111827` |
| 950 | `#082F49` | `#030712` |

The global palette contains 22 hues: slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink and rose. Each has 11 steps from 50 to 950.

### Status sets

| Status | Surface | Text and icon |
| --- | --- | --- |
| Success | `#DCFCE7` | `#166534` |
| Warning | `#FEF9C3` | `#854D0E` |
| Error | `#FEE2E2` | `#991B1B` |
| Info | `#DBEAFE` | `#1E40AF` |

Use the corresponding surface, text and icon roles together. The values shown are the documented light-mode examples.

### Semantic color roles

The following aliases and values are as shown in the documentation for Light mode. Dark mode re-points semantic roles; its resolved values are not listed in the frame.

| Role | Alias | Light value |
| --- | --- | --- |
| `Text/primary`, `Icon/primary` | `Colors/black` | `#000000` |
| `Text/secondary`, `Icon/secondary` | `Neutral/700` | `#374151` |
| `Text/brand`, `Icon/brand` | `Brand/600` | `#0284C7` |
| `Text/error`, `Icon/error` | `Colors/red/800` | `#991B1B` |
| `Text/success`, `Icon/success` | `Colors/green/800` | `#166534` |
| `Text/warning`, `Icon/warning` | `Colors/yellow/800` | `#854D0E` |
| `Text/info`, `Icon/info` | `Colors/blue/800` | `#1E40AF` |
| `Text/inverse`, `Icon/inverse` | `Colors/white` | `#FFFFFF` |
| `Background/primary`, `Surface/primary/default` | `Colors/white` | `#FFFFFF` |
| `Background/secondary`, `Surface/secondary/default` | `Neutral/100` | `#F3F4F6` |
| `Background/teritiary`, `Surface/teritiary/default`, `Surface/secondary/hover` | `Neutral/200` | `#E5E7EB` |
| `Background/brand`, `Surface/brand/medium/default` | `Brand/500` | `#0EA5E9` |
| `Background/error`, `Surface/error`, `Border/error` | `Colors/red/100` | `#FEE2E2` |
| `Background/success`, `Surface/success`, `Border/success` | `Colors/green/100` | `#DCFCE7` |
| `Background/warning`, `Surface/warning`, `Border/warning` | `Colors/yellow/100` | `#FEF9C3` |
| `Background/info`, `Surface/info`, `Border/info` | `Colors/blue/100` | `#DBEAFE` |
| `Surface/primary/hover` | `Neutral/50` | `#F9FAFB` |
| `Surface/teritiary/hover`, `Border/primary/default` | `Neutral/300` | `#D1D5DB` |
| `Surface/brand/soft/default` | `Brand/50` | `#F0F9FF` |
| `Surface/brand/soft/hover` | `Brand/100` | `#E0F2FE` |
| `Surface/brand/medium/hover` | `Brand/600` | `#0284C7` |
| `Border/primary/hover` | `Neutral/400` | `#9CA3AF` |
| `Border/secondary` | `Neutral/200` | `#E5E7EB` |
| `Border/brand` | `Brand/500` | `#0EA5E9` |

## Typography

- **Glory:** headings and display numbers (`family/glory`).
- **Inter:** body text, labels and UI controls (`family/sans`).
- **Roboto Mono:** token names, IDs and tabular data (`family/mono`).

| Size token | Pixels | Size token | Pixels |
| --- | ---: | --- | ---: |
| `size/xs` | 12 | `size/4xl` | 36 |
| `size/sm` | 14 | `size/5xl` | 48 |
| `size/base` | 16 | `size/6xl` | 60 |
| `size/lg` | 18 | `size/7xl` | 72 |
| `size/xl` | 20 | `size/8xl` | 96 |
| `size/2xl` | 24 | | |
| `size/3xl` | 30 | | |

The documentation identifies `Label/md` as the one published text style: Inter, 16 px font size, 20 px line height and weight 500. It uses semantic typography variables and can be restyled through the “new font” mode.

## Spacing

The documented grid has a 4 px base, with half steps. Global values shown: `Spacing/0_5` 2 px, `1` 4, `1_5` 6, `2` 8, `2_5` 10, `3` 12, `4` 16, `5` 20, `6` 24, `8` 32, `10` 40, `12` 48, `16` 64, `20` 80, `24` 96, `32` 128, `40` 160, `48` 192, `64` 256, `80` 320 and `96` 384.

| Semantic role | XS | SM | MD | LG | XL |
| --- | ---: | ---: | ---: | ---: | ---: |
| Padding | 4 px | 8 px | 12 px | 16 px | 24 px |
| Gap | 6 px | 10 px | 12 px | 16 px | 24 px |

`Layout/Section-gap` is 40 px, for spacing between major screen blocks.

## Radius

| Semantic role | Primitive shown | Value | Suggested use |
| --- | --- | ---: | --- |
| `none` | `Redius/0` | 0 px | — |
| `sm` | `Redius/0_5` | 2 px | — |
| `md` | `Redius/3` | 12 px | Inputs and buttons |
| `lg` | `Redius/4` | 16 px | Cards |
| `xl` | `Redius/5` | 20 px | Cards |
| `full` | `Redius/full` | 999 px | Pills and avatars |

## Buttons

| Variant | Documented component-token aliases |
| --- | --- |
| Filled primary | `background/default` → `Surface/brand/medium/default`; `background/hover` → `Surface/brand/medium/hover`; `text-icon` → `Text/inverse` |
| Filled secondary | `background/default` → `Surface/teritiary/default`; `background/hover` → `Surface/teritiary/hover`; `text-icon` → `Text/primary` |
| Outlined primary | `background/hover` → `Surface/brand/soft/hover`; `border` → `Border/brand`; `text` → `Text/brand` |
| Outlined secondary | `background/hover` → `Surface/primary/hover`; `border/default` → `Border/primary/default`; `border/hover` → `Border/primary/hover`; `text-icon` → `Text/primary` |

All four are documented with a 12 px button radius, `Padding/MD` vertically, `Padding/XL` horizontally and `Label/md` text. The frame illustrates default and hover; it does not specify every interaction state.

## Project relationship

This file records what the Figma documentation says. The existing [design.md](design.md) describes a separately reviewed CSS token export and the current project's implementation, and reports different brand values and token spellings. The dashboard's own tokens are not automatically synchronized with Figma. Resolve those differences against the current authoritative variables and CSS before changing implementation or treating either snapshot as a live export.
