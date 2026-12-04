# Button

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=385-1153) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1161-1600) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1160-1600)

## Usage guidance

How designers choose and place a Button, and how developers should build it. Every example is the real component.

### Choose a style

Hierarchy comes from the style. Use the least emphasis that still works.

#### Primary

The main action of a view or form.

One per view or section. Never two side by side.

#### Secondary

Supporting or alternative actions.

Can repeat. Put it before the Primary in a footer.

#### Ghost

Low emphasis and repeated actions: row actions, toolbars, icon buttons.

Icon-only needs a tooltip and an accessible name.

#### Destructive

Actions that delete data or cannot be undone.

Always confirm. Keep Cancel next to it.

### Choose a size

Pick the size by the density of the surrounding UI, not by how important the action is.

#### MD

44 px

Forms, dialogs, page headers, empty states.

Default choice. Meets the 44 px touch target.

#### SM

36 px

Toolbars, table rows, cards, drawer footers, pagination.

Good for desktop. Leave room around it on touch screens.

#### Tiny

28 px

Dense lists and inline presets, such as Today or Tomorrow in the date picker.

Below 44 px. Use only in pointer-driven, dense UI.

### Icons

Icons support the label. They replace it only when the icon is universally understood.

#### None

The label is clear on its own.

e.g. Save changes

#### Left

An icon reinforces the action.

e.g. Add contact

#### Right

The action opens something or moves forward.

e.g. Next, Open menu

#### Only

Familiar icon, tight space. Needs a tooltip and accessible name.

e.g. Close, Edit, More

### States

Every state exists for every style, size and icon layout.

#### Default

Ready to use.

#### Hover

Pointer is over it. Show a pointer cursor.

#### Pressed

While it is clicked or tapped.

#### Focus

Keyboard focus. A 2 px ring outside. Never remove it.

#### Disabled

Not clickable. Prefer to explain the problem near the button.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** One Primary per section. Use Secondary for the alternative.

- **Don’t** Two Primary buttons compete for attention.

- **Do** Short, verb-first labels that say what happens.

- **Don’t** Long or vague labels. Do not write “Click here”.

- **Do** Destructive for deleting, with Cancel next to it.

- **Don’t** Primary for a destructive action looks safe.

- **Do** Icon-only for a familiar icon, with a tooltip and aria-label.

- **Don’t** Icon-only with an unclear icon and no tooltip.

### Content and accessibility

Write labels that explain the result, and keep every state usable by keyboard and screen reader.

#### Writing the label

- Start with a verb: Save changes, Add contact.
- Describe the result, not the mechanism: Save changes, not Submit.
- Sentence case, no full stop, three words or fewer.
- Never write “Click here” or “Please”.
- Keep the same label for the same action everywhere.

#### Accessibility

- Text and icons need 4.5:1 contrast. All styles and states pass, including Destructive Hover (5.9:1).
- Keep the Focus ring visible for keyboard users.
- Icon-only buttons need an accessible name and a tooltip.
- Use a real &lt;button&gt;. Navigation should be a link styled as a button.
- Do not rely on a disabled button alone to explain a problem.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Style | variant | "primary" \| "secondary" \| "ghost" \| "destructive" |
| Size | size | "md" 44 \| "sm" 36 \| "xs" 28 (Tiny) |
| State | no prop | Use :hover, :active, :focus-visible and disabled |
| Icon | leadingIcon, trailingIcon, iconOnly | Only makes aria-label required |
| Label | children | Hidden when iconOnly |
| Swap icon | icon | Component for the icon slot |

#### Tokens

button/Radius

12 px, all sizes

Padding/MD · LG

MD: 12 / 16 px

Padding/SM · MD

SM: 8 / 12 px

Spacing/1\_5 · Padding/SM

Tiny: 6 / 8 px

Gap/XS · Spacing/1

6 px MD and SM, 4 px Tiny

button/Focus/ring

2 px outside; ring-destructive for Destructive

button/Filled/primary/\*

Primary fill and text

button/Outline/secondary/brand/\*

Secondary and Ghost text, Secondary border

button/Outline/destructive/\*

Destructive colours

button/Disabled/\*

Shared by every style

#### Known gaps

- No Loading state yet. Add one before using Button for actions that wait on a server.
- SM (36 px) and Tiny (28 px) are below the 44 px touch target.
- The older “button” component set at the right of this page is deprecated. Use this set.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 240 | All 4 × 3 × 5 × 4 combinations exist |
| Fills use tokens | 660 / 660 | No hard-coded colours |
| Contrast | 1 issue |  |
| Touch target (px) | 44 · 36 · 28 | Only MD reaches 44 px |

### Anatomy

Container, optional icon and label. Icon Right mirrors the same slot.

#### Anatomy card

1

2

3

1

Container

Fill, border and radius change with style and state. Radius token: button/Radius.

2

Icon (optional)

20 / 16 / 14 px in MD / SM / Tiny. Replace it with the Swap icon property.

3

Label

Inter Medium, 16 / 14 / 12 px. Hidden when Icon is Only.

### Sizes

Spacing and type scale for each size.

#### MD

44 px high

Padding

12 / 16 px

Gap

6 px

Radius

12 px

Font

16 Medium

Icon

20 px

#### SM

36 px high

Padding

8 / 12 px

Gap

6 px

Radius

12 px

Font

14 Medium

Icon

16 px

#### Tiny

28 px high

Padding

6 / 8 px

Gap

4 px

Radius

12 px

Font

12 Medium

Icon

14 px

### Icon layouts

Four layouts in every size.

#### None

MD

SM

Tiny

Left

MD

SM

Tiny

Right

MD

SM

Tiny

Only

MD

SM

Tiny

### Colour and contrast

Medium size. The number is the contrast of text and icon on the button background; 4.5:1 is the target.

#### Default

| Style | Default | Hover | Pressed | Focus | Disabled |
| --- | --- | --- | --- | --- | --- |
| Primary | 5.93:1 Pass | 7.56:1 Pass | 9.46:1 Pass | 5.93:1 Pass | Exempt |
| Secondary | 9.46:1 Pass | 11.78:1 Pass | 13.88:1 Pass | 9.46:1 Pass | Exempt |
| Ghost | 9.46:1 Pass | 11.78:1 Pass | 13.88:1 Pass | 9.46:1 Pass | Exempt |
| Destructive | 4.83:1 Pass | 5.91:1 Pass | 5.30:1 Pass | 4.83:1 Pass | Exempt |

### Tokens

The tokens each style uses. Names are shown without the button/ prefix.

#### Primary

Filled/primary/background/default · hover · pressed
Filled/primary/text-icon

Secondary

Outline/secondary/brand/default · hover · pressed
(text and border use the same token)

Ghost

Ghost/text-icon · /hover · /pressed

Destructive

Outline/destructive/background/default · hover · pressed
Outline/destructive/border/default
Outline/destructive/text-icon/default · pressed

Disabled

Disabled/background · Disabled/border · Disabled/text-icon

Focus

Focus/ring · Focus/ring-destructive (2 px, outside)

Shape and space

button/Radius (12) · Padding/SM, MD, LG · Gap/XS · Spacing/1, 1\_5

Every style passes 4.5:1 in every state (Disabled is exempt). Destructive Hover uses the dedicated hover token, #b91c1c on #fef2f2.
