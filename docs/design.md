# CRM Dashboard Design Guidelines

This document guides the design and development of the CRM interface. The source for token names, values, and aliases is `D:/CRM design system/token-library/tokens.css`. Consult that file for complete definitions and subsequent changes. Variable names are case-sensitive: preserve existing spellings such as `secondery`, `teritiary`, `Redius`, and `linehight` exactly.

## Source of truth and token usage

The current dashboard and Contacts use the production Nexa CRM component pages as visual references. Their local component colors and states are in `src/styles/components.css`. The current Figma button sheet includes brighter brand variants. The app uses the darker blue from its in-context Figma screens for filled actions with white text.

| Figma component families | Where they are used |
| --- | --- |
| Button, Tags, Text Field, Dropdown & Select | Shared `Button`, `Badge` and `Field` in dashboard actions and contact forms |
| Checkbox, Searchbar, Segmented Control, Pagination | Shared controls for customer search, contact selection and views, and revenue grouping |
| Sidebar, Nav Item | App navigation, including the collapsed state |
| Stat Card, Goal Card, Deal Card | Dashboard overview, revenue goal and pipeline |
| Contact Card, Contact Drawer, Date Picker | Contact card and board layouts, editing and follow-up scheduling |

The revenue charts use the sample series already in the app. The Motion page is a storyboard reference. The app currently uses short control transitions that respect reduced-motion preferences.

- Prefer component tokens, then semantic tokens, then primitive tokens. For example, the primary button background resolves from `--button-filled-primary-background-default` to `--Surface-brand-medium-default` and then `--Brand-500`.
- Use `var(...)` for colors, spacing, radii, and typography in components. Prefer semantic names and avoid unnecessary raw values or duplicate tokens.
- The library tokens are not automatically loaded or synchronized in this project. Before using them in code, add the authoritative token stylesheet to the project and load it before component styles; verify aliases and their dependencies.
- `src/styles/tokens.css` contains dashboard-specific tokens and states that it is not a complete Foundation export. `src/styles/dashboard.css` also contains raw values. Do not assume these are equivalent or bound to the library tokens; migration requires mapping and visual review.
- When the source does not define a token or behavior, document it as a proposal and obtain a design decision. Do not present invented values or states as design-system rules.

## Color

Choose tokens according to their semantic role:

| Use | System tokens |
| --- | --- |
| Background | `--Background-primary`, `--Background-secondery`, `--Background-teritiary` |
| Surface | `--Surface-primary-default`, `--Surface-primary-hover`, `--Surface-secondery-default`, `--Surface-secondery-hover` |
| Brand | `--Surface-brand-medium-default`, `--Surface-brand-medium-hover`, `--Surface-brand-Soft-default`, `--Surface-brand-Soft-hover` |
| Text | `--Text-primary`, `--Text-secondery`, `--Text-brand`, `--Text-inverse` |
| Border and icon | `--Border-primary-default`, `--Border-primary-hover`, `--Border-brand`, `--Icon-primary`, `--Icon-secondery`, `--Icon-brand` |
| Status | The defined `--Background-*`, `--Surface-*`, `--Text-*`, and `--Icon-*` families for `success`, `warning`, `error`, and `info` |

The library's current brand palette uses indigo: `--Brand-500` is `#6366f1` and `--Brand-600` is `#4f46e5`. The dashboard uses `#6366f1` for its local `--color-brand`, matching the primary button in Figma frame 246:438; its local tokens are not synchronized with the library. Do not communicate status through color alone: include meaningful text or an icon. Check contrast for actual text, control, and surface combinations; the presence of a token does not guarantee sufficient contrast.

## Typography

- The primary family is `--Fontname`, which aliases `--family-sans: Inter`. Load the font and provide appropriate fallbacks. Persian text requires a font with Persian coverage; the reviewed library does not specify one.
- Available sizes include `--size-xs: 12px`, `--size-sm: 14px`, `--size-base: 16px`, `--size-lg: 18px`, `--size-xl: 20px`, `--size-2xl: 24px`, `--size-3xl: 30px`, and larger sizes through `--size-9xl`.
- Select weights using tokens such as `--weight-normal: 400`, `--weight-medium: 500`, `--weight-semibold: 600`, and `--weight-bold: 700`. Use the existing `--leading-*` and `--tracking-*` tokens for line height and letter spacing.
- Label MD is the only semantic typography role defined in this export: `--Label-MD-fontsize`, `--Label-MD-linehight`, and `--Label-MD-weight`. Mappings for headings, body text, and descriptions require separate decisions.

## Spacing and layout

Primitive spacing tokens range from `--Spacing-0` to `--Spacing-96`. Common examples are `--Spacing-1: 4px`, `--Spacing-2: 8px`, `--Spacing-3: 12px`, `--Spacing-4: 16px`, `--Spacing-5: 20px`, `--Spacing-6: 24px`, and `--Spacing-10: 40px`.

