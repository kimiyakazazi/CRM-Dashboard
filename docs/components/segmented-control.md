# Segmented Control

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=779-571) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-800) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-506)

## Usage guidance

How designers choose and label a Segmented Control, and how developers should build it. Every example is the real component.

### Choose the number of options

Two to four options that are equally important and always visible.

#### Two options

A binary view or mode, such as List and Board.

If it is on or off, use a switch.

#### Three options

A few views, such as Day, Week and Month.

The most common case.

#### Four options

The practical maximum. Keep labels very short.

More than four? Use a Dropdown or Tabs.

### Choose the selection

Single switches the view. Multiple filters the content.

#### Single

Exactly one option is always selected. Changes the view or mode right away.

Like a radio group. Do not allow none selected.

#### Multiple

Each option toggles on its own. Use it for filters.

Show the check so the state is not only colour.

### Segment states

The options inside the control have their own states.

#### Default

Unselected and ready.

#### Hover

Pointer is over an unselected option.

#### Selected

The active option. Filled background and stronger text.

#### Selected + check

With Show check, used by Multiple selection.

#### Disabled

Not available. Say why nearby.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Short nouns of the same kind.

- **Don’t** Mixed, long labels do not fit.

- **Do** A view switcher with two to four options.

- **Don’t** Yes / No is a switch or checkbox, not a segmented control.

- **Do** Multiple selection shows checks.

- **Don’t** Same size is expected in one row. Do not mix sizes.

### Content and accessibility

Short parallel labels, and a control that works without a mouse.

#### Writing

- One word per option when you can. Two at most.
- Use the same kind of word: all nouns, or all adjectives.
- Sentence case, no full stop.
- Keep the order stable. Do not sort by selection.
- Do not mix actions and views in one control.

#### Accessibility

- Single: role radiogroup with role radio on each option, one tab stop.
- Multiple: a group of toggle buttons with aria-pressed.
- Arrow keys move between options. Space or Enter selects.
- Selected state must not depend on colour alone. Use the fill, weight and the check.
- Each option needs an accessible name. Icon-only options need an aria-label.
- SM options are 24 px high. Add padding or use MD on touch.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Size | size | "md" 42 px \| "sm" 34 px (container height) |
| Items | options | Array of 2 to 4 { value, label } |
| Selection | multiple | false: radiogroup. true: group of toggle buttons |
| Segment / Label | label | Visible text |
| Segment / Selected | value, selected | Controlled by the parent |
| Segment / Show check | showCheck | On by default for Multiple |
| Segment / State | no prop | Use :hover, :focus-visible and disabled |

#### Tokens and spacing

segmented/container/\*

background, border

segmented/item/\*

hover, selected/background, selected/hover, selected/disabled

segmented/text/\*

default, selected, disabled

Container

Radius 12 px, padding 4 px, gap 4 px

Segment

Radius 8 px, padding 14 px, gap 6 px. 32 px MD, 24 px SM

#### Known gaps

- Segment text passes 4.5:1 in the states measured. Selected segments are not measured here.
- Each control is built for 2 to 4 options. There is no scrolling or overflow behaviour.
- Icon-only segments are not defined.
- SM options are 24 px high, below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 24 | Control 12 + Segment 12 |
| Fills use tokens | 128 / 128 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 42 · 34 | MD 42 px, SM 34 px |

### Anatomy

A container that holds two to four equal options. One option (or more) is highlighted as selected.

#### Anatomy card

1

2

3

1

Option

A Segment instance. Its fill shows the selected option.

2

Label

Short noun. Inter Medium. Edit it inside each Segment.

3

Equal width options

Options share one height and sit in one row.

### Sizes

MD for forms and page headers. SM for toolbars and cards.

#### MD

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

#### SM

Height

34 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

13 Semi Bold

### Number of options

Two to four options. For more, use a Dropdown or Tabs.

#### Spec card

2

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

#### Spec card

3

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

#### Spec card

4

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

### Selection

Single picks one option, like a radio group. Multiple lets users turn options on and off.

#### Single

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

#### Multiple

Height

42 px

Padding

4 px

Gap

4 px

Radius

12 px

Font

14 Semi Bold

### Segment states and contrast

The Segment inside the control, unselected. Text needs 4.5:1 on its background.

#### Default

Text

14.68:1  Pass

#### Hover

Text

13.34:1  Pass

#### Disabled

Text

Exempt

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### segmented/container

background · border

segmented/item

selected/background · hover · selected/hover · selected/disabled

segmented/text

selected · default · disabled
