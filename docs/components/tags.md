# Tags

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=408-1157) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1185-967) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1185-686)

## Usage guidance

How designers pick and word a Tag, and how developers should build it. Every example is the real component.

### Choose a colour

Colour carries the meaning. Pick by what the status means, not by taste.

#### Neutral

No judgement: a category, a type or a draft.

The default when unsure.

#### Success

Done, active, paid, won.

Use only for a positive outcome.

#### Warning

Needs attention soon, pending, at risk.

Something the user can still fix.

#### Error

Failed, overdue, blocked, lost.

Reserve it for real problems.

#### Info

New, informational, in progress.

Neutral news that is not good or bad.

### Choose a style

Use one style across a list.

#### Filled

The default. Strongest, reads well on white and grey.

Use for statuses people scan for.

#### Outlined

Lighter. Use on busy or coloured surfaces.

Less eye-catching in long lists.

#### Dot

A small coloured dot with neutral text. Best in dense tables.

The dot is decoration. The text carries the meaning.

### Choose a type and size

Keep one size inside a list.

#### Default

Text only. Use it for most statuses.

#### Icon

Adds a leading icon when the icon speeds up scanning.

#### Action

Can be interacted with, for example to remove a filter.

#### MD

28 px

Cards, drawers and headings.

#### SM

24 px

Dense tables and lists.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** One or two words, status first.

- **Don’t** A sentence does not fit a tag.

- **Do** Colour matches the meaning.

- **Don’t** Colour contradicts the word.

- **Do** One style across the list.

- **Don’t** Mixed styles in one list look random.

### Content and accessibility

Short words that stand on their own, and meaning that never depends on colour.

#### Writing

- One or two words. Sentence case, no full stop.
- Name the status, not the action: Overdue, not Pay now.
- Use the same word for the same status everywhere.
- Do not use a tag for a button. Use a Button.
- Limit a row to two or three tags.

#### Accessibility

- The text must carry the meaning. Colour only adds to it.
- Text needs 4.5:1 on its fill. See the contrast check in verification.
- A static tag is not focusable. An Action tag is a button with an accessible name, such as “Remove Overdue”.
- The Dot is decorative. Hide it from screen readers.
- Do not show a status only through icon or colour.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Text | children | Short label, no markup |
| Type | icon, onRemove | Default has none. Icon sets icon. Action makes the tag interactive |
| Style | appearance | "filled" \| "outlined" \| "dot" |
| Color | tone | "neutral" \| "success" \| "warning" \| "error" \| "info" |
| Size | size | "md" 28 px \| "sm" 24 px |
| Swap icon | icon | Component for the leading icon |

#### Tokens and spacing

tag/{tone}/background

Fill for Filled and Outlined

tag/{tone}/text

Text and icon colour

tag/{tone}/border

Outlined border

tag/{tone}/dot

Dot colour

Text/primary

Text colour in the Dot style

Shape

Pill, radius 999. Padding 10 px, gap 6 px

#### Known gaps

- Filled tags pass 4.5:1 for every colour. Outlined and Dot are not measured here.
- No close or loading state is defined for the Action type.
- Tags are not truncated in the set. Long text needs a max width and a tooltip in code.
- SM (24 px) and MD (28 px) are not touch targets. Action tags need extra hit area.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 90 | 3 types × 3 styles × 5 colours × 2 sizes |
| Fills use tokens | 330 / 330 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 28 · 24 | MD 28 px, SM 24 px |

### Anatomy

A pill with an optional icon or dot and a short text. Colour and style show the meaning.

#### Anatomy card

1

2

1

Icon (optional)

Type = Icon shows it. Swap it with the Swap icon property.

2

Text

Inter Medium. One or two words. Edit it with the Text property.

### Styles

Filled is the default. Outlined is lighter. Dot keeps the text neutral and colours only the dot.

#### Filled

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

#### Outlined

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

#### Dot

Height

28 px

Padding

4 px

Gap

6 px

Radius

999 px

Font

14 Medium

### Sizes

MD for cards and drawers. SM for dense tables and lists.

#### MD

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

#### SM

Height

24 px

Padding

8 px

Gap

4 px

Radius

999 px

Font

12 Medium

### Types

Default is text only. Icon adds a leading icon. Action adds an interactive element.

#### Default

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

#### Icon

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

Icon

14 px

#### Action

Height

28 px

Padding

10 px

Gap

6 px

Radius

999 px

Font

14 Medium

Icon

19 px

### Colours and contrast

Filled, MD. Each number is the text contrast on the tag fill. Text needs 4.5:1.

#### Neutral

Text

13.34:1  Pass

#### Success

Text

6.49:1  Pass

#### Warning

Text

6.38:1  Pass

#### Error

Text

6.80:1  Pass

#### Info

Text

7.15:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### tag/neutral

background · text · border · dot

tag/success

background · text · border · dot

tag/warning

background · text · border · dot

tag/error

background · text · border · dot

tag/info

background · text · border · dot

Text

primary

Icon

primary
