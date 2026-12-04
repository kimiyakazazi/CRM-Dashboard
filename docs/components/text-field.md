# Text Field

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=437-1081) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1167-805) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1165-560)

## Usage guidance

How designers choose and fill a Text Field, and how developers should build it. Every example is the real component.

### Choose a size

Pick by the density of the screen. Keep one size inside a form.

#### Large

44 px

Forms, dialogs, sign-in, drawers.

Default choice. Meets the 44 px touch target.

#### Medium

36 px

Filters, toolbars, table headers, dense forms.

Good for desktop. Give touch screens more room.

#### Small

28 px

Inline editing in tables and compact lists.

Below 44 px. Use only for pointer-driven, dense UI.

### Build the field

Start with a label. Add only the parts the task needs.

#### Label and helper

Default for most inputs. The helper states the format or limit before the user makes a mistake.

Name the format: “Use your work email”.

#### Optional field

Mark the exception, not the rule. Most fields are required, so only the optional ones say so.

Never use an asterisk and “Optional” together.

#### With icons

A left icon hints at the content, a right icon shows status or an action.

Icons support the label. They never replace it.

#### With add-ons

Fixed text that the user should not type, such as https:// or .com.

Keep add-ons short, two or three words at most.

### States

Six states exist for every size. Disabled and Error need an explanation nearby.

#### Default

Ready for input. Shows the placeholder.

#### Hover

Pointer is over the field. The border darkens.

#### Focused

Keyboard or click focus. A 2 px dark border. Never remove it.

#### Error

Validation failed. Red border and a message that says how to fix it.

#### Disabled

Not editable and not focusable. Say why in the helper or nearby.

#### Pressed

While the pointer is down on the field. Lasts a moment.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Keep a visible label above the field.

- **Don’t** Placeholder as the only label. It disappears when typing.

- **Do** Say what is wrong and how to fix it.

- **Don’t** Vague message that does not help.

- **Do** Always show a message with the red border.

- **Don’t** Red border only. Colour alone is not enough.

- **Do** One size inside a form.

- **Don’t** Mixed sizes in one row look misaligned.

### Content and accessibility

Write labels users understand and keep every state usable by keyboard and screen reader.

#### Writing

- Label: a short noun, sentence case, no colon. Email, not Enter your email address:.
- Placeholder: an example of the value, such as name@company.com. Never an instruction.
- Helper: the format or limit, before any error happens.
- Error: what is wrong and how to fix it. Do not blame the user.
- Use the same label for the same field everywhere.

#### Accessibility

- Use a real &lt;label&gt; linked to the input. A placeholder is not a label.
- Label, input and helper text pass 4.5:1 in every state. The placeholder is 4.83:1.
- Default and Hover borders are below 3:1. Fix it for strict WCAG (see Known gaps).
- Tell screen readers about errors: aria-invalid and aria-describedby.
- Do not show an error with colour alone. Keep the message and the icon.
- For read-only values that users must copy, use read-only, not Disabled.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| State | no prop | Use :hover, :focus-visible, :active and disabled. Error is aria-invalid + error message. |
| Size | size | "lg" 44 \| "md" 36 \| "sm" 28 |
| Label, Optional | label, optional | Optional adds “(Optional)” after the label |
| Icon left / right | leadingIcon, trailingIcon | Pick left-icon and Pick right-icon choose the icon |
| Add-on left / right | prefix, suffix | Fixed text such as https:// or .com |
| Input text | value, placeholder | Placeholder is shown when empty |
| Helper text, message | helperText, errorText | Error replaces the helper text |

#### Tokens and spacing

Field radius

12 px, all sizes

Padding inside the field

12 px Large and Medium, 8 px Small

Gap in the field

8 px Large, 6 px Medium, 4 px Small

Gap label to field to helper

6 px

Border

1 px. Focused uses 2 px

field/text/\*

label, helper, input, placeholder, error, disabled

field/border/\*

default, hover, focused, error, pressed

field/background/\*

default, disabled, pressed

field/icon/default

Icon colour. Error uses field/border/error

field/addon/background

Add-on fill

#### Known gaps

- Default border is 1.47:1 and Hover is 2.54:1 against white. WCAG 1.4.11 asks for 3:1 for the field edge.
- No Read-only, Success or Loading state, and no multi-line (textarea) variant.
- The set is fixed at 320 px wide. In code, let the field fill its container.
- Medium (36 px) and Small (28 px) are below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 18 | 6 states × 3 sizes |
| Fills use tokens | 342 / 342 | No hard-coded colours |
| Contrast | 2 issues | Text 4.5:1, borders 3:1 |
| Field height (px) | 44 · 36 · 28 | Only Large reaches 44 px |

### Anatomy

Label, field with optional icons and add-ons, and helper text. Every part can be turned off.

#### Anatomy card

1

2

3

4

5

6

1

Label

Inter Medium. Optional adds “(Optional)” after it. Token: field/text/label.

2

Field

Fill, border and radius. Border and fill change with state.

3

Left icon

Optional. Swap it with the Pick left-icon property.

4

Input text

Placeholder in Default and Hover, typed text in other states.

5

Right icon

Optional. Turns red in Error.

6

Helper text

Optional hint. Becomes the error message in Error.

### Sizes

Pick by the density of the surrounding UI. The height is the field, not the label.

#### Large

44 px high

Padding

12 / 12 px

Gap

8 px

Radius

12 px

Input font

16 Regular

Icon

20 px

Label to field

6 px

#### Medium

36 px high

Padding

12 / 12 px

Gap

6 px

Radius

12 px

Input font

14 Regular

Icon

16 px

Label to field

6 px

#### Small

28 px high

Padding

8 / 8 px

Gap

4 px

Radius

12 px

Input font

12 Regular

Icon

14 px

Label to field

6 px

### States and contrast

Large size. Each number is the contrast ratio. Text needs 4.5:1, borders 3:1. Disabled is exempt.

#### Default

Label

14.68:1  Pass

Input

4.83:1  Pass

Helper

7.56:1  Pass

Border

1.47:1  Fail

#### Hover

Label

14.68:1  Pass

Input

4.83:1  Pass

Helper

7.56:1  Pass

Border

2.54:1  Fail

#### Focused

Label

14.68:1  Pass

Input

14.68:1  Pass

Helper

7.56:1  Pass

Border

9.46:1  Pass

#### Error

Label

14.68:1  Pass

Input

14.68:1  Pass

Helper

8.31:1  Pass

Border

3.76:1  Pass

#### Disabled

Label

Exempt

Input

Exempt

Helper

Exempt

Border

Exempt

#### Pressed

Label

14.68:1  Pass

Input

14.05:1  Pass

Helper

7.56:1  Pass

Border

4.83:1  Pass

### Tokens

The tokens the field uses. Names are shown without the field/ prefix.

#### Text

label · helper · placeholder · input · error · disabled

Background

default · disabled · pressed

Border

default · hover · focused · error · pressed

Addon

background

Icon

default · primary (semantic Icon/primary)

Known: the Default border (#d1d5db) is below 3:1 against white. Hover (#9ca3af) is also below. Pressed, Focused and Error pass.
