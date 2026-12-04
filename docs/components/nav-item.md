# Nav Item

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=466-1402) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-3023) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-2693)

## Usage guidance

How designers label and arrange Nav Items, and how developers should build them. Every example is the real component.

### Choose the trailing element

Most items have none. Add one only when it helps people decide where to go.

#### None

The default for most destinations.

#### Count badge

A number that needs action, such as unread items.

Keep it under 99+. Hide it when zero.

#### Dot

Something new, with no count.

Lighter than a badge. Use for “new” only.

### Expanded or collapsed

Collapse the sidebar to save width. Keep the same order and icons.

#### Expanded

Icon and label. The default.

Always visible text is the easiest to scan.

#### Collapsed

Icon only for a narrow sidebar.

Each item needs a tooltip and an accessible name.

### States

Five states exist for every trailing option and both modes.

#### Default

A destination the user can open.

#### Hover

Pointer is over the item.

#### Active

The current page. Marked with a fill and an indicator.

Only one item is active.

#### Focus

Keyboard focus. A ring outside the item. Never remove it.

#### Disabled

Not available to this user. Prefer hiding it.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Short noun that names the destination.

- **Don’t** A long label that truncates.

- **Do** Exactly one active item.

- **Don’t** Two active items confuse the user.

### Content and accessibility

Name destinations clearly and keep the navigation reachable.

#### Writing

- One or two words, as a noun: Dashboard, Contacts, Deals.
- Same names as the page titles they open.
- Sentence case, no punctuation.
- Group related items and keep the order stable.
- Use the Badge for numbers and the Dot for “new”. Do not use both.

#### Accessibility

- Put the items in &lt;nav&gt; with an accessible name, such as “Main”.
- Mark the current page with aria-current="page". Colour alone is not enough.
- Collapsed items need an aria-label and a tooltip.
- Announce badge counts in the name: “Deals, 3 new”.
- Keep the focus ring visible. Tab goes through items in order.
- Items are 40 px high. Add padding on touch screens.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Label | label | Visible text. Becomes aria-label when collapsed |
| Swap icon | icon | Component for the 20 px icon |
| State | no prop | Use :hover, :focus-visible, aria-current="page" and aria-disabled |
| Trailing | badge, dot | badge is a number. dot is a boolean |
| Collapsed | collapsed | Boolean. Add a tooltip when true |

#### Tokens and spacing

nav-item/text/\*

default, hover, active, disabled

nav-item/background/\*

hover, active

nav-item/indicator

Active indicator

nav-item/focus/ring

Focus ring

count-badge/background

Badge fill

Shape

Radius 12 px, padding 12 px, gap 12 px. Height 40 px

#### Known gaps

- Label contrast passes 4.5:1 in every state.
- No nested or expandable item (sub-menu).
- No tooltip is part of the set. Collapsed items need one in code.
- Height 40 px is below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 30 | 5 states × 3 trailing × 2 modes |
| Fills use tokens | 198 / 198 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 40 | 40 px |

### Anatomy

An icon and a label, with an optional count badge or dot. Collapsed keeps only the icon.

#### Anatomy card

1

2

3

1

Icon

Swap it with the Swap icon property. 20 px.

2

Label

Inter Medium. Edit it with the Label property.

3

Count badge

Optional. Use Trailing = Badge. A Dot is the lighter option.

### Trailing element

None, a count badge, or a dot that says something is new.

#### None

Height

40 px

Padding

12 px

Gap

12 px

Radius

12 px

Font

14 Medium

Icon

20 px

#### Badge

Height

40 px

Padding

12 px

Gap

12 px

Radius

12 px

Font

14 Medium

Icon

20 px

#### Dot

Height

40 px

Padding

12 px

Gap

12 px

Radius

12 px

Font

14 Medium

Icon

20 px

### Expanded and collapsed

Collapsed shows only the icon for a narrow sidebar.

#### Expanded

Height

40 px

Padding

12 px

Gap

12 px

Radius

12 px

Font

14 Medium

Icon

20 px

#### Collapsed

Height

40 px

Padding

0 px

Gap

0 px

Radius

12 px

Icon

20 px

### States and contrast

Each number is the contrast of the label on its background. Text needs 4.5:1. Disabled is exempt.

#### Default

Text

10.31:1  Pass

#### Hover

Text

13.34:1  Pass

#### Active

Text

14.71:1  Pass

#### Focus

Text

10.31:1  Pass

Border

9.46:1  Pass

#### Disabled

Text

Exempt

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Icon

primary

nav-item/text

default · hover · active · disabled

count-badge

background · text

nav-item

indicator

nav-item/background

hover · active

nav-item/focus

ring
