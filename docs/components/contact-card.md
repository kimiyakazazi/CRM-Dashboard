# Contact Card

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-1192) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-1950) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-1193)

## Usage guidance

How designers pick a Contact Card layout, and how developers should build it. Every example is the real component.

### Choose a layout

Grid for browsing many contacts. Board for moving contacts through a pipeline.

#### Grid

356 px wide

The full card: key facts, contact lines, owner and last activity.

Use in a card grid with three or four columns.

#### Board

240 px wide

A compact card for a column on a board.

Shows name, status, owner and next follow-up only.

### States

Hover shows the Edit action. Selected shows the card is picked for bulk actions.

#### Default

At rest.

#### Hover

Pointer is over the card. The Edit action appears.

#### Selected

The checkbox is on. The border is highlighted.

### Overdue follow-up

Turn Overdue on only when the follow-up date has passed.

#### On time

The next follow-up is in the future or today.

#### Overdue

The follow-up date has passed. The date turns red.

Always include the date as text. Colour alone is not enough.

### Do and don’t

Short rules that prevent the most common mistakes.

#### Do

- Use Grid in grids and Board in columns.
- Show the same fields on every card in a view.
- Keep one owner per contact.
- Use real relative dates for the follow-up.
- Make the whole card open the contact, and keep Edit as a shortcut.

#### Don’t

- Do not mix Grid and Board cards in one list.
- Do not hide overdue follow-ups. They are the point of the card.
- Do not add more than the fields shown. Open the drawer for details.
- Do not use red for anything but overdue.
- Do not make Edit the only way to open a contact.

### Content and accessibility

Keep the card scannable and let every action be reached by keyboard.

#### Writing

- Name: the full name. Company: the legal or common name.
- Deal value: currency symbol and thousands separator.
- Follow-up: a short date, such as Today, Tomorrow or Nov 18.
- Last activity: relative time, such as 2h ago.
- Truncate long text to one line and show the full value in a tooltip.

#### Accessibility

- Make the card a link to the contact. Its name is the contact name.
- The select checkbox has a name such as “Select Noah Wilson”.
- Overdue must be written in the accessible name, not only coloured.
- The Edit action appears on focus as well as hover.
- Email and phone are links (mailto and tel).
- Check text contrast in every state.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Type | layout | "grid" \| "board" |
| State | no prop | Use :hover and :focus-visible. Selected is the selected prop |
| Overdue | overdue | Derived from the follow-up date |
| Initials, Name, Company | contact | { initials, name, company } |
| Email, Phone | contact | Render as mailto and tel links |
| Owner, Last activity | owner, lastActivity | Owner name and a relative time |
| Deal value, Next follow-up | dealValue, nextFollowUp | Number and date. Format in code |

#### Tokens and spacing

Card surface

White with border and radius. See the Tokens section in Visual verification

Lead status

Tag component. Choose the colour by status

Selected

Brand border and a tinted surface

Spacing

Grid padding 24 px. Board padding 16 px

#### Known gaps

- The lowest text contrast on the Grid card passes 4.5:1 in every state.
- Cards are fixed at 356 px and 240 px wide. Let them fill their column in code.
- No loading, empty or dragging state.
- The Edit action only appears on hover. Make it available on keyboard focus too.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 9 | 2 types × 3 states × 2 overdue |
| Fills use tokens | 269 / 269 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 91 · 16 | Grid 290 px, Board 91 px |

### Anatomy

An avatar with the name and lead status, key facts, contact lines, and a footer with owner and last activity.

#### Anatomy card

1

2

3

4

5

6

7

8

9

1

Avatar

Initials of the contact.

2

Name

The contact’s full name. Truncates to one line.

3

Lead status

A Tag that shows where the lead is.

4

Select checkbox

Selects the card for bulk actions.

5

Deal value

Value of the open deal.

6

Next follow-up

Turns red when Overdue is on.

7

Contact lines

Email, phone and company.

8

Owner

The person who owns the contact.

9

Last activity

When the contact was last touched.

### Type

Grid is the full card for a card grid. Board is the compact card for a kanban column.

#### Grid

Width

356 px

Height

290 px

Padding

18 px

Gap

14 px

Radius

12 px

#### Board

Width

240 px

Height

91 px

Padding

14 px

Gap

12 px

Radius

12 px

### Overdue

Overdue colours the follow-up date so it stands out.

#### On time

Width

356 px

Height

290 px

Padding

18 px

Gap

14 px

Radius

12 px

#### Overdue

Width

356 px

Height

290 px

Padding

18 px

Gap

14 px

Radius

12 px

### States and contrast

Grid card. Each number is the lowest text contrast on the card. Text needs 4.5:1.

#### Default

Text

4.83:1  Pass

#### Hover

Text

4.83:1  Pass

#### Selected

Text

4.54:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### Surface/primary

default

Border

secondary · brand

tag/neutral

background · text

Text

primary · secondary · error

tag/info

background · text

checkbox/background

default

checkbox/border

default

Surface/secondary

default

Icon

primary

field/text

placeholder

field/border

default

Border/primary

default

button/Ghost

text-icon

Surface/brand

soft/default

checkbox/checked

default

checkbox

icon

tag/error

dot
