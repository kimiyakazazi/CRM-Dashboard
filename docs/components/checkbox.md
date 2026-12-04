# Checkbox

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=703-1574) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1184-1056) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1184-769)

## Usage guidance

How designers choose and place a Checkbox, and how developers should build it. Every example is the real component.

### Choose the value

A checkbox is a yes-or-no choice that applies when the form is saved.

#### Unchecked

Off. The default for options the user must opt in to.

Opt-in is better than pre-checked for consent.

#### Checked

On. The tick uses the brand colour.

Use it for options that are on by default only when that is safe.

#### Indeterminate

A parent whose children are partly selected.

Clicking it selects all children. It is a state, not a choice.

### Choose a size and label position

Keep one size and one label position inside a list.

#### MD

24 px

Forms, dialogs, settings.

Default choice. Click area includes the label.

#### SM

16 px

Dense tables and filter lists.

Small hit area. Keep the label clickable.

#### No label

None

Table row selection, where the row is the label.

Add an accessible name, such as “Select Jane Cooper”.

### States

Five states exist for every size. Disabled needs an explanation nearby.

#### Default

Ready to use.

#### Hover

Pointer is over the box or label.

#### Pressed

While it is clicked or tapped.

#### Focus

Keyboard focus. A ring outside the box. Never remove it.

#### Disabled

Cannot be changed. Say why nearby.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Label describes what turns on.

- **Don’t** Negative wording makes a double negative.

- **Do** Right-aligned labels everywhere in a list.

- **Don’t** Mixed label sides in one list.

- **Do** Parent shows partial selection.

- **Don’t** Parent shows unchecked while some children are on.

- **Do** Short, specific label.

- **Don’t** Long label that wraps and hides the choice.

### Content and accessibility

Write labels that read as a statement the user agrees with, and keep the control usable by keyboard.

#### Writing

- Write the label as the thing that will be on: Send weekly reports.
- Positive wording. Avoid “Do not…” and “Disable…”.
- Sentence case, no full stop, one line when possible.
- For groups, add a heading above the list (a legend).
- Use a switch, not a checkbox, for settings that apply instantly.

#### Accessibility

- Use a native &lt;input type="checkbox"&gt; and a linked &lt;label&gt;.
- The box is 24 px and 16 px. Make the whole label clickable to reach 44 px.
- Indeterminate is set in JS (aria-checked="mixed"); it is not an HTML attribute.
- Keep the focus ring visible. Space toggles the box.
- Do not rely on colour alone. The tick and dash carry the meaning.
- Group related boxes in a fieldset with a legend.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Checked | checked | boolean |
| Indeterminate | indeterminate | boolean. Sets aria-checked="mixed"; overrides checked in the UI |
| Label | label or children | Visible text. Add aria-label when the label is None |
| Size | size | "md" 24 px \| "sm" 16 px |
| State | no prop | Use :hover, :active, :focus-visible and disabled |
| Label Position | labelPosition | "right" \| "left" \| none |

#### Tokens and spacing

checkbox/background/\*

default, hover, pressed

checkbox/border/\*

default, hover, pressed

checkbox/checked/\*

default, hover, pressed. Fill when selected

checkbox/icon

Tick and dash colour

checkbox/focus/ring

Focus ring

checkbox/label/\*

default, disabled

checkbox/disabled/\*

background, border, checked

#### Known gaps

- The Box border is 1.47:1 in Default and Focus, and 2.54:1 in Hover, below 3:1. Pressed and the checked fill pass.
- SM (16 px) is far below the 44 px touch target. Always make the label part of the click area.
- No error or required state yet.
- Radius and sizes come from the set. There is no custom size.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 30 | 2 sizes × 5 states × 3 label positions |
| Fills use tokens | 240 / 240 | No hard-coded colours |
| Contrast | 3 issues | Text 4.5:1, borders 3:1 |
| Component height (px) | 24 · 16 | Box is 24 px (MD) and 16 px (SM) |

### Anatomy

A box, a tick or dash when selected, an optional label on either side, and a focus ring.

#### Anatomy card

1

2

3

4

1

Box

Border and fill change with state. Tokens: checkbox/border/\*, checkbox/background/\*.

2

Tick

Shown when Checked. Colour: checkbox/icon on checkbox/checked/\*.

3

Label

Optional. Clicking it toggles the box. Can sit on the right or the left.

4

Focus ring

Visible only with keyboard focus (State = Focus). Token: checkbox/focus/ring.

### Sizes

MD is the default. SM fits dense tables and lists.

#### MD

Height

24 px

Padding

0 px

Gap

0 px

Radius

6 px

#### SM

Height

16 px

Padding

0 px

Gap

0 px

Radius

2 px

### Label position

Right is the default. None is for table cells where the row is the label.

#### None

Height

24 px

Padding

0 px

Gap

0 px

Radius

6 px

#### Right

Height

24 px

Padding

0 px

Gap

0 px

Radius

6 px

#### Left

Height

24 px

Padding

0 px

Gap

0 px

Radius

6 px

### States and contrast

Shown checked. Text needs 4.5:1, the box edge 3:1. Disabled is exempt.

#### Default

Text

14.68:1  Pass

Border

1.47:1  Fail

#### Hover

Text

14.68:1  Pass

Border

2.54:1  Fail

#### Pressed

Text

14.68:1  Pass

Border

4.83:1  Pass

#### Focus

Text

14.68:1  Pass

Border

1.47:1  Fail

#### Disabled

Text

Exempt

Border

Exempt

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### checkbox/background

default · hover · pressed

checkbox/border

default · hover · pressed

checkbox/checked

default · hover · pressed

checkbox

icon

checkbox/focus

ring

checkbox/label

default · disabled

checkbox/disabled

background · border · checked