| Role | Semantic token and current value |
| --- | --- |
| Gap between elements | `--Gap-XS: 6px`, `--Gap-SM: 10px`, `--Gap-MD: 12px`, `--Gap-LG: 16px`, `--Gap-XL: 24px` |
| Internal padding | `--Padding-XS: 4px`, `--Padding-SM: 8px`, `--Padding-MD: 12px`, `--Padding-LG: 16px`, `--Padding-XL: 24px` |
| Gap between sections | `--Layout-section-gap: 40px` |

The table values resolve from the current aliases; use the alias in code. Keep spacing consistent between similar elements and ensure layouts accommodate longer or translated text.

## Radius

| Semantic token | Primitive alias | Value |
| --- | --- | --- |
| `--none` | `--Redius-0` | 0px |
| `--sm` | `--Redius-0_5` | 2px |
| `--md` | `--Redius-3` | 12px |
| `--lg` | `--Redius-4` | 16px |
| `--xl` | `--Redius-5` | 20px |
| `--full` | `--Redius-Full` | 999px |

Use `--button-Redius` for buttons; it aliases `--md`. Current dashboard radii, such as `--radius-md: 9px`, differ and must not be assumed equivalent to similarly named semantic tokens.

## Component guidelines

- **Button:** Use a reusable component. For filled primary buttons, use `--button-filled-primary-background-default`, `--button-filled-primary-background-hover`, and `--button-filled-primary-Text-icon`. Tokens for filled secondary and outlined primary/secondary buttons also exist in the `components token` collection; use only roles that are actually defined. Focus and disabled states and sizes are not fully specified in this export and require design decisions.
- **Card:** Select appropriate semantic tokens for surface, text, border, padding, and radius. Maintain a clear hierarchy between the title and content. The reviewed file contains no dedicated card tokens.
- **Badge and status:** Combine the appropriate status surface and text with readable labels, and check contrast. Color must not be the only carrier of meaning. This export defines no dedicated badge tokens.
- **Form:** Provide a visible label, an appropriate input type, and an associated error message for each field. A placeholder does not replace a label. Error, disabled, and focus states must be distinguishable.
- **Icon:** Hide decorative icons from assistive technology. Give icon-only buttons an accessible name. Use `--Icon-*` tokens appropriate to the icon's role.
- **Existing code:** `src/components/ui.jsx` provides `Button`, `Card`, `Badge`, `Avatar`, and `SectionHeading`. Before creating a similar component, check whether an existing one can be reused and whether it supports the primary system tokens. Its existence does not establish full design-system compliance.

## Responsive rules

The reviewed token library does not define semantic breakpoints. In the current dashboard implementation, `900px` changes the metrics grid to two columns and the main content to one column; at `600px`, the sidebar becomes horizontal navigation and the layout becomes more compact. These are current project rules, not confirmed design-system breakpoints.

At narrow widths, prevent unintended horizontal scrolling in the main content and overlapping text or controls. Keep functionality accessible by touch and keyboard. For RTL pages, check ordering and spacing using CSS logical properties.

## Interaction patterns and accessibility

- Use semantic `button`, `a`, `label`, and `dialog` elements according to their behavior. Keep Tab order logical and focus indicators visible.
- Hover must not be the only way to obtain information or perform an action. Provide suitable touch targets; 44x44px is a recommended target, not a token defined in the library.
- Test dialog opening and closing, focus returning to the trigger, Escape dismissal, validation, and success or error feedback.
- Announce status messages to assistive technology as well as showing them visually. Do not rely on a temporary toast as the only source of important information.
- Test contrast, text enlargement, keyboard use, and reduced-motion preferences in the actual implementation. A contrast ratio of at least 4.5:1 is an appropriate target for normal text.

## Themes and open decisions

The reviewed token file contains `:root` collections and does not define separate light and dark modes. Do not invent dark-mode values. Complete typography roles, additional component-specific tokens, control sizes and states, official breakpoints, and a Persian font are not specified in this export. Consult the current design-system source or obtain a design decision before establishing them.

## Review checklist

1. The token name and alias chain exist in the source, and the stylesheet is actually loaded.
2. Color, spacing, radius, and typography use appropriate roles without unnecessary raw values.
3. Interactive states, error messages, contrast, focus, and control names have been checked.
4. Layouts have been checked at different widths, with long text, and in the required writing direction.
5. Differences in the current dashboard and new design decisions are documented. Do not claim full compliance without reviewing all components and tokens.

## Dashboard v10 implementation

The dashboard uses Figma frame 504:1265 and local blue component styles. The greeting date, metrics, pipeline, and initial follow-ups are illustrative. Customer records remain in the existing `nexa-customers` browser storage. Inbound calls add a customer with a locally saved next step and display it in the follow-up list. Follow-up completion is temporary for the current session. Call, email, notifications and navigation do not connect to external services. The scheduled time options are sample labels and do not send calendar reminders.
