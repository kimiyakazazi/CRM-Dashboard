# Search Bar

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=756-1388) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1184-1989) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1184-1811)

## Usage guidance

How designers place and word a Search Bar, and how developers should build it. Every example is the real component.

### Choose the content

One search bar per area. Say what it searches.

#### With shortcut

The default on desktop. The hint teaches power users the key.

Show the shortcut only if it is wired up.

#### Without shortcut

Use it on touch layouts or where no shortcut exists.

Turn off Show shortcut.

#### Scoped placeholder

Name what is searched when the bar searches one thing.

Search contacts, not just Search.

#### Disabled

Search is not available yet, for example while data loads.

Prefer a loading state when you can.

### States

Four states. Focus must always be visible.

#### Default

Ready for input. Shows the placeholder.

#### Hover

Pointer is over the bar. The border darkens.

#### Focus

The user is typing. A dark border. Never remove it.

#### Disabled

Not available. Do not use it to hide the feature.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** Placeholder names what can be searched.

- **Don’t** Placeholder is an instruction with no scope.

- **Do** Shortcut hint that really works.

- **Don’t** Long shortcut that looks like a button.

- **Do** One search bar for the area.

- **Don’t** Two search bars side by side compete.

### Content and accessibility

Say what is searchable and make the search reachable without a mouse.

#### Writing

- Placeholder: start with Search and name the things, such as Search customers, deals or notes.
- Keep it under about 40 characters so it does not truncate.
- Show results while typing, or on Enter, and say which.
- Show a clear empty-result message with a way forward.
- Do not translate the shortcut keys into words.

#### Accessibility

- Use &lt;input type="search"&gt; inside a landmark with role="search".
- Give it an accessible name. The placeholder alone is not a name.
- Announce the number of results to screen readers.
- The shortcut must not clash with browser or screen-reader keys.
- Keep the focus border visible.
- Add a clear button once text is entered.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| State | no prop | Use :hover, :focus-within and disabled |
| Icon | icon | Search icon by default |
| Placeholder | placeholder | Also set aria-label |
| Show shortcut | shortcut | Render the hint only when a shortcut is set |
| Shortcut | shortcut | Text such as ⌘K |

#### Tokens and spacing

field/background/\*

default, disabled

field/border/\*

default, hover, focused

field/icon/default

Icon colour

field/text/\*

placeholder, disabled

Shortcut chip

Surface/secondary fill with Text/secondary and Border/secondary

Field radius

12 px. Height 40 px

#### Known gaps

- Default border is 1.47:1 and Hover is 2.54:1 against white, below the 3:1 WCAG asks for. Focus passes.
- No clear button, loading or result-count state in this component.
- Only one width (440 px). Let the field fill its container in code.
- The 40 px height is below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 4 | 4 states |
| Fills use tokens | 32 / 32 | No hard-coded colours |
| Contrast | 2 issues | Text 4.5:1, borders 3:1 |
| Component height (px) | 40 | Field is 40 px |

### Anatomy

A search icon, a placeholder or typed query, and an optional keyboard shortcut hint.

#### Anatomy card

1

2

3

1

Search icon

Swap it with the Icon property. Keeps the same size in every state.

2

Placeholder

Says what can be searched. Becomes the typed query on focus.

3

Shortcut hint

Optional. Turn it off with Show shortcut. Edit the keys with Shortcut.

### States and contrast

Each number is the contrast ratio. Text needs 4.5:1, the field edge 3:1. Disabled is exempt.

#### Default

Text

4.83:1  Pass

Border

1.47:1  Fail

#### Hover

Text

4.83:1  Pass

Border

2.54:1  Fail

#### Focus

Text

4.83:1  Pass

Border

9.46:1  Pass

#### Disabled

Text

Exempt

Border

Exempt

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### field/background

default · disabled

field/border

default · hover · focused

Icon

primary

field/icon

default

field/text

placeholder · disabled

Surface/secondary

default

Text

secondary

Border

secondary
