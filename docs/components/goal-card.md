# Goal Card

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-1908) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-2185) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-1909)

## Usage guidance

How designers use a Goal Card, and how developers should build it. Every example is the real component.

### Choose the status

The status compares actual progress with where it should be today. Derive it from data.

#### Ahead of pace

Actual is ahead of the expected marker.

Celebrate quietly. Do not relax the goal.

#### On track

Actual is close to the expected marker.

No action needed.

#### Behind pace

Actual is behind the expected marker.

Show what is needed per day.

#### Achieved

The target has been reached.

Keep the card until the period ends.

### How to read it

Four numbers explain the pace without a chart.

#### Progress

- The amount is what has been won so far, against the target.
- The bar is the same value as a percentage.
- The thin marker is where the bar should be today.
- The status is the difference between the bar and the marker.

#### Supporting figures

- Expected by today: the value at the marker.
- Needed per day: what is left divided by the days left.
- Deals to close: what is left divided by the average deal size.
- Pipeline coverage: how many times the open pipeline covers what is left.

### Do and don’t

Short rules that prevent the most common mistakes.

#### Do

- Use one Goal Card for one goal and one period.
- Keep the title short and name the period.
- Update the status from the data. Never set it by hand.
- Show the currency and the unit everywhere.
- Link to the details of the goal.

#### Don’t

- Do not stack many Goal Cards. Pick the most important one.
- Do not show Achieved with a progress bar below 100%.
- Do not change the thresholds for each user without telling them.
- Do not use the status colour as the only signal.
- Do not hide the expected marker. It explains the status.

### Content and accessibility

Make the pace clear in words, not only in the bar.

#### Writing

- Title: the goal and period, such as November goal.
- Subtitle: time left, such as 9 days left.
- Amounts: full currency with thousands separators.
- Supporting labels are short noun phrases.
- The link says where it goes, such as View goal details.

#### Accessibility

- Give the bar a text value: “€63,900 of €90,000, 71 percent”.
- Use role="progressbar" with aria-valuenow and aria-valuemax.
- The status badge has text. Do not use only colour.
- The expected marker needs a text label for screen readers.
- Check the badge text contrast for every status.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Title, Subtitle | title, subtitle | Goal name and time left |
| Status | status | "ahead" \| "on-track" \| "behind" \| "achieved". Derive from actual and expected |
| Amount, target | value, target | Numbers. Format with the user locale and currency |
| Progress, marker | progress, expected | Both as 0–100 values |
| Supporting figures | stats | Four label and value rows. Computed in code |
| Link | href | Goal details page |

#### Tokens and spacing

Card surface

White with border and radius. See the Tokens section in Visual verification

Status badge

Success, warning and error tokens, one per status

Progress bar

Track and fill colours from the brand tokens

Spacing

Padding 24 px. Rows are 17 px high with 12 px gaps

#### Known gaps

- The lowest text contrast on the card passes 4.5:1 for every status.
- Only the title and subtitle are properties. Amounts and stats are fixed text in the set and must be edited by hand.
- Status thresholds are not defined in the design. Decide them with the team.
- No loading, empty or error state.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 4 | 4 statuses |
| Fills use tokens | 84 / 91 | Some paints are not bound |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 387 | Card is about 387 px high |

### Anatomy

A title with a status badge, the amount against the target, a progress bar with an expected marker, and supporting figures.

#### Anatomy card

1

2

3

4

5

6

7

1

Titles

Goal name and time left. Edit with Title and Subtitle.

2

Status badge

Ahead of pace, On track, Behind pace or Achieved.

3

Amount

Progress so far against the target.

4

Progress bar

The filled part is actual. The marker is expected by today.

5

Expected marker

Where the goal should be by today.

6

Supporting figures

Four stat rows that explain the pace.

7

Link

Opens the full goal.

### Status and contrast

Each number is the lowest text contrast on the card. Text needs 4.5:1.

#### Ahead of pace

Text

6.49:1  Pass

#### On track

Text

7.88:1  Pass

#### Behind pace

Text

6.38:1  Pass

#### Achieved

Text

6.49:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Brand

950 · 200 · 900 · 400

Text

inverse

tag/success

background · border · text

tag/neutral

background · border · text

tag/warning

background · border · text
