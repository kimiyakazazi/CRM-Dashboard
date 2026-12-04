# Pagination

[Component index](README.md) · [Component set](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=888-987) · [Usage guidance](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-1931) · [Visual verification](https://www.figma.com/design/BRvJUvQKpVUpA4fpEAe4E3/Nexa-CRM?node-id=1186-1417)

## Usage guidance

How designers place Pagination, and how developers should build it. Every example is the real component.

### Position follows the current page

Use Start on the first page, End on the last, and Middle everywhere else.

#### Start

First page. Previous is disabled.

#### Middle

Any page between. Both buttons work.

#### End

Last page. Next is disabled.

### Choose a size and container

Keep one size on a screen.

#### MD with Filled container

Standalone footer under a list or table.

Items are 40 px.

#### SM with Filled container

Dense card footers where height is limited.

Items are 32 px. Below the touch target.

#### MD with no container

Inside a card or table that already has a border.

Avoids a double border.

#### SM with no container

Inside a dense table card.

Smallest option.

### Page item states

Five states for the numbered items.

#### Default

A page the user can open.

#### Hover

Pointer is over the item.

#### Selected

The current page. Filled with the brand colour.

#### Disabled

A page that cannot be opened.

#### Ellipsis

Hidden pages. Not interactive.

### Do and don’t

Short rules that prevent the most common mistakes.

- **Do** One size on a screen.

- **Don’t** Mixed sizes look inconsistent.

- **Do** Flat inside a bordered table card.

- **Don’t** A bordered container inside another border.

### Content and accessibility

Help people know where they are, and let them reach any page by keyboard.

#### Writing

- Use Previous and Next, not arrows alone.
- Show where the user is: “Showing 21 to 40 of 240” next to the control.
- Show at most seven page items. Use ellipses for the rest.
- Reset to page 1 when a filter or sort changes.
- Keep the control in the same place on every page.

#### Accessibility

- Wrap it in &lt;nav aria-label="Pagination"&gt; and use a list of links or buttons.
- Mark the current page with aria-current="page".
- Ellipsis is not a control. Hide it from the tab order.
- Disabled Previous and Next stay in the DOM with aria-disabled.
- SM items are 32 px. Prefer MD on touch screens.
- The Selected item must not rely on colour alone. The fill and weight carry it.

### Developer handoff

How the Figma properties map to code, and which tokens to use.

#### Figma property to code

| Figma property | Code prop | Guidance |
| --- | --- | --- |
| Size | size | "md" 40 px items \| "sm" 32 px items |
| Position | derived | Start when page is 1, End when page is last, otherwise Middle |
| Container | variant | "filled" \| "plain" |
| Page Item / Label | page | Page number as a string. Ellipsis has no value |
| Page Item / State | no prop | Selected is aria-current. Others use :hover and disabled |
| Prev, Next | onPrevious, onNext | Disabled on the first and last page |

#### Tokens and spacing

pagination/container/\*

background, border

pagination/item/background/\*

hover, selected

pagination/item/text/\*

default, selected, disabled, ellipsis

Shape

Item radius 8 px. Container radius 12 px, padding 8 px, gap 4 px

#### Known gaps

- Page item text passes 4.5:1 in the active states.
- The control is built for the common 7-item pattern. Very large page counts need a jump-to-page input.
- There is no “rows per page” selector or result count in this component.
- SM items (32 px) are below the 44 px touch target.

## Visual verification

Everything here is read from the component set itself. Use it to check a build against the design.

| Measure | Result | Note |
| --- | --- | --- |
| Variants | 22 | Pagination 12 + Page Item 10 |
| Fills use tokens | 178 / 178 | No hard-coded colours |
| Contrast | All pass | Text 4.5:1, borders 3:1 |
| Component height (px) | 62 · 50 · 44 · 36 | Items 40 px MD, 32 px SM |

### Anatomy

Previous and Next buttons around a row of page items. Ellipses stand in for hidden pages.

#### Anatomy card

1

2

3

4

1

Previous

Icon and label. Disabled on the first page (Position = Start).

2

Page item

Shows one page number. Selected uses the brand fill.

3

Ellipsis

Stands in for pages that are not shown. Not clickable.

4

Next

Label and icon. Disabled on the last page (Position = End).

### Sizes

MD for page footers. SM inside dense table cards.

#### MD

Height

62 px

Padding

8 px

Gap

4 px

Radius

12 px

Font

16 Medium

Icon

20 px

#### SM

Height

50 px

Padding

6 px

Gap

2 px

Radius

12 px

Font

14 Medium

Icon

16 px

### Position

The position follows the current page: first, somewhere in the middle, or last.

#### Start

Height

62 px

Padding

8 px

Gap

4 px

Radius

12 px

Font

16 Medium

Icon

20 px

#### Middle

Height

62 px

Padding

8 px

Gap

4 px

Radius

12 px

Font

16 Medium

Icon

20 px

#### End

Height

62 px

Padding

8 px

Gap

4 px

Radius

12 px

Font

16 Medium

Icon

20 px

### Container

Filled has a border and background. None sits flat inside another container.

#### Filled

Height

62 px

Padding

8 px

Gap

4 px

Radius

12 px

Font

16 Medium

Icon

20 px

#### None

Height

44 px

Padding

0 px

Gap

4 px

Radius

0 px

Font

16 Medium

Icon

20 px

### Page item states and contrast

Each number is the contrast of the page number on its background. Text needs 4.5:1.

#### Default

Text

14.68:1  Pass

#### Hover

Text

13.34:1  Pass

#### Selected

Text

14.71:1  Pass

#### Disabled

Text

Exempt

#### Ellipsis

Text

10.31:1  Pass

### Tokens

The tokens this component uses. Names are shown without the first prefix.

#### pagination/container

background · border

button/Disabled

text-icon

pagination/item

background/selected · text/selected · text/default · text/ellipsis · background/hover · text/disabled

button/Ghost

text-icon
