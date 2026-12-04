# Contact Drawer

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-3086) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-3475) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1192-3087)

## Usage guidance

How designers use the Contact Drawer, and how developers should build it. Every example is the real component.

### When to open it

Open the drawer from a Contact Card or a table row to view and edit one contact without leaving the page.

#### Contact Drawer

480 px

The page behind it stays visible but is dimmed. The drawer slides in from the right.

Use it for editing one contact. For long flows, use a full page.

### Behaviour

Opening, closing and saving should feel predictable.

#### Opening and closing

- Open from the right with a short slide. Respect reduced motion.
- Close with the X, Esc, Cancel, or by clicking the dimmed page.
- If there are unsaved changes, ask before closing.
- Return focus to the card or row that opened it.

#### Saving and deleting

- Save is the only Primary action. It stays enabled; validate on save.
- Show errors next to the field, then move focus to the first error.
- Delete asks for confirmation and names the contact.
- After saving, close the drawer and show a confirmation message.

### Do and don’t

Short rules that prevent the most common mistakes.

#### Do

- Keep the three sections in the same order.
- Use Text Fields and Buttons from the library.
- Keep Delete on the left, away from Save.
- Put the most used fields first.
- Keep the footer visible while the body scrolls.

#### Don’t

- Do not open a drawer from inside a drawer.
- Do not add more than three sections.
- Do not put Save and Delete next to each other.
- Do not hide validation errors above the fold.
- Do not use it for a read-only view with no actions.

### Content and accessibility

Clear section names, and a drawer that works with a keyboard and a screen reader.

#### Writing

- Section titles are short nouns: Contact details, Deal and follow-up, Ownership.
- Field labels follow the Text Field rules.
- Button labels are verbs: Save changes, Cancel, Delete contact.
- Confirmation text names the contact and says what is lost.

#### Accessibility

- role="dialog" with aria-modal="true" and a name from the contact name.
- Move focus into the drawer on open. Trap it while open.
- Esc closes it. Return focus to the opener.
- Hide the page behind it from assistive technology.
- The close button has an accessible name: “Close contact”.
- Delete is a destructive Button with a confirm step.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Contact name, Initials | contact | { name, initials }. Initials are derived from the name |
| Header / Close | onClose | Icon button with an accessible name |
| Contact details | fields | Full name, Company, Email, Phone as Text Fields |
| Deal &amp; follow-up | fields | Deal value and Next follow-up |
| Ownership | fields | Owner and Lead status |
| Footer | onDelete, onCancel, onSave | Button destructive, secondary, primary |
| Width | width | 480 px. Full width on small screens |

#### Tokens and spacing

Surface and borders

See the Tokens section in Visual verification

Components inside

Text Field, Button and Dropdown tokens apply as documented

Spacing

Header 102 px, footer 132 px, body scrolls

Layer

Drawer above a dimmed overlay. Use the overlay token from the layout system

#### Known gaps

- Only one variant. There is no loading, saving, error or empty state.
- The overlay, motion and focus trap are not designed. Define them in code with the team.
- Fields use Text Field Large (44 px). The set has no read-only or disabled arrangement.
- The drawer is fixed at 480 px wide and 1040 px high. Let it fill the screen height in code.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 1 | One component |
| Fills use tokens | 117 / 117 | No hard-coded colours |
| Contrast | — | No state variants to measure |
| Component height (px) | 36 | 480 px wide, 1040 px high |

### Anatomy

A side panel with a header, three form sections and a footer with Delete, Cancel and Save.

#### Anatomy card

1

2

3

4

5

6

7

1

Header

Avatar, name and a close button. Edit the name with Contact name.

2

Close

Closes the drawer. Asks first if there are unsaved changes.

3

Contact details

Full name, company, email and phone as Text Fields.

4

Deal and follow-up

Deal value and the next follow-up date.

5

Ownership

The owner and the lead status.

6

Delete

Destructive Button. Always asks to confirm.

7

Save

Primary Button. One per view.

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### tag/neutral

background

Text

primary · secondary

tag/info

background · text

button/Ghost

text-icon

Icon

primary · secondary

Border

secondary

Background

secondary

Surface/primary

default

Surface/secondary

default

field/text

label · input

field/background

default

field/border

default

field/icon

default

button/Outline

destructive/background/default · destructive/border/default · destructive/text-icon/default · secondary/brand/default

button/Filled

primary/background/default · primary/text-icon
