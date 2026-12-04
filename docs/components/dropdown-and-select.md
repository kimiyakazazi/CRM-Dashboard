# Dropdown & Select

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=652-6353) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1183-1008) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1183-581)

## Usage guidance

How designers choose and fill a Dropdown, and how developers should build it. Every example is the real component.

### Choose a size

Pick by the density of the screen. Keep one size inside a form.

#### Large

44 px

Forms, dialogs, drawers and sign-in.

Default choice. Meets the 44 px touch target.

#### Medium

36 px

Filters, toolbars and dense forms.

Good for desktop. Give touch screens more room.

#### Small

28 px

Inline editing in tables and compact lists.

Below 44 px. Use only in pointer-driven, dense UI.

### Build the field

Start with a label and a clear placeholder. Add only what the task needs.

#### Label and placeholder

The default. The placeholder starts with a verb, such as “Select a service”.

The label stays visible after the user picks an option.

#### With helper text

Use it for a rule or a hint before the user chooses.

Keep it to one short line.

#### With an icon

A left icon hints at the kind of value, such as a person for an owner.

The icon supports the label. It never replaces it.

#### Optional field

Mark the exception, not the rule. Only optional fields say so.

Do not use an asterisk and “Optional” together.

### States

Five states exist for every size. Open shows the option list.

#### Closed

Ready to use. Shows the placeholder or the chosen option.

#### Hover

Pointer is over the field. The border darkens.

#### Open

The list is showing. Arrow keys move, Enter picks, Esc closes.

#### Error

Nothing valid was chosen. Red border and a message that says what to do.

#### Disabled

Not available. Say why in the helper text or nearby.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Placeholder that tells the action.

- **Don’t** Placeholder that gives no hint.

- **Do** Visible label above the field.

- **Don’t** No label. The placeholder disappears after choosing.

- **Do** Error message says how to fix it.

- **Don’t** Vague error that does not help.

- **Do** One size inside a form.

- **Don’t** Mixed sizes in one row look misaligned.

### Content and accessibility

Write options users understand and keep the list usable by keyboard and screen reader.

#### Writing

- Label: a short noun in sentence case, such as Owner or Deal stage.
- Placeholder: starts with a verb, such as Select an owner.
- Options: short, sentence case, no full stop, same grammar.
- Order options by how often people pick them, or alphabetically. Never at random.
- For more than about 12 options, add search or use a different pattern.

#### Accessibility

- Use a real &lt;label&gt; linked to the control. A placeholder is not a label.
- Role combobox or listbox with aria-expanded and aria-controls.
- Keyboard: Enter or Space opens, arrows move, Enter picks, Esc closes and returns focus.
- Mark the selected option with a check, not colour alone.
- Do not show an error with colour alone. Keep the message.
- Keep the open list inside the screen; flip it above the field if needed.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| State | no prop | Use :hover, disabled, aria-expanded for Open and aria-invalid for Error. |
| Size | size | "lg" 44 \| "md" 36 \| "sm" 28 |
| Label, Optional | label, optional | Optional adds “(Optional)” after the label |
| Icon, Icon instance | leadingIcon | Icon instance chooses the icon |
| Placeholder | placeholder | Shown until an option is chosen |
| Helper text, message | helperText, errorText | Error replaces the helper text |
| Options (slot) | options | List of { value, label }. Four sample options are shown in Open. |

#### Tokens and spacing

Field radius, padding, gap

Same as Text Field: 12 px radius, 12 px padding on Large and Medium, 8 px on Small

field/text/\*

label, helper, placeholder, error, disabled

field/border/\*

default, hover, focused, error

field/background/\*

default, disabled

Option list

White surface with a border and shadow. Selected option uses a check.

#### Known gaps

- The Closed border is 1.47:1 and Hover is 2.54:1 against white, below the 3:1 WCAG asks for. Open uses the same border.
- No multi-select, search, grouped options, empty or loading state.
- The set shows four sample options. Real lists need scrolling and a max height.
- Medium (36 px) and Small (28 px) are below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 15 | 5 states × 3 sizes |
| Fills use tokens | 216 / 216 | No hard-coded colours |
| Contrast | 3 issues | Text 4.5:1, borders 3:1 |
| Component height (px) | 44 · 36 · 28 | Field is 44 · 36 · 28 |

### Anatomy

Label, a field with optional icon, placeholder and chevron, a list of options, and helper text.

#### Anatomy card

1

2

3

4

5

6

1

Label

Inter Medium. Optional adds “(Optional)” after it.

2

Field

Fill, border and radius. They change with state.

3

Icon (optional)

Hints at what the user picks. Swap it with the Icon instance property.

4

Placeholder / value

Shows the prompt, then the chosen option.

5

Chevron

Tells the user this opens a list. Always visible.

6

Helper text

Optional hint. Becomes the error message in Error.

### Sizes

Pick by the density of the surrounding UI. The height is the field, not the label.

#### Large

Height

44 px

Padding

14 px

Gap

10 px

Radius

12 px

Font

14 Medium

Icon

20 px

#### Medium

Height

36 px

Padding

12 px

Gap

10 px

Radius

12 px

Font

14 Medium

Icon

18 px

#### Small

Height

28 px

Padding

10 px

Gap

10 px

Radius

12 px

Font

14 Medium

Icon

16 px

### States and contrast

Each number is the contrast ratio. Text needs 4.5:1, borders 3:1. Disabled is exempt.

#### Closed

Text

4.83:1  Pass

Border

1.47:1  Fail

#### Hover

Text

4.83:1  Pass

Border

2.54:1  Fail

#### Open

Text

4.83:1  Pass

Border

1.47:1  Fail

#### Error

Text

4.83:1  Pass

Border

3.76:1  Pass

#### Disabled

Text

Exempt

Border

Exempt

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### field/text

label · helper · placeholder · input · error · disabled

field/background

default · disabled

field/border

default · hover · focused · error

Icon

primary

field/icon

default

nav-item/background

hover

Border

secondary
