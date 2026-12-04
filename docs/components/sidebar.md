# Sidebar

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-3611) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-4241) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-3612)

## Usage guidance

How designers place the Sidebar, and how developers should build it. Every example is the real component.

### Expanded or collapsed

Expanded is the default. Let the user collapse it, and remember the choice.

#### Expanded

240 px

Icons and labels. Easiest to scan and learn.

Use on desktop by default.

#### Collapsed

72 px

Icons only. Gives more room to the content.

Add a tooltip to every item.

### Collapse toggle states

The toggle sits on the edge of the sidebar.

#### Default

Ready.

#### Hover

Pointer is over it.

#### Pressed

While it is clicked.

#### Focus

Keyboard focus. Keep the ring.

### Do and don’t

Short rules that prevent the most common mistakes.

#### Do

- Keep the same order and icons in both modes.
- Put the main destinations in Menu items and utilities in Bottom items.
- Keep the labels short. They must fit in 240 px.
- Remember whether the user collapsed it.
- Show exactly one active item.

#### Don’t

- Do not hide the toggle or make it hard to reach.
- Do not put actions (such as Create) in the menu. Use a Button.
- Do not nest more than one level.
- Do not use different icons for the same item when collapsed.
- Do not put more than about seven items in the main menu.

### Content and accessibility

Name the regions and keep every item reachable.

#### Writing

- Menu labels are one or two nouns that match the page titles.
- Same wording in the header, the breadcrumbs and the menu.
- User name is the full name. Role is short.
- Do not abbreviate labels to fit. Shorten the word instead.

#### Accessibility

- Wrap the menu in &lt;nav aria-label="Main"&gt;. Bottom items can be a second nav.
- The toggle is a button with aria-expanded and an accessible name.
- Collapsed items keep their label as aria-label and show a tooltip.
- Keep the focus ring visible on every item.
- Mark the current page with aria-current="page".
- Provide a skip link to the main content.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Collapsed | collapsed | Boolean. Persist per user |
| Initials, User name, User role | user | { initials, name, role } |
| Menu items (slot) | items | List of Nav Items |
| Bottom items (slot) | footerItems | List of Nav Items |
| Collapse toggle | onToggle | Sidebar Toggle button. States: :hover, :active, :focus-visible |
| Width | width | 240 px expanded. 72 px collapsed |

#### Tokens and spacing

Items

Use the Nav Item tokens: nav-item/text/\*, nav-item/background/\*, nav-item/indicator, nav-item/focus/ring

Surface and borders

See the Tokens section in Visual verification for the full list

Spacing

Padding 16 px, item height 40 px, gap 4 px between items

Header

72 px high with a divider underneath

#### Known gaps

- The Menu and Bottom items are slots with sample items. Real menus need scrolling when they are long.
- No mobile or overlay version. Below about 1024 px use the collapsed version or a drawer.
- No section headings and no sub-menus.
- No tooltip for collapsed items is part of the set. Build it in code.
- The Collapse toggle border is 1.24:1 against white in Default, Hover and Pressed, below the 3:1 WCAG asks for. Focus passes.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 6 | Sidebar 2 + Toggle 4 |
| Fills use tokens | 153 / 153 | No hard-coded colours |
| Contrast | 3 issues | Text 4.5:1, borders 3:1 |
| Component height (px) | 960 | Sidebar 960 px, 240 px / 72 px wide |

### Anatomy

A header with the brand, a menu, bottom items, and the signed-in user. A toggle collapses it to icons.

#### Anatomy card

1

2

3

4

5

1

Header

Brand logo and wordmark. Only the logo badge shows when collapsed.

2

Collapse toggle

A Sidebar Toggle on the edge. Expands and collapses the sidebar.

3

Menu items

Slot for the main Nav Items. Six sample items.

4

Bottom items

Slot for settings and help. Sits above the user.

5

Signed-in user

Avatar, name and role. Only the avatar shows when collapsed.

### Expanded and collapsed

Expanded is 240 px wide. Collapsed is 72 px and shows icons only.

#### Expanded

Height

960 px

Padding

16 px

Gap

24 px

Radius

0 px

Font

14 Semi Bold

Icon

18 px

#### Collapsed

Height

960 px

Padding

16 px

Gap

24 px

Radius

0 px

Font

11 Semi Bold

Icon

18 px

### Collapse toggle states

The toggle has no text. Check that its icon is clearly visible against the sidebar.

#### Default

Border

1.24:1  Fail

#### Hover

Border

1.24:1  Fail

#### Pressed

Border

1.24:1  Fail

#### Focus

Border

9.46:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Surface/primary

default

Border

secondary

Brand

500 · 950 · 100 · 800

Text

inverse · primary · secondary

nav-item/background

active · hover

Icon

primary · secondary

nav-item/text

active · default · hover

nav-item

indicator

count-badge

background · text

nav-item/focus

ring
