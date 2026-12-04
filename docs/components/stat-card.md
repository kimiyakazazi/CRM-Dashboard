# Stat Card

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=575-927) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-1276) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-692)

## Usage guidance

How designers fill a Stat Card, and how developers should build it. Every example is the real component.

### Choose the delta

The delta colour says whether the change is good, bad or neutral for the business.

#### Positive

The change is good. For example, more new leads.

Down can be positive too, such as fewer overdue tasks.

#### Negative

The change is bad. For example, fewer won deals.

Say clearly what dropped.

#### Neutral

No meaningful change, or no judgement.

Use when the number is informational.

### Choose the trend and sparkline

The sparkline shows shape, not exact values. Remove it if there is no real series.

#### Up

The series rose over the period.

#### Down

The series fell over the period.

#### Flat

No clear direction.

#### Wave

Up and down with no single direction.

#### No sparkline

Turn off Show sparkline when there is no series.

### States

Hover means the card is clickable. Do not use it on cards that are not.

#### Default

At rest.

#### Hover

Pointer is over a card that opens details.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** A short label and one number.

- **Don’t** A long label and a long value crowd the card.

- **Do** Delta colour follows the business meaning.

- **Don’t** Red because the number went down, even though it is good.

### Content and accessibility

Make the number easy to read and understand without colour.

#### Writing

- Label: two to four words naming the measure, in sentence case.
- Value: one number. Use compact units (12k, €4.2M), keep the unit visible.
- Delta: include the sign and the unit, such as +6 or −3%.
- Context: always say what it is compared with.
- Keep the same period across a row of cards.

#### Accessibility

- The delta has a sign and an icon. Never rely on the colour only.
- Read order: label, value, delta, context. Put them in one text block.
- The sparkline is decorative. Hide it from screen readers or give a text summary.
- A clickable card is a link or a button with a name that includes the label.
- Check text contrast on the pill in each delta colour.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Label, Value | label, value | Strings. Format numbers in code |
| Delta (text) | delta | Signed string, such as +6 or −3% |
| Delta (variant) | tone | "positive" \| "negative" \| "neutral". Not the sign |
| Trend | trend | "up" \| "down" \| "flat" \| "wave". Derive from the series |
| Context | context | The comparison period |
| Swap icon | icon | Component for the icon chip |
| Show sparkline | series | Pass a series to show it. Hide when empty |
| State | no prop | Hover only for clickable cards |

#### Tokens and spacing

Card surface

White with border and radius. See the Tokens section in Visual verification

Delta pill

Success, error and neutral colours from the status tokens

Spacing

Padding 24 px. Value row and delta row sit 12 px apart

Icon chip

32 px with an 18 px icon

#### Known gaps

- The lowest text contrast on the card passes 4.5:1 in both states.
- No loading, empty or error state.
- The sparkline is a drawing. Real charts need data, a scale and a text alternative.
- The card width is fixed at 272 px. Let it fill a grid cell in code.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 24 | 2 states × 3 deltas × 4 trends |
| Fills use tokens | 484 / 484 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 172 | Card is 172 px high |

### Anatomy

An icon chip, a label, a large value with an optional sparkline, and a delta with its context.

#### Anatomy card

1

2

3

4

5

6

1

Icon chip

Swap it with the Swap icon property.

2

Label

What is measured. Two to four words.

3

Value

The one number that matters. Large and bold.

4

Sparkline (optional)

Shape of the trend. Turn off with Show sparkline.

5

Delta

Change since the comparison period, with a trend icon.

6

Context

The comparison, such as vs. yesterday.

### Delta

Positive, negative or neutral changes the pill colour.

#### Positive

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

#### Negative

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

#### Neutral

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

### Trend

The sparkline shape: up, down, flat or wave.

#### Up

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

#### Down

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

#### Flat

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

#### Wave

Height

172 px

Padding

24 / 20 px

Gap

16 px

Radius

16 px

Font

13 Medium

Icon

18 px

### States and contrast

Each number is the lowest text contrast on the card. Text needs 4.5:1.

#### Default

Text

6.49:1  Pass

#### Hover

Text

6.49:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Surface/primary

default

Border

secondary · brand

Surface/secondary

default

Icon

primary · secondary

Text

secondary · primary · success · error

Surface

success · error
