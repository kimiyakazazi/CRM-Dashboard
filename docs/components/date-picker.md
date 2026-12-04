# Date Picker

[Component index](README.md) · [Component page](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1016-422) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1194-4005) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1194-2449)

## Usage guidance

How designers choose a picker, and how developers should build it. Every example is the real component.

### Choose the picker

Pick the smallest control that captures what you need.

#### Date

One day, such as a due date or a birthday.

Date Calendar, Open.

#### Date range

A start and an end, such as a report period.

Date Calendar, Range.

#### Date and time

A moment, such as a follow-up call.

Date &amp; Time, Open. Includes quick picks and time slots.

### Date field states

The closed field is a Text Field. It opens the panel on click or Enter.

#### Closed

Empty. Shows the placeholder.

#### Filled

A date is chosen.

#### Months

The month and year view for jumping far.

### Day states

Each day is its own component.

#### Default

A day the user can pick.

#### Hover

Pointer is over the day.

#### Selected

The chosen day.

#### Today

Marks the current date.

#### Outside

A day from the previous or next month.

#### In range

A day between the start and the end.

### Time

Use slots for common times and a custom field for anything else.

#### Slot: Default

A preset time.

#### Slot: Hover

Pointer is over the slot.

#### Slot: Selected

The chosen time.

### Do and don’t

Short rules that prevent the most common mistakes.

#### Do

- Let people type the date as well as pick it.
- Show the format as a hint, such as DD.MM.YYYY.
- Use the locale for the first day of the week.
- Offer Today and Tomorrow quick picks for follow-ups.
- Show a clear message when a time is invalid.

#### Don’t

- Do not force the calendar for dates far in the past, such as birthdays. Allow typing.
- Do not allow a range where the end is before the start.
- Do not use only colour for Selected or In range.
- Do not hide the time zone when it matters.
- Do not use a date picker for a choice of two or three dates.

### Content and accessibility

Use the user’s format and let every day be reached by keyboard.

#### Writing

- Placeholder: the format, such as Select a date.
- Month header: month and year, such as December 2026.
- Quick picks: Today, Tomorrow, Next week.
- Time: 24 or 12 hour by locale. Show the time zone next to it.
- Error: say the valid time, such as Choose a time after 09:00.

#### Accessibility

- The field is a text input; the panel is a dialog or a grid with role="grid".
- Arrow keys move by day, Page Up and Down by month, Home and End by week.
- Each day has a full accessible name, such as “Tuesday, 15 December 2026”.
- Selected, Today and In range must not rely on colour alone.
- Keep the focus ring on days and slots.
- Day cells are 40 px, slots 36 px. Use larger cells on touch.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Date Calendar / State | open, value | Closed and Open are the open state. Filled means value is set |
| Range | mode="range" | Two values. Highlight the days between |
| Day / State | no prop | Selected, Today, Outside and In range come from the date. Hover is :hover |
| Month / Label | month | Used in the Months view |
| Time Slot | slots | List of times. Selected is the value |
| Date &amp; Time Picker / Time | error | Valid or Invalid for the custom time |
| Quick picks | presets | Today, Tomorrow, Next week |

#### Tokens and spacing

Field

Text Field tokens: field/\*

Day, Month, Slot

See the Tokens section in Visual verification

Panel

White surface with border and shadow

Spacing

Day 40 px, slot 36 px high, panel padding 16 px

#### Known gaps

- Day text contrast below 4.5:1: Outside 2.54:1.
- No disabled or unavailable day, and no min and max date.
- Time slots are fixed. Slots that are taken or past have no state.
- The panel has no mobile or full-screen layout.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 22 | 6 sets, 28 variants + 2 pickers |
| Fills use tokens | 497 / 497 | No hard-coded colours |
| Contrast | 1 issue | Text 4.5:1, borders 3:1 |
| Component height (px) | 40 | Field 36 px, day cell 40 px |

### Anatomy

A date field that opens a panel with a month header, weekday row and a grid of days.

#### Anatomy card

1

2

3

4

1

Date field

A Text Field with a calendar icon. Shows the date or a placeholder.

2

Month header

Previous and next month buttons and a month selector.

3

Weekdays

Seven short names. The first day follows the locale.

4

Days

Five rows of Day cells. Each cell is a Day component.

### Date Calendar states

The field and its panel. Closed, Filled, Open, Months picker and Range.

#### Closed

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Filled

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Open

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Months

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Range

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

### Date &amp; Time states

Adds quick picks and time slots below the calendar.

#### Closed

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Filled

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Open

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

### Time validation

The picker panel with a valid and an invalid custom time.

#### Valid

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

#### Invalid

Height

36 px

Padding

12 px

Gap

6 px

Radius

12 px

Font

14 Regular

Icon

16 px

### Month cells

Cells in the month picker.

#### Default

Height

44 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

14 Medium

#### Current

Height

44 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

14 Semi Bold

#### Selected

Height

44 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

14 Semi Bold

### Time slots

Preset times under the calendar.

#### Default

Height

36 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

13 Medium

#### Hover

Height

36 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

13 Medium

#### Selected

Height

36 px

Padding

0 px

Gap

0 px

Radius

10 px

Font

13 Semi Bold

### Day states and contrast

Each number is the contrast of the day number on its cell. Text needs 4.5:1.

#### Default

Text

14.68:1  Pass

#### Hover

Text

13.34:1  Pass

#### Selected

Text

14.71:1  Pass

#### Today

Text

14.68:1  Pass

#### Outside

Text

2.54:1  Fail

#### InRange

Text

13.34:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### datepicker/day

text/default · background/hover · background/selected · text/selected · border/today · text/outside

field/background

default

field/border

default · focused · error

field/text

placeholder · input · label · error

Icon

primary

field/icon

default

Surface/primary

default

Border

secondary

button/Ghost

text-icon

Text

primary · tertiary · secondary

button/Outline

secondary/brand/default

button/Filled

primary/background/default · primary/text-icon

button/Disabled

background · text-icon
