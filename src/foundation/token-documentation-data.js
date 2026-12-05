export const sectionCopy = [
  ["How tokens connect","Three tiers. Primitives hold raw values, semantic tokens give them a job, and component tokens aim them at one part of one component. Change a lower tier and everything above it follows."],
  ["Colour","Brand and neutral ramps, with contrast measured against white. Text needs 4.5:1, non-text UI such as borders and icons needs 3:1."],
  ["Colour roles","The 47 semantic colour variables. Each swatch is split, Light mode on the left and Dark mode on the right. Switching modes re-points every role at once."],
  ["Typography","Three families in use, a size scale from 12 to 128, nine weights and six tracking steps, all stored as variables. Semantic typography has two modes: default (Inter) and new font (Roboto Mono)."],
  ["Spacing","A 4 px base grid. Global steps cover every distance in the product. Semantic names (Gap, Padding, Layout) point at the steps that are used."],
  ["Radius","Corners get rounder as elements get larger and more interactive. Inputs and buttons use md, cards use lg or xl, and pills use full."],
  ["Component tokens","121 tokens that aim a semantic value at one part of one component, grouped by component family. Samples show the resolved value."],
  ["Component coverage","Sixteen components, each documented in three frames: component set, visual verification and usage guidance. Date Picker keeps its sets on its own page."],
  ["Open findings","Measured gaps from the documentation pass. Nothing here was changed in tokens or components."],
  ["Changes and next steps","What this pass changed, and what is waiting for a decision."],
];

export const componentSamples = [
  ["button",["Radius","Filled/primary/background/default","Filled/secondary/background/default"]],
  ["tag",["neutral/background","neutral/text","neutral/border"]],
  ["field",["background/default","background/pressed","background/disabled"]],
  ["checkbox",["background/default","background/hover","background/pressed"]],
  ["segmented",["container/background","container/border","item/hover"]],
  ["nav-item",["background/hover","background/active","text/default"]],
  ["pagination",["item/background/hover","item/background/selected","item/text/default"]],
  ["datepicker",["day/background/hover","day/background/selected","day/text/default"]],
  ["count-badge",["background","text"]],
];

export const coverage = [
  ["Button","Input","No Loading state. Deprecated set 15:615 is still on the page."],
  ["Text Field","Input","Field border under 3:1 (Neutral/300 is 1.47:1)"],
  ["Dropdown & Select","Input",null],
  ["Checkbox","Input","Border under 3:1"],
  ["Search Bar","Input",null],
  ["Date Picker","Input","Outside-month days are 2.54:1, text needs 4.5:1"],
  ["Segmented Control","Navigation",null],
  ["Pagination","Navigation",null],
  ["Nav Item","Navigation",null],
  ["Sidebar","Navigation","Toggle border is 1.24:1, needs 3:1"],
  ["Tags","Data",null],
  ["Stat Card","Data",null],
  ["Goal Card","Data","84 of 91 paints are bound to variables"],
  ["Deal Card","Data",null],
  ["Contact Card","Data",null],
  ["Contact Drawer","Data",null],
];

export const findings = [
  ["Thin field and checkbox borders","Text Field, Checkbox","1.47:1 and 2.54:1","3:1 non-text",49],
  ["Faint outside-month days","Date Picker","2.54:1","4.5:1 text",56],
  ["Faint toggle border","Sidebar","1.24:1","3:1 non-text",41],
  ["Tertiary text colour","Text/tertiary token","1.47:1","4.5:1 text",33],
  ["Unbound paints","Goal Card","84 of 91 bound","91 of 91",92],
  ["Missing Loading state","Button","0 of 1 built","1 state",0],
  ["Deprecated button set 15:615","Button page","Still present","Removed",0],
  ["Touch targets under 44 px","Several components","Many sizes below 44 px","44 px",null],
];

export const changes = [
  "Variables went from 444 to 566 in this file, and component tokens from 14 to 121.",
  "16 components now have a component set, a verification frame and a usage guidance frame.",
  "Destructive outline hover text now reads 5.91:1, up from 4.41:1, through a new hover token.",
  "Earlier documentation frames were renamed (previous) and moved away.",
  "Frame 393:2295 (v9) was not touched.",
];

export const nextSteps = [
  "Add a mid-grey token, for example Neutral/450, so borders can reach 3:1 without jumping to Neutral/500.",
  "Delete deprecated button set 15:615.",
  "Add a Loading state to Button.",
  "Review the (previous) documentation frames once these are approved.",
  "Click through the prototype links in the usage frames. They have not been tested.",
  "Look over Deal Card, Contact Drawer, Stat Card usage and Checkbox usage, which were built but not screenshot-checked.",
  "Apply the same pattern to the Dashboard and CRM screens, Logo, Revenue chart and Motion.",
];
