# Deal Card

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=820-416) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-2586) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1187-2444)

## Usage guidance

How designers use a Deal Card, and how developers should build it. Every example is the real component.

### Choose the content

A Deal Card is a compact summary of one deal, usually on a board.

#### With due date

The default. Shows when the next step is due.

#### Without due date

Turn off Show due when the deal has no deadline.

#### Overdue

The due date has passed. An Overdue tag appears.

Use only when it is really overdue.

#### Long title

Long titles and names truncate to one line.

Show the full text in a tooltip.

### States

Hover means the card opens the deal or can be dragged.

#### Default

At rest.

#### Hover

Pointer is over the card. Shows it is interactive.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** A short title that says what the deal is.

- **Don’t** A sentence as the title.

- **Do** Overdue only when the date has passed.

- **Don’t** Overdue next to a future date.

### Content and accessibility

Keep the card scannable and make it work without a mouse.

#### Writing

- Title: the product or service, not a sentence.
- Contact: full name of the person you deal with.
- Amount: currency symbol and thousands separator.
- Due: relative dates (Today, Tomorrow, 2 days ago), then a date.
- Keep one currency on a board.

#### Accessibility

- A clickable card is a link or a button. Its name includes the title.
- Overdue must be written, not only coloured.
- Truncated text keeps its full value in the accessible name.
- Cards on a board need keyboard actions to move them, not only drag.
- Check text contrast in both states.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Initials | initials | Computed from the contact name |
| Title, Contact | title, contact | Strings. Truncate with CSS |
| Amount | amount | Number. Format with the user locale and currency |
| Due, Show due | dueDate | Date or null. Format relative |
| Overdue | overdue | Derived from dueDate and the current time |
| State | no prop | Use :hover and :focus-visible |

#### Tokens and spacing

Card surface

White with border and radius. See the Tokens section in Visual verification

Overdue tag

Uses the Tag error colour

Spacing

Padding 16 px. Header and footer 12 px apart

Avatar

32 px

#### Known gaps

- The lowest text contrast on the card passes 4.5:1 in both states.
- No selected, dragging or loading state.
- No stage or owner. Add them on a board if users need to scan by owner.
- Card width is fixed at 280 px. Let it fill the column in code.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 2 | 2 states |
| Fills use tokens | 19 / 19 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 104 | Card is 104 px high |

### Anatomy

An avatar with the deal title and contact, then the amount and the due date.

#### Anatomy card

1

2

3

4

5

1

Avatar

Initials of the contact. Edit with Initials.

2

Title and contact

Deal title above, contact name below. Both truncate.

3

Amount

The deal value. Edit with Amount.

4

Due date

Optional. Turn it off with Show due.

5

Overdue tag

Shown when Overdue is on.

### States and contrast

Each number is the lowest text contrast on the card. Text needs 4.5:1.

#### Default

Text

6.80:1  Pass

#### Hover

Text

10.31:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Surface/primary

default

Border

secondary

tag/neutral

background · text

Text

primary · secondary

tag/error

background · text

Border/primary

default
