/* @ds-bundle: {"format":4,"namespace":"NexaDS","components":[{"name":"Button"},{"name":"Tag"},{"name":"TextField"},{"name":"Checkbox"},{"name":"Tabs"},{"name":"SegmentedControl"},{"name":"Tooltip"},{"name":"NavItem"},{"name":"CountBadge"},{"name":"SearchBar"},{"name":"Pagination"},{"name":"Select"},{"name":"DatePicker"},{"name":"MonthPicker"},{"name":"Day"},{"name":"DateField"},{"name":"TimeSlot"},{"name":"DateTimePicker"},{"name":"Sidebar"},{"name":"SidebarToggle"},{"name":"StatCard"},{"name":"GoalCard"},{"name":"DealCard"},{"name":"ContactCard"},{"name":"ContactDrawer"},{"name":"StageBadge"},{"name":"LeadStageTracker"},{"name":"ActivityShield"},{"name":"EmptyIllustration"},{"name":"Icon"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useRef = React.useRef;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }
  function stateClass(state) { return state && state !== 'default' ? 'is-' + state : null; }

  /* Icons: a few glyphs from the file's Icon/vuesax/outline set (24px grid). */
  var ICONS = {
    search: ['M11 20.75C5.62 20.75 1.25 16.38 1.25 11C1.25 5.62 5.62 1.25 11 1.25C16.38 1.25 20.75 5.62 20.75 11C20.75 16.38 16.38 20.75 11 20.75ZM11 2.75C6.45 2.75 2.75 6.45 2.75 11C2.75 15.55 6.45 19.25 11 19.25C15.55 19.25 19.25 15.55 19.25 11C19.25 6.45 15.55 2.75 11 2.75Z',
      'M20.16 22.79C20.08 22.79 20 22.78 19.93 22.77C19.46 22.71 18.61 22.39 18.13 20.96C17.88 20.21 17.97 19.46 18.38 18.89C18.79 18.32 19.48 18 20.27 18C21.29 18 22.09 18.39 22.45 19.08C22.81 19.77 22.71 20.65 22.14 21.5C21.43 22.57 20.66 22.79 20.16 22.79ZM19.56 20.49C19.73 21.01 19.97 21.27 20.13 21.29C20.29 21.31 20.59 21.12 20.9 20.67C21.19 20.24 21.21 19.93 21.14 19.79C21.07 19.65 20.79 19.5 20.27 19.5C19.96 19.5 19.73 19.6 19.6 19.77C19.48 19.94 19.46 20.2 19.56 20.49Z'],
    call: ['M17.45 22.75C16.32 22.75 15.13 22.48 13.9 21.96C12.7 21.45 11.49 20.75 10.31 19.9C9.14 19.04 8.01 18.08 6.94 17.03C5.88 15.96 4.92 14.83 4.07 13.67C3.21 12.47 2.52 11.27 2.03 10.11C1.51 8.87 1.25 7.67 1.25 6.54C1.25 5.76 1.39 5.02 1.66 4.33C1.94 3.62 2.39 2.96 3 2.39C3.77 1.63 4.65 1.25 5.59 1.25C5.98 1.25 6.38 1.34 6.72 1.5C7.11 1.68 7.44 1.95 7.68 2.31L10 5.58C10.21 5.87 10.37 6.15 10.48 6.43C10.61 6.73 10.68 7.03 10.68 7.32C10.68 7.7 10.57 8.07 10.36 8.42C10.21 8.69 9.98 8.98 9.69 9.27L9.01 9.98C9.02 10.01 9.03 10.03 9.04 10.05C9.16 10.26 9.4 10.62 9.86 11.16C10.35 11.72 10.81 12.23 11.27 12.7C11.86 13.28 12.35 13.74 12.81 14.12C13.38 14.6 13.75 14.84 13.97 14.95L13.95 15L14.68 14.28C14.99 13.97 15.29 13.74 15.58 13.59C16.13 13.25 16.83 13.19 17.53 13.48C17.79 13.59 18.07 13.74 18.37 13.95L21.69 16.31C22.06 16.56 22.33 16.88 22.49 17.26C22.64 17.64 22.71 17.99 22.71 18.34C22.71 18.82 22.6 19.3 22.39 19.75C22.18 20.2 21.92 20.59 21.59 20.95C21.02 21.58 20.4 22.03 19.68 22.32C18.99 22.6 18.24 22.75 17.45 22.75ZM5.59 2.75C5.04 2.75 4.53 2.99 4.04 3.47C3.58 3.9 3.26 4.37 3.06 4.88C2.85 5.4 2.75 5.95 2.75 6.54C2.75 7.47 2.97 8.48 3.41 9.52C3.86 10.58 4.49 11.68 5.29 12.78C6.09 13.88 7 14.95 8 15.96C9 16.95 10.08 17.87 11.19 18.68C12.27 19.47 13.38 20.11 14.48 20.57C16.19 21.3 17.79 21.47 19.11 20.92C19.62 20.71 20.07 20.39 20.48 19.93C20.71 19.68 20.89 19.41 21.04 19.09C21.16 18.84 21.22 18.58 21.22 18.32C21.22 18.16 21.19 18 21.11 17.82C21.08 17.76 21.02 17.65 20.83 17.52L17.51 15.16C17.31 15.02 17.13 14.92 16.96 14.85C16.74 14.76 16.65 14.67 16.31 14.88C16.11 14.98 15.93 15.13 15.73 15.33L14.97 16.08C14.58 16.46 13.98 16.55 13.52 16.38L13.25 16.26C12.84 16.04 12.36 15.7 11.83 15.25C11.35 14.84 10.83 14.36 10.2 13.74C9.71 13.24 9.22 12.71 8.71 12.12C8.24 11.57 7.9 11.1 7.69 10.71L7.57 10.41C7.51 10.18 7.49 10.05 7.49 9.91C7.49 9.55 7.62 9.23 7.87 8.98L8.62 8.2C8.82 8 8.97 7.81 9.07 7.64C9.15 7.51 9.18 7.4 9.18 7.3C9.18 7.22 9.15 7.1 9.1 6.98C9.03 6.82 8.92 6.64 8.78 6.45L6.46 3.17C6.36 3.03 6.24 2.93 6.09 2.86C5.93 2.79 5.76 2.75 5.59 2.75Z'],
    add: ['M18 12.75H6C5.59 12.75 5.25 12.41 5.25 12C5.25 11.59 5.59 11.25 6 11.25H18C18.41 11.25 18.75 11.59 18.75 12C18.75 12.41 18.41 12.75 18 12.75Z',
      'M12 18.75C11.59 18.75 11.25 18.41 11.25 18V6C11.25 5.59 11.59 5.25 12 5.25C12.41 5.25 12.75 5.59 12.75 6V18C12.75 18.41 12.41 18.75 12 18.75Z'],
    sms: ['M17 21.25H7C3.35 21.25 1.25 19.15 1.25 15.5V8.5C1.25 4.85 3.35 2.75 7 2.75H17C20.65 2.75 22.75 4.85 22.75 8.5V15.5C22.75 19.15 20.65 21.25 17 21.25ZM7 4.25C4.14 4.25 2.75 5.64 2.75 8.5V15.5C2.75 18.36 4.14 19.75 7 19.75H17C19.86 19.75 21.25 18.36 21.25 15.5V8.5C21.25 5.64 19.86 4.25 17 4.25H7Z',
      'M11.99 12.87C11.15 12.87 10.3 12.61 9.65 12.08L6.52 9.57C6.2 9.31 6.14 8.84 6.4 8.52C6.66 8.2 7.13 8.14 7.45 8.4L10.58 10.91C11.34 11.52 12.63 11.52 13.39 10.91L16.52 8.4C16.84 8.14 17.32 8.19 17.57 8.52C17.83 8.84 17.78 9.32 17.45 9.57L14.32 12.08C13.68 12.61 12.83 12.87 11.99 12.87Z'],
    user: ['M12 12.75C8.83 12.75 6.25 10.17 6.25 7C6.25 3.83 8.83 1.25 12 1.25C15.17 1.25 17.75 3.83 17.75 7C17.75 10.17 15.17 12.75 12 12.75ZM12 2.75C9.66 2.75 7.75 4.66 7.75 7C7.75 9.34 9.66 11.25 12 11.25C14.34 11.25 16.25 9.34 16.25 7C16.25 4.66 14.34 2.75 12 2.75Z',
      'M20.59 22.75C20.18 22.75 19.84 22.41 19.84 22C19.84 18.55 16.32 15.75 12 15.75C7.68 15.75 4.16 18.55 4.16 22C4.16 22.41 3.82 22.75 3.41 22.75C3 22.75 2.66 22.41 2.66 22C2.66 17.73 6.85 14.25 12 14.25C17.15 14.25 21.34 17.73 21.34 22C21.34 22.41 21 22.75 20.59 22.75Z'],
    more: ['M5 14.75C3.48 14.75 2.25 13.52 2.25 12C2.25 10.48 3.48 9.25 5 9.25C6.52 9.25 7.75 10.48 7.75 12C7.75 13.52 6.52 14.75 5 14.75ZM5 10.75C4.31 10.75 3.75 11.31 3.75 12C3.75 12.69 4.31 13.25 5 13.25C5.69 13.25 6.25 12.69 6.25 12C6.25 11.31 5.69 10.75 5 10.75Z',
      'M19 14.75C17.48 14.75 16.25 13.52 16.25 12C16.25 10.48 17.48 9.25 19 9.25C20.52 9.25 21.75 10.48 21.75 12C21.75 13.52 20.52 14.75 19 14.75ZM19 10.75C18.31 10.75 17.75 11.31 17.75 12C17.75 12.69 18.31 13.25 19 13.25C19.69 13.25 20.25 12.69 20.25 12C20.25 11.31 19.69 10.75 19 10.75Z',
      'M12 14.75C10.48 14.75 9.25 13.52 9.25 12C9.25 10.48 10.48 9.25 12 9.25C13.52 9.25 14.75 10.48 14.75 12C14.75 13.52 13.52 14.75 12 14.75ZM12 10.75C11.31 10.75 10.75 11.31 10.75 12C10.75 12.69 11.31 13.25 12 13.25C12.69 13.25 13.25 12.69 13.25 12C13.25 11.31 12.69 10.75 12 10.75Z'],
    calendar: ['M8 5.75C7.59 5.75 7.25 5.41 7.25 5V2C7.25 1.59 7.59 1.25 8 1.25C8.41 1.25 8.75 1.59 8.75 2V5C8.75 5.41 8.41 5.75 8 5.75Z',
      'M16 5.75C15.59 5.75 15.25 5.41 15.25 5V2C15.25 1.59 15.59 1.25 16 1.25C16.41 1.25 16.75 1.59 16.75 2V5C16.75 5.41 16.41 5.75 16 5.75Z',
      'M15 22.75H9C3.38 22.75 2.25 20.1 2.25 15.82V9.65C2.25 4.91 3.85 2.98 7.96 2.75H16C16.01 2.75 16.03 2.75 16.04 2.75C20.15 2.98 21.75 4.91 21.75 9.65V15.82C21.75 20.1 20.62 22.75 15 22.75ZM8 4.25C5.2 4.41 3.75 5.29 3.75 9.65V15.82C3.75 19.65 4.48 21.25 9 21.25H15C19.52 21.25 20.25 19.65 20.25 15.82V9.65C20.25 5.3 18.81 4.41 15.98 4.25H8Z',
      'M20.75 18.35H3.25C2.84 18.35 2.5 18.01 2.5 17.6C2.5 17.19 2.84 16.85 3.25 16.85H20.75C21.16 16.85 21.5 17.19 21.5 17.6C21.5 18.01 21.16 18.35 20.75 18.35Z'],
    check: ['M9.55 17.6C9.3 17.6 9.05 17.5 8.87 17.32L4.3 12.75C3.93 12.38 3.93 11.78 4.3 11.4C4.67 11.03 5.28 11.03 5.65 11.4L9.55 15.3L18.35 6.5C18.72 6.13 19.33 6.13 19.7 6.5C20.07 6.87 20.07 7.48 19.7 7.85L10.23 17.32C10.05 17.5 9.8 17.6 9.55 17.6Z'],
    minus: ['M18 12.95H6C5.48 12.95 5.05 12.52 5.05 12C5.05 11.48 5.48 11.05 6 11.05H18C18.52 11.05 18.95 11.48 18.95 12C18.95 12.52 18.52 12.95 18 12.95Z'],
    close: ['M6.7 18.3C6.45 18.3 6.2 18.2 6.01 18.01C5.63 17.63 5.63 17.01 6.01 16.62L16.62 6.01C17.01 5.63 17.63 5.63 18.01 6.01C18.4 6.4 18.4 7.02 18.01 7.4L7.4 18.01C7.21 18.2 6.95 18.3 6.7 18.3Z',
      'M17.3 18.3C17.05 18.3 16.8 18.2 16.61 18.01L6.01 7.4C5.63 7.02 5.63 6.4 6.01 6.01C6.4 5.63 7.02 5.63 7.4 6.01L18.01 16.62C18.4 17.01 18.4 17.63 18.01 18.01C17.82 18.2 17.57 18.3 17.3 18.3Z'],
    chevronLeft: ['M15 20.67C14.81 20.67 14.62 20.6 14.47 20.45L7.95 13.93C6.89 12.87 6.89 11.13 7.95 10.07L14.47 3.55C14.76 3.26 15.24 3.26 15.53 3.55C15.82 3.84 15.82 4.32 15.53 4.61L9.01 11.13C8.53 11.61 8.53 12.39 9.01 12.87L15.53 19.39C15.82 19.68 15.82 20.16 15.53 20.45C15.38 20.59 15.19 20.67 15 20.67Z'],
    chevronRight: ['M8.91 20.67C8.72 20.67 8.53 20.6 8.38 20.45C8.09 20.16 8.09 19.68 8.38 19.39L14.9 12.87C15.38 12.39 15.38 11.61 14.9 11.13L8.38 4.61C8.09 4.32 8.09 3.84 8.38 3.55C8.67 3.26 9.15 3.26 9.44 3.55L15.96 10.07C16.47 10.58 16.76 11.27 16.76 12C16.76 12.73 16.48 13.42 15.96 13.93L9.44 20.45C9.29 20.59 9.1 20.67 8.91 20.67Z'],
    chevronDown: ['M12 16.8C11.3 16.8 10.6 16.53 10.07 16L3.55 9.48C3.26 9.19 3.26 8.71 3.55 8.42C3.84 8.13 4.32 8.13 4.61 8.42L11.13 14.94C11.61 15.42 12.39 15.42 12.87 14.94L19.39 8.42C19.68 8.13 20.16 8.13 20.45 8.42C20.74 8.71 20.74 9.19 20.45 9.48L13.93 16C13.4 16.53 12.7 16.8 12 16.8Z'],
    flash: ['M10.3 22.75C10.19 22.75 10.09 22.73 9.99 22.7C9.6 22.56 9.35 22.19 9.36 21.76L9.48 14.5H6.45C5.85 14.5 5.49 14.27 5.31 13.94C5.12 13.6 5.14 13.17 5.42 12.71L12.93 1.73C13.17 1.36 13.63 1.19 14.04 1.31C14.45 1.44 14.71 1.83 14.69 2.26L14.57 9.5H17.55C18.15 9.5 18.51 9.73 18.69 10.06C18.88 10.4 18.86 10.83 18.58 11.29L11.07 22.27C10.89 22.57 10.6 22.75 10.3 22.75ZM7.04 13H10.25C10.66 13 11 13.34 11 13.75L10.9 19.66L16.96 11H13.75C13.34 11 13 10.66 13 10.25L13.1 4.34L7.04 13Z'],
    trendUp: ['M5 17.75C4.81 17.75 4.62 17.68 4.47 17.53C4.18 17.24 4.18 16.76 4.47 16.47L10.47 10.47C10.76 10.18 11.24 10.18 11.53 10.47L14 12.94L18.19 8.75H16C15.59 8.75 15.25 8.41 15.25 8C15.25 7.59 15.59 7.25 16 7.25H20C20.41 7.25 20.75 7.59 20.75 8V12C20.75 12.41 20.41 12.75 20 12.75C19.59 12.75 19.25 12.41 19.25 12V9.81L14.53 14.53C14.24 14.82 13.76 14.82 13.47 14.53L11 12.06L5.53 17.53C5.38 17.68 5.19 17.75 5 17.75Z'],
    trendDown: ['M20 16.75H16C15.59 16.75 15.25 16.41 15.25 16C15.25 15.59 15.59 15.25 16 15.25H18.19L14 11.06L11.53 13.53C11.24 13.82 10.76 13.82 10.47 13.53L4.47 7.53C4.18 7.24 4.18 6.76 4.47 6.47C4.76 6.18 5.24 6.18 5.53 6.47L11 11.94L13.47 9.47C13.76 9.18 14.24 9.18 14.53 9.47L19.25 14.19V12C19.25 11.59 19.59 11.25 20 11.25C20.41 11.25 20.75 11.59 20.75 12V16C20.75 16.41 20.41 16.75 20 16.75Z'],
    clock: ['M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z', 'M15.71 15.93C15.58 15.93 15.45 15.9 15.33 15.82L12.23 13.97C11.46 13.51 10.89 12.5 10.89 11.61V7.51C10.89 7.1 11.23 6.76 11.64 6.76C12.05 6.76 12.39 7.1 12.39 7.51V11.61C12.39 11.97 12.69 12.5 13 12.68L16.1 14.53C16.46 14.74 16.57 15.2 16.36 15.56C16.21 15.8 15.96 15.93 15.71 15.93Z'],
    building: ['M17 22.75H7C3.35 22.75 1.25 20.65 1.25 17V7C1.25 3.35 3.35 1.25 7 1.25H17C20.65 1.25 22.75 3.35 22.75 7V17C22.75 20.65 20.65 22.75 17 22.75ZM7 2.75C4.14 2.75 2.75 4.14 2.75 7V17C2.75 19.86 4.14 21.25 7 21.25H17C19.86 21.25 21.25 19.86 21.25 17V7C21.25 4.14 19.86 2.75 17 2.75H7Z', 'M9 8.75H7C6.59 8.75 6.25 8.41 6.25 8C6.25 7.59 6.59 7.25 7 7.25H9C9.41 7.25 9.75 7.59 9.75 8C9.75 8.41 9.41 8.75 9 8.75ZM17 8.75H13C12.59 8.75 12.25 8.41 12.25 8C12.25 7.59 12.59 7.25 13 7.25H17C17.41 7.25 17.75 7.59 17.75 8C17.75 8.41 17.41 8.75 17 8.75ZM9 12.75H7C6.59 12.75 6.25 12.41 6.25 12C6.25 11.59 6.59 11.25 7 11.25H9C9.41 11.25 9.75 11.59 9.75 12C9.75 12.41 9.41 12.75 9 12.75ZM17 12.75H13C12.59 12.75 12.25 12.41 12.25 12C12.25 11.59 12.59 11.25 13 11.25H17C17.41 11.25 17.75 11.59 17.75 12C17.75 12.41 17.41 12.75 17 12.75Z']
  };

  function Icon(props) {
    var size = props.size || 20;
    var paths = ICONS[props.name] || ICONS.add;
    return h('svg', { className: cx('nx-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' },
      paths.map(function (d, i) { return h('path', { key: i, d: d }); }));
  }
  Icon.names = Object.keys(ICONS);

  var BTN_ICON = { md: 20, sm: 16, tiny: 14 };
  function Button(props) {
    var variant = props.variant || 'primary', size = props.size || 'md', icon = props.icon, pos = props.iconPosition || 'left';
    var only = pos === 'only';
    var ic = icon ? h(Icon, { name: icon, size: BTN_ICON[size] }) : null;
    var rest = {};
    for (var k in props) { if (['variant', 'size', 'icon', 'iconPosition', 'state', 'children', 'className', 'label'].indexOf(k) < 0) rest[k] = props[k]; }
    rest.className = cx('nx', 'nx-btn', 'nx-btn--' + variant, 'nx-btn--' + size, only && 'nx-btn--only', stateClass(props.state), props.disabled && 'is-disabled', props.className);
    rest.type = props.type || 'button';
    if (only && !rest['aria-label']) rest['aria-label'] = props.label || (typeof props.children === 'string' ? props.children : icon);
    return h('button', rest, pos === 'left' || only ? ic : null, only ? null : (props.children || props.label), pos === 'right' && !only ? ic : null);
  }

  function Tag(props) {
    var color = props.color || 'neutral', variant = props.variant || 'filled', size = props.size || 'md';
    return h('span', { className: cx('nx', 'nx-tag', 'nx-tag--' + color, 'nx-tag--' + variant, 'nx-tag--' + size, props.className) },
      variant === 'dot' ? h('span', { className: 'nx-tag__dot', 'aria-hidden': 'true' }) : null,
      props.icon ? h(Icon, { name: props.icon, size: size === 'md' ? 16 : 14 }) : null,
      props.children,
      props.onRemove ? h('button', { type: 'button', className: 'nx-tag__remove', onClick: props.onRemove, 'aria-label': 'Remove ' + (typeof props.children === 'string' ? props.children : 'tag') }, h(Icon, { name: 'close', size: size === 'md' ? 16 : 14 })) : null);
  }

  var uid = 0;
  function useId(prefix) { var r = useRef(null); if (r.current === null) { uid += 1; r.current = prefix + uid; } return r.current; }

  function TextField(props) {
    var size = props.size || 'large', id = useId('nx-field-');
    var icon = props.icon ? h(Icon, { name: props.icon, size: size === 'large' ? 20 : 16 }) : null;
    var helper = props.error || props.helper;
    return h('div', { className: cx('nx', 'nx-field', 'nx-field--' + size, props.error && 'is-error', props.disabled && 'is-disabled', stateClass(props.state), props.className) },
      props.label ? h('label', { className: 'nx-field__label', htmlFor: id }, props.label, props.optional ? h('span', { className: 'nx-field__optional' }, '(optional)') : null) : null,
      h('div', { className: 'nx-field__box' }, icon,
        h('input', { id: id, className: 'nx-field__input', placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange,
          disabled: props.disabled, type: props.type || 'text', 'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': helper ? id + '-h' : undefined })),
      helper ? h('div', { className: 'nx-field__helper', id: id + '-h' }, helper) : null);
  }

  function Checkbox(props) {
    var controlled = props.checked !== undefined;
    var s = useState(!!props.defaultChecked), inner = s[0], setInner = s[1];
    var checked = controlled ? props.checked : inner;
    var size = props.size || 'md';
    var ref = useRef(null);
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; });
    var on = checked || props.indeterminate;
    return h('label', { className: cx('nx', 'nx-check', 'nx-check--' + size, props.labelPosition === 'left' && 'nx-check--left', on && 'is-checked', props.disabled && 'is-disabled', stateClass(props.state), props.className) },
      h('input', { ref: ref, type: 'checkbox', className: 'nx-check__input', checked: checked, disabled: props.disabled, 'aria-label': props.label ? undefined : props['aria-label'],
        onChange: function (e) { if (!controlled) setInner(e.target.checked); if (props.onChange) props.onChange(e.target.checked, e); } }),
      h('span', { className: 'nx-check__box', 'aria-hidden': 'true' }, on ? h(Icon, { name: props.indeterminate ? 'minus' : 'check', size: size === 'md' ? 16 : 12 }) : null),
      props.label ? h('span', null, props.label) : null);
  }

  function Tab(props) {
    var size = props.size || 'md';
    return h('button', { type: 'button', role: 'tab', id: props.id, 'aria-selected': props.selected ? 'true' : 'false', 'aria-controls': props.controls, tabIndex: props.selected ? 0 : -1,
      disabled: props.disabled, onClick: props.onClick, onKeyDown: props.onKeyDown,
      className: cx('nx-tab', 'nx-tab--' + size, props.selected && 'is-selected', props.disabled && 'is-disabled', stateClass(props.state)) },
      props.icon ? h(Icon, { name: props.icon, size: size === 'md' ? 18 : 16 }) : null,
      h('span', null, props.label),
      props.count !== undefined && props.count !== null ? h('span', { className: 'nx-tab__count' }, String(props.count)) : null);
  }

  function Tabs(props) {
    var items = props.items || [];
    var s = useState(props.defaultValue || 0), inner = s[0], setInner = s[1];
    var value = props.value !== undefined ? props.value : inner;
    var listRef = useRef(null);
    var base = useId('nx-tabs-');
    function select(i) { if (props.value === undefined) setInner(i); if (props.onChange) props.onChange(i); }
    function onKey(e) {
      var enabled = items.map(function (it, i) { return it.disabled ? -1 : i; }).filter(function (i) { return i >= 0; });
      var pos = enabled.indexOf(value), next = null;
      if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
      else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') next = enabled[0];
      else if (e.key === 'End') next = enabled[enabled.length - 1];
      if (next !== null && next !== undefined) {
        e.preventDefault(); select(next);
        var btns = listRef.current ? listRef.current.querySelectorAll('[role="tab"]') : [];
        if (btns[next]) btns[next].focus();
      }
    }
    return h('div', { className: cx('nx', props.className) },
      h('div', { className: 'nx-tabs', role: 'tablist', 'aria-label': props['aria-label'], ref: listRef },
        items.map(function (it, i) {
          return h(Tab, { key: i, id: base + '-t' + i, controls: base + '-p' + i, label: it.label, icon: props.icons === false ? null : it.icon, count: it.count, disabled: it.disabled,
            size: props.size, selected: i === value, state: it.state, onClick: function () { select(i); }, onKeyDown: onKey });
        })),
      props.panels ? h('div', { role: 'tabpanel', id: base + '-p' + value, 'aria-labelledby': base + '-t' + value, tabIndex: 0, style: { paddingTop: 16 } }, props.panels[value]) : null);
  }
  Tabs.Tab = Tab;

  function SegmentedControl(props) {
    var opts = props.options || [], size = props.size || 'md', multiple = props.selection === 'multiple';
    var s = useState(props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : 0)), inner = s[0], setInner = s[1];
    var value = props.value !== undefined ? props.value : inner;
    function isOn(i) { return multiple ? value.indexOf(i) >= 0 : value === i; }
    function toggle(i) {
      var next = multiple ? (isOn(i) ? value.filter(function (x) { return x !== i; }) : value.concat([i])) : i;
      if (props.value === undefined) setInner(next); if (props.onChange) props.onChange(next);
    }
    return h('div', { className: cx('nx', 'nx-seg', 'nx-seg--' + size, props.className), role: multiple ? 'group' : 'radiogroup', 'aria-label': props['aria-label'] },
      opts.map(function (o, i) {
        var label = typeof o === 'string' ? o : o.label;
        return h('button', { key: i, type: 'button', className: cx('nx-seg__item', isOn(i) && 'is-selected'), disabled: o.disabled,
          role: multiple ? undefined : 'radio', 'aria-checked': multiple ? undefined : (isOn(i) ? 'true' : 'false'), 'aria-pressed': multiple ? (isOn(i) ? 'true' : 'false') : undefined,
          onClick: function () { toggle(i); } }, multiple && isOn(i) ? h(Icon, { name: 'check', size: 14 }) : null, label);
      }));
  }

  function Tooltip(props) {
    var placement = props.placement || 'top';
    var s = useState(false), hover = s[0], setHover = s[1];
    var id = useId('nx-tip-');
    var open = props.open !== undefined ? props.open : hover;
    var arrow = props.arrow === false ? null : h('svg', { className: 'nx-tip__arrow', viewBox: '0 0 14 7', 'aria-hidden': 'true' },
      h('path', { d: 'M0 0H14L7 7Z' }), h('path', { d: 'M0 0L7 7L14 0' }));
    var trigger = props.children ? React.cloneElement(React.Children.only(props.children), { 'aria-describedby': open ? id : undefined }) : null;
    return h('span', { className: cx('nx', 'nx-tip-wrap', props.className), onMouseEnter: function () { setHover(true); }, onMouseLeave: function () { setHover(false); },
      onFocus: function () { setHover(true); }, onBlur: function () { setHover(false); } },
      trigger,
      open ? h('span', { role: 'tooltip', id: id, className: cx('nx-tip', 'nx-tip--' + placement) }, h('span', { className: 'nx-tip__bubble' }, props.label), arrow) : null);
  }

  function CountBadge(props) {
    var n = props.count;
    var text = typeof n === 'number' && n > 99 ? '99+' : String(n);
    return h('span', { className: cx('nx', 'nx-badge', props.className), 'aria-label': props['aria-label'] }, text);
  }

  function NavItem(props) {
    var trailing = props.badge !== undefined ? h(CountBadge, { count: props.badge, 'aria-label': props.badge + ' new' }) : (props.dot ? h('span', { className: 'nx-nav__dot', 'aria-hidden': 'true' }) : null);
    return h('button', { type: 'button', onClick: props.onClick, disabled: props.disabled, 'aria-current': props.active ? 'page' : undefined, 'aria-label': props.collapsed ? props.label : undefined,
      className: cx('nx', 'nx-nav', props.collapsed && 'nx-nav--collapsed', props.active && 'is-active', props.disabled && 'is-disabled', stateClass(props.state), props.className) },
      h(Icon, { name: props.icon || 'user', size: 20 }),
      props.collapsed ? null : h('span', { className: 'nx-nav__label' }, props.label),
      trailing);
  }

  function SearchBar(props) {
    return h('label', { className: cx('nx', 'nx-search', props.disabled && 'is-disabled', props.className) },
      h(Icon, { name: 'search', size: 18 }),
      h('input', { className: 'nx-search__input', type: 'search', placeholder: props.placeholder || 'Search', value: props.value, defaultValue: props.defaultValue,
        onChange: props.onChange, disabled: props.disabled, 'aria-label': props['aria-label'] || props.placeholder || 'Search' }),
      props.shortcut === false ? null : h('kbd', { className: 'nx-search__kbd' }, props.shortcut || '⌘K'));
  }

  function pageList(page, total) {
    if (total <= 7) { var all = []; for (var i = 1; i <= total; i++) all.push(i); return all; }
    if (page <= 4) return [1, 2, 3, 4, 5, '…', total];
    if (page >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
    return [1, '…', page - 1, page, page + 1, '…', total];
  }
  function Pagination(props) {
    var total = props.total || 10, size = props.size || 'md';
    var s = useState(props.defaultPage || 1), inner = s[0], setInner = s[1];
    var page = props.page !== undefined ? props.page : inner;
    function go(p) { if (p < 1 || p > total) return; if (props.page === undefined) setInner(p); if (props.onChange) props.onChange(p); }
    var cls = 'nx-page nx-page--' + size;
    return h('nav', { className: cx('nx', 'nx-pages', props.container !== 'none' && 'nx-pages--filled', props.className), 'aria-label': props['aria-label'] || 'Pagination' },
      h('button', { type: 'button', className: cls, onClick: function () { go(page - 1); }, disabled: page <= 1, 'aria-label': 'Previous page' }, h(Icon, { name: 'chevronLeft', size: size === 'md' ? 18 : 16 })),
      pageList(page, total).map(function (p, i) {
        if (p === '…') return h('span', { key: 'e' + i, className: cx(cls, 'is-ellipsis'), 'aria-hidden': 'true' }, '…');
        return h('button', { key: p, type: 'button', className: cx(cls, p === page && 'is-selected'), 'aria-current': p === page ? 'page' : undefined, onClick: function () { go(p); } }, String(p));
      }),
      h('button', { type: 'button', className: cls, onClick: function () { go(page + 1); }, disabled: page >= total, 'aria-label': 'Next page' }, h(Icon, { name: 'chevronRight', size: size === 'md' ? 18 : 16 })));
  }


  /* ---------- Select (Dropdown & Select) ---------- */
  function Select(props) {
    var size = props.size || 'large', options = props.options || [], id = useId('nx-sel-');
    var s1 = useState(false), open = props.open !== undefined ? props.open : s1[0], setOpen = s1[1];
    var s2 = useState(props.defaultValue !== undefined ? props.defaultValue : null), inner = s2[0], setInner = s2[1];
    var value = props.value !== undefined ? props.value : inner;
    var s3 = useState(0), active = s3[0], setActive = s3[1];
    function label(o) { return typeof o === 'string' ? o : o.label; }
    function pick(i) { if (props.value === undefined) setInner(i); if (props.onChange) props.onChange(i); setOpen(false); }
    function onKey(e) {
      if (props.disabled) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); else setActive(Math.min(active + 1, options.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (open) pick(active); else setOpen(true); }
      else if (e.key === 'Escape') { setOpen(false); }
    }
    var helper = props.error || props.helper;
    return h('div', { className: cx('nx', 'nx-field', 'nx-select', 'nx-field--' + size, open && 'is-open', props.error && 'is-error', props.disabled && 'is-disabled', props.className) },
      props.label ? h('label', { className: 'nx-field__label', id: id + '-l', htmlFor: id }, props.label, props.optional ? h('span', { className: 'nx-field__optional' }, '(optional)') : null) : null,
      h('div', { className: 'nx-select__anchor' },
        h('button', { type: 'button', id: id, className: 'nx-field__box nx-select__box', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': open ? 'true' : 'false',
          'aria-controls': id + '-list', 'aria-labelledby': props.label ? id + '-l ' + id : undefined, disabled: props.disabled,
          'aria-activedescendant': open ? id + '-o' + active : undefined, onClick: function () { setOpen(!open); }, onKeyDown: onKey, onBlur: function () { if (props.open === undefined) setTimeout(function () { setOpen(false); }, 120); } },
          props.icon ? h(Icon, { name: props.icon, size: size === 'large' ? 20 : 16 }) : null,
          h('span', { className: cx('nx-select__value', value === null && 'is-placeholder') }, value === null ? (props.placeholder || 'Select an option') : label(options[value])),
          h(Icon, { name: 'chevronDown', size: 18, className: 'nx-select__chev' })),
        open ? h('ul', { className: 'nx-select__list', role: 'listbox', id: id + '-list' },
          options.map(function (o, i) {
            return h('li', { key: i, id: id + '-o' + i, role: 'option', 'aria-selected': i === value ? 'true' : 'false', className: cx('nx-select__opt', i === active && 'is-active', i === value && 'is-selected'),
              onMouseDown: function (e) { e.preventDefault(); pick(i); }, onMouseEnter: function () { setActive(i); } }, h('span', null, label(o)), i === value ? h(Icon, { name: 'check', size: 16 }) : null);
          })) : null),
      helper ? h('div', { className: 'nx-field__helper' }, helper) : null);
  }

  /* ---------- Date picker family ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  function sameDay(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function fmtDate(d) { return d ? d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() : ''; }

  function Day(props) {
    var st = props.state || 'default';
    return h('button', { type: 'button', className: cx('nx-day', 'is-' + st), onClick: props.onClick, tabIndex: props.tabIndex, 'aria-pressed': st === 'selected' ? 'true' : undefined,
      'aria-current': st === 'today' ? 'date' : undefined, 'aria-label': props['aria-label'] }, props.label);
  }

  function MonthHeader(props) {
    return h('div', { className: 'nx-dp__head' },
      h('button', { type: 'button', className: 'nx-dp__nav', onClick: props.onPrev, 'aria-label': props.prevLabel }, h(Icon, { name: 'chevronLeft', size: 16 })),
      h('button', { type: 'button', className: 'nx-dp__title', onClick: props.onTitle }, props.title, props.onTitle ? h(Icon, { name: 'chevronDown', size: 16 }) : null),
      h('button', { type: 'button', className: 'nx-dp__nav', onClick: props.onNext, 'aria-label': props.nextLabel }, h(Icon, { name: 'chevronRight', size: 16 })));
  }

  function CalendarGrid(props) {
    var view = props.view, sel = props.value, range = props.range, today = props.today || new Date();
    var first = new Date(view.getFullYear(), view.getMonth(), 1);
    var offset = (first.getDay() + 6) % 7;
    var start = new Date(first); start.setDate(1 - offset);
    var weeks = [];
    for (var w = 0; w < 6; w++) {
      var days = [];
      for (var d = 0; d < 7; d++) {
        var cur = new Date(start); cur.setDate(start.getDate() + w * 7 + d);
        var st = 'default';
        var inRange = range && range[0] && range[1] && cur > range[0] && cur < range[1];
        if (cur.getMonth() !== view.getMonth()) st = 'outside';
        if (inRange) st = 'inrange';
        if (sameDay(cur, today)) st = 'today';
        if (sameDay(cur, sel) || (range && (sameDay(cur, range[0]) || sameDay(cur, range[1])))) st = 'selected';
        days.push(h(Day, { key: d, label: String(cur.getDate()), state: st, 'aria-label': fmtDate(cur), onClick: (function (c) { return function () { if (props.onPick) props.onPick(c); }; })(cur) }));
      }
      if (w === 5 && days[0] && new Date(start.getTime() + 35 * 864e5).getMonth() !== view.getMonth()) break;
      weeks.push(h('div', { key: w, className: 'nx-dp__week' }, days));
    }
    return h('div', { className: 'nx-dp__cal', role: 'grid' },
      h('div', { className: 'nx-dp__week nx-dp__weekdays' }, WEEKDAYS.map(function (x) { return h('span', { key: x, className: 'nx-dp__wd' }, x); })),
      weeks);
  }

  function DatePicker(props) {
    var init = props.value || props.defaultValue || props.month || new Date();
    var s1 = useState(new Date(init.getFullYear(), init.getMonth(), 1)), view = s1[0], setView = s1[1];
    var s2 = useState(props.defaultValue || null), inner = s2[0], setInner = s2[1];
    var s3 = useState(false), months = s3[0], setMonths = s3[1];
    var value = props.value !== undefined ? props.value : inner;
    function pick(d) { if (props.value === undefined) setInner(d); if (props.onChange) props.onChange(d); }
    if (months) return h(MonthPicker, { year: view.getFullYear(), value: view.getMonth(), onChange: function (m, y) { setView(new Date(y, m, 1)); setMonths(false); } });
    return h('div', { className: cx('nx', 'nx-dp', props.className), role: 'dialog', 'aria-label': 'Choose date' },
      h(MonthHeader, { title: MONTHS[view.getMonth()] + ' ' + view.getFullYear(), prevLabel: 'Previous month', nextLabel: 'Next month', onTitle: function () { setMonths(true); },
        onPrev: function () { setView(new Date(view.getFullYear(), view.getMonth() - 1, 1)); }, onNext: function () { setView(new Date(view.getFullYear(), view.getMonth() + 1, 1)); } }),
      h(CalendarGrid, { view: view, value: value, range: props.range, today: props.today, onPick: pick }));
  }

  function MonthPicker(props) {
    var s1 = useState(props.year || new Date().getFullYear()), year = s1[0], setYear = s1[1];
    var now = props.today || new Date();
    var rows = [0, 1, 2, 3].map(function (r) {
      return h('div', { key: r, className: 'nx-mp__row' }, [0, 1, 2].map(function (c) {
        var m = r * 3 + c, st = m === props.value ? 'selected' : (m === now.getMonth() && year === now.getFullYear() ? 'current' : 'default');
        return h('button', { key: m, type: 'button', className: cx('nx-month', 'is-' + st), 'aria-pressed': st === 'selected' ? 'true' : undefined, onClick: function () { if (props.onChange) props.onChange(m, year); } }, MONTHS[m]);
      }));
    });
    return h('div', { className: cx('nx', 'nx-dp', 'nx-mp', props.className), role: 'dialog', 'aria-label': 'Choose month' },
      h(MonthHeader, { title: String(year), prevLabel: 'Previous year', nextLabel: 'Next year', onPrev: function () { setYear(year - 1); }, onNext: function () { setYear(year + 1); } }),
      h('div', { className: 'nx-mp__grid' }, rows));
  }

  function TimeSlot(props) {
    var st = props.selected ? 'selected' : (props.state || 'default');
    return h('button', { type: 'button', className: cx('nx-slot', 'is-' + st), onClick: props.onClick, 'aria-pressed': props.selected ? 'true' : 'false', disabled: props.disabled }, props.label);
  }

  function DateField(props) {
    var s1 = useState(!!props.defaultOpen), open = props.open !== undefined ? props.open : s1[0], setOpen = s1[1];
    var s2 = useState(props.defaultValue || null), inner = s2[0], setInner = s2[1];
    var value = props.value !== undefined ? props.value : inner;
    var text = props.text || (props.range && props.range[0] ? fmtDate(props.range[0]) + ' – ' + fmtDate(props.range[1]) : fmtDate(value));
    return h('div', { className: cx('nx', 'nx-field', 'nx-field--medium', 'nx-datefield', open && 'is-open', props.className), style: { width: 336 } },
      props.label ? h('span', { className: 'nx-field__label' }, props.label) : null,
      h('button', { type: 'button', className: 'nx-field__box nx-datefield__box', 'aria-haspopup': 'dialog', 'aria-expanded': open ? 'true' : 'false', onClick: function () { setOpen(!open); } },
        h(Icon, { name: props.time ? 'clock' : 'calendar', size: 16 }),
        h('span', { className: cx('nx-select__value', !text && 'is-placeholder') }, text || props.placeholder || (props.time ? 'Pick date and time' : 'Pick a date'))),
      open ? (props.time ? h(DateTimePicker, { value: value, onApply: function (d) { if (props.value === undefined) setInner(d); if (props.onChange) props.onChange(d); setOpen(false); }, onCancel: function () { setOpen(false); } })
        : h(DatePicker, { value: value, range: props.range, defaultValue: value, onChange: function (d) { if (props.value === undefined) setInner(d); if (props.onChange) props.onChange(d); setOpen(false); } })) : null);
  }

  function DateTimePicker(props) {
    var today = props.today || new Date();
    var s1 = useState(props.value || today), date = s1[0], setDate = s1[1];
    var s2 = useState(props.time || '10:00'), time = s2[0], setTime = s2[1];
    var slots = props.slots || ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '15:30', '16:00'];
    function quick(n) { var d = new Date(today); d.setDate(d.getDate() + n); setDate(d); }
    return h('div', { className: cx('nx', 'nx-dp', 'nx-dtp', props.className), role: 'dialog', 'aria-label': 'Choose date and time' },
      h('div', { className: 'nx-row', style: { gap: 8 } },
        h(Button, { size: 'tiny', variant: sameDay(date, today) ? 'primary' : 'secondary', onClick: function () { quick(0); } }, 'Today'),
        h(Button, { size: 'tiny', variant: sameDay(date, new Date(today.getTime() + 864e5)) ? 'primary' : 'secondary', onClick: function () { quick(1); } }, 'Tomorrow'),
        h(Button, { size: 'tiny', variant: sameDay(date, new Date(today.getTime() + 7 * 864e5)) ? 'primary' : 'secondary', onClick: function () { quick(7); } }, 'Next week')),
      h('div', { className: 'nx-dp__divider' }),
      h(DatePicker, { value: date, onChange: setDate, today: today, className: 'nx-dp--bare' }),
      h('div', { className: 'nx-dp__divider' }),
      h('div', { className: 'nx-dtp__timehead' }, h('span', { className: 'nx-dtp__timelabel' }, 'Time'), h('span', { className: 'nx-dtp__tz' }, props.timeZone || 'Europe/Vienna')),
      h('div', { className: 'nx-dtp__slots' }, slots.map(function (t) { return h(TimeSlot, { key: t, label: t, selected: t === time, onClick: function () { setTime(t); } }); })),
      props.error ? h('div', { className: 'nx-dtp__error', role: 'alert' }, props.error) : null,
      h('div', { className: 'nx-dtp__foot' },
        h(Button, { size: 'sm', variant: 'ghost', onClick: props.onCancel }, 'Cancel'),
        h(Button, { size: 'sm', disabled: !!props.error, onClick: function () { if (props.onApply) props.onApply(date, time); } }, 'Apply')));
  }

  /* ---------- Sidebar ---------- */
  function SidebarToggle(props) {
    return h('button', { type: 'button', className: cx('nx', 'nx-sbt', stateClass(props.state)), onClick: props.onClick, 'aria-label': props.collapsed ? 'Expand sidebar' : 'Collapse sidebar', 'aria-expanded': props.collapsed ? 'false' : 'true' },
      h(Icon, { name: props.collapsed ? 'chevronRight' : 'chevronLeft', size: 16 }));
  }

  function Sidebar(props) {
    var s1 = useState(!!props.defaultCollapsed), inner = s1[0], setInner = s1[1];
    var collapsed = props.collapsed !== undefined ? props.collapsed : inner;
    var items = props.items || [{ label: 'Dashboard', icon: 'calendar' }, { label: 'Customers', icon: 'user', badge: 6 }, { label: 'Pipeline', icon: 'trendUp' }];
    var bottom = props.bottomItems || [];
    var s2 = useState(props.defaultActive || 0), active = s2[0], setActive = s2[1];
    function nav(it, i, key) { return h(NavItem, { key: key + i, label: it.label, icon: it.icon, badge: it.badge, dot: it.dot, collapsed: collapsed, active: key === 'm' && i === active, onClick: function () { if (key === 'm') setActive(i); } }); }
    return h('aside', { className: cx('nx', 'nx-sb', collapsed && 'is-collapsed', props.className), 'aria-label': 'Main navigation' },
      h('div', { className: 'nx-sb__head' },
        h('div', { className: 'nx-sb__brand' }, h('span', { className: 'nx-sb__mark', 'aria-hidden': 'true' }, 'N'), collapsed ? null : h('span', { className: 'nx-sb__name' }, props.brand || 'Nexa')),
        h(SidebarToggle, { collapsed: collapsed, onClick: function () { var n = !collapsed; if (props.collapsed === undefined) setInner(n); if (props.onCollapsedChange) props.onCollapsedChange(n); } })),
      h('nav', { className: 'nx-sb__menu' }, items.map(function (it, i) { return nav(it, i, 'm'); })),
      h('div', { className: 'nx-sb__spacer' }),
      bottom.length ? h('div', { className: 'nx-sb__menu' }, bottom.map(function (it, i) { return nav(it, i, 'b'); })) : null,
      h('div', { className: 'nx-sb__divider' }),
      h('div', { className: 'nx-sb__user' },
        h('span', { className: 'nx-sb__avatar' }, props.initials || 'KK'),
        collapsed ? null : h('span', { className: 'nx-sb__who' }, h('span', { className: 'nx-sb__uname' }, props.userName || 'Kimiya Kazazi'), h('span', { className: 'nx-sb__urole' }, props.userRole || 'Sales lead'))));
  }

  /* ---------- Cards ---------- */
  var SPARKS = { up: 'M0 30 L18 24 L34 26 L52 14 L70 12 L88 4', down: 'M0 6 L18 10 L34 8 L52 20 L70 22 L88 30', flat: 'M0 18 L18 16 L34 19 L52 17 L70 18 L88 17', wave: 'M0 22 C10 6 22 6 30 18 S50 30 60 16 S80 4 88 10' };
  function StatCard(props) {
    var delta = props.deltaType || 'positive', trend = props.trend || 'up';
    var d = SPARKS[trend];
    var end = trend === 'up' ? [88, 4] : trend === 'down' ? [88, 30] : trend === 'flat' ? [88, 17] : [88, 10];
    return h('div', { className: cx('nx', 'nx-card', 'nx-stat', stateClass(props.state), props.className) },
      h('div', { className: 'nx-stat__head' }, h('span', { className: 'nx-stat__chip' }, h(Icon, { name: props.icon || 'user', size: 18 })), h('span', { className: 'nx-stat__label' }, props.label)),
      h('div', { className: 'nx-stat__row' }, h('span', { className: 'nx-stat__value' }, props.value),
        props.sparkline === false ? null : h('svg', { className: 'nx-stat__spark', width: 88, height: 36, viewBox: '0 0 88 36', 'aria-hidden': 'true' },
          h('path', { className: 'nx-stat__area', d: d + ' L88 36 L0 36 Z' }), h('path', { className: 'nx-stat__line', d: d }), h('circle', { className: 'nx-stat__dot', cx: end[0] - 3, cy: end[1], r: 3.5 }))),
      h('div', { className: 'nx-stat__foot' },
        h('span', { className: cx('nx-stat__delta', 'is-' + delta) }, h(Icon, { name: delta === 'negative' ? 'trendDown' : 'trendUp', size: 14 }), props.delta),
        h('span', { className: 'nx-stat__ctx' }, props.context)));
  }

  var GOAL = { ahead: ['Ahead of pace', 'success'], ontrack: ['On track', 'info'], behind: ['Behind pace', 'warning'], achieved: ['Achieved', 'success'] };
  function GoalCard(props) {
    var st = GOAL[props.status || 'ahead'];
    var pct = Math.max(0, Math.min(100, props.percent !== undefined ? props.percent : 80));
    var exp = props.expectedPercent !== undefined ? props.expectedPercent : 70;
    return h('section', { className: cx('nx', 'nx-goal', props.className), 'aria-label': props.title },
      h('div', { className: 'nx-goal__head' },
        h('div', null, h('div', { className: 'nx-goal__title' }, props.title || 'November goal'), h('div', { className: 'nx-goal__sub' }, props.subtitle || '9 days left')),
        h('span', { className: 'nx-goal__badge nx-goal__badge--' + st[1] }, st[0])),
      h('div', { className: 'nx-goal__amount' }, h('span', { className: 'nx-goal__value' }, props.amount || '€72,400'), h('span', { className: 'nx-goal__of' }, 'of ' + (props.target || '€90,000'))),
      h('div', { className: 'nx-goal__bar', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Goal progress' },
        h('span', { className: 'nx-goal__fill', style: { width: pct + '%' } }), h('span', { className: 'nx-goal__mark', style: { left: exp + '%' }, title: 'Expected by today' })),
      h('div', { className: 'nx-goal__labels' }, h('span', null, pct + '% reached'), h('span', { className: 'nx-goal__muted' }, props.remaining || '€17,600 to go')),
      (props.stats || [['Expected by today', '€63,000'], ['Needed per day', '€1,956'], ['Deals to close', '~2 at avg €14,480'], ['Pipeline coverage', '10× what’s left']]).map(function (r, i) {
        return h('div', { key: i, className: 'nx-goal__stat' }, h('span', { className: 'nx-goal__muted' }, r[0]), h('span', { className: 'nx-goal__strong' }, r[1]));
      }),
      h('div', { className: 'nx-goal__divider' }),
      h('a', { className: 'nx-goal__link', href: props.href || '#' }, props.linkLabel || 'View deals closing this month'));
  }

  function DealCard(props) {
    return h('article', { className: cx('nx', 'nx-card', 'nx-deal', stateClass(props.state), props.className), tabIndex: props.onClick ? 0 : undefined, onClick: props.onClick },
      h('div', { className: 'nx-deal__head' }, h('span', { className: 'nx-avatar nx-avatar--32' }, props.initials || 'NW'),
        h('div', { className: 'nx-deal__info' }, h('div', { className: 'nx-deal__title' }, props.title || 'Onboarding support'), h('div', { className: 'nx-deal__contact' }, props.contact || 'Noah Wilson'))),
      h('div', { className: 'nx-deal__foot' }, h('span', { className: 'nx-deal__amount' }, props.amount || '€12,000'),
        props.showDue === false ? null : h('span', { className: cx('nx-deal__due', props.overdue && 'is-overdue') }, props.overdue ? 'Overdue · ' + (props.due || 'Yesterday') : (props.due || 'Today'))));
  }

  function ContactCard(props) {
    var board = props.type === 'board';
    return h('article', { className: cx('nx', 'nx-card', 'nx-contact', board && 'is-board', props.selected && 'is-selected', stateClass(props.state), props.className) },
      h('div', { className: 'nx-contact__head' }, h('span', { className: 'nx-avatar nx-avatar--48' }, props.initials || 'NW'),
        h('div', { className: 'nx-contact__id' }, h('div', { className: 'nx-contact__name' }, props.name || 'Noah Wilson'), h(Tag, { color: props.statusColor || 'info', size: 'sm' }, props.status || 'New')),
        props.selectable === false ? null : h(Checkbox, { size: 'sm', checked: !!props.selected, onChange: props.onSelect, 'aria-label': 'Select ' + (props.name || 'contact') })),
      h('div', { className: 'nx-contact__facts' },
        h('div', null, h('div', { className: 'nx-contact__k' }, 'Deal value'), h('div', { className: 'nx-contact__v' }, props.dealValue || '€18,500')),
        h('div', null, h('div', { className: 'nx-contact__k' }, h(Icon, { name: 'calendar', size: 12 }), 'Next follow-up'), h('div', { className: cx('nx-contact__v', props.overdue && 'is-overdue') }, props.overdue ? 'Overdue · ' + (props.nextFollowUp || 'Yesterday') : (props.nextFollowUp || 'Tomorrow, 10:00')))),
      board ? null : h('div', { className: 'nx-contact__info' },
        h('div', { className: 'nx-contact__line' }, h(Icon, { name: 'sms', size: 16 }), props.email || 'noah.wilson@northwind.com'),
        h('div', { className: 'nx-contact__line' }, h(Icon, { name: 'call', size: 16 }), props.phone || '+43 660 120 4411'),
        h('div', { className: 'nx-contact__line' }, h(Icon, { name: 'building', size: 16 }), props.company || 'Northwind')),
      h('div', { className: 'nx-contact__foot' },
        h('span', { className: 'nx-contact__owner' }, h('span', { className: 'nx-avatar nx-avatar--24' }, (props.owner || 'Kimiya').slice(0, 1)), props.owner || 'Kimiya'),
        h('span', { className: 'nx-contact__sep', 'aria-hidden': 'true' }),
        h('span', { className: 'nx-contact__last' }, h(Icon, { name: 'clock', size: 16 }), props.lastActivity || '2 h ago')));
  }

  function ContactDrawer(props) {
    var tabs = [{ label: 'Overview' }, { label: 'Activities', count: 3 }, { label: 'Files', count: 2 }];
    return h('aside', { className: cx('nx', 'nx-drawer', props.className), role: 'dialog', 'aria-label': props.name || 'Contact' },
      h('div', { className: 'nx-drawer__head' },
        h('span', { className: 'nx-avatar nx-avatar--48' }, props.initials || 'LF'),
        h('div', { className: 'nx-contact__id', style: { flex: 1 } }, h('div', { className: 'nx-drawer__name' }, props.name || 'Lena Fischer'), h('div', { className: 'nx-drawer__sub' }, props.subtitle || 'Head of Operations · Northwind')),
        h(Button, { variant: 'ghost', size: 'sm', icon: 'close', iconPosition: 'only', label: 'Close', onClick: props.onClose })),
      h('div', { className: 'nx-row', style: { gap: 8 } }, h(Button, { size: 'sm', icon: 'sms' }, 'Email'), h(Button, { size: 'sm', variant: 'secondary', icon: 'call' }, 'Call'), h(Button, { size: 'sm', variant: 'ghost', icon: 'more', iconPosition: 'only', label: 'More actions' })),
      h(Tabs, { items: tabs, size: 'sm', 'aria-label': 'Contact sections' }),
      h('dl', { className: 'nx-drawer__list' }, (props.fields || [['Email', 'lena.fischer@northwind.com'], ['Phone', '+43 660 120 4411'], ['Owner', 'Kimiya'], ['Lead status', 'New'], ['Company', 'Northwind']]).map(function (f, i) {
        return h('div', { key: i, className: 'nx-drawer__item' }, h('dt', null, f[0]), h('dd', null, f[1]));
      })),
      h('div', { className: 'nx-drawer__foot' }, h(Button, { variant: 'ghost', size: 'sm', onClick: props.onClose }, 'Close'), h(Button, { size: 'sm' }, 'Open full record')));
  }

  /* ---------- CRM: shields, stage tracker, empty state ---------- */
  var SHIELD = 'M17.03 0.5L33.57 6.28V20.34C33.57 30.26 26.96 36.88 17.03 40.19C7.11 36.88 0.5 30.26 0.5 20.34V6.28L17.03 0.5Z';
  var SHEEN = 'M17.03 3.2L30.9 8.05V14C24 11.5 10 11.5 3.17 14V8.05L17.03 3.2Z';
  var SHIELD_TYPES = { created: ['blue', 'user'], 'follow-up': ['amber', 'calendar'], status: ['green', 'flash'] };
  function ActivityShield(props) {
    var t = SHIELD_TYPES[props.type || 'created'];
    return h('span', { className: cx('nx', 'nx-shield', 'nx-shield--' + t[0], props.className), role: 'img', 'aria-label': props['aria-label'] || (props.type || 'created') },
      h('svg', { width: 40, height: 43, viewBox: '0 0 35 41', 'aria-hidden': 'true' }, h('path', { className: 'nx-shield__body', d: SHIELD }), h('path', { className: 'nx-shield__sheen', d: SHEEN })),
      h('span', { className: 'nx-shield__icon' }, h(Icon, { name: t[1], size: 18 })));
  }

  var STAGES = [['New', 'blue', 'user'], ['Contacted', 'amber', 'sms'], ['Qualified', 'green', 'flash'], ['Customer', 'violet', 'building']];
  function StageBadge(props) {
    var st = props.state || 'done', col = props.color || 'brand';
    return h('span', { className: cx('nx', 'nx-stage', 'is-' + st, 'nx-stage--' + col, props.className), role: 'img', 'aria-label': (props.label || 'Stage') + ', ' + st },
      st === 'current' ? h('span', { className: 'nx-stage__glow', 'aria-hidden': 'true' }) : null,
      h('svg', { width: 38, height: 41, viewBox: '0 0 35 41', 'aria-hidden': 'true', className: 'nx-stage__svg' }, h('path', { className: 'nx-stage__body', d: SHIELD }), st === 'upcoming' ? null : h('path', { className: 'nx-stage__sheen', d: SHEEN })),
      h('span', { className: 'nx-stage__icon' }, h(Icon, { name: props.icon || 'user', size: 18 })),
      st === 'done' ? h('span', { className: 'nx-stage__check' }, h(Icon, { name: 'check', size: 12 })) : null);
  }

  function LeadStageTracker(props) {
    var cur = props.current !== undefined ? props.current : 1;
    var stages = props.stages || STAGES;
    return h('ol', { className: cx('nx', 'nx-tracker', props.compact && 'is-compact', props.className), 'aria-label': 'Lead stage' },
      h('span', { className: 'nx-tracker__track', 'aria-hidden': 'true' }, h('span', { className: 'nx-tracker__progress', style: { width: (cur / (stages.length - 1)) * 100 + '%' } })),
      stages.map(function (s, i) {
        var st = i < cur ? 'done' : i === cur ? 'current' : 'upcoming';
        var tag = st === 'done' ? h(Tag, { size: 'sm', color: 'success' }, 'Done') : st === 'current' ? h(Tag, { size: 'sm', color: 'info' }, 'Current') : h(Tag, { size: 'sm', variant: 'outlined' }, 'Next');
        return h('li', { key: i, className: 'nx-tracker__step', 'aria-current': st === 'current' ? 'step' : undefined },
          h(StageBadge, { state: st, color: st === 'upcoming' ? 'neutral' : s[1], icon: s[2], label: s[0] }),
          h('span', { className: 'nx-tracker__label' }, s[0]), tag);
      }));
  }

  function EmptyIllustration(props) {
    var animated = props.animated !== false;
    return h('div', { className: cx('nx', 'nx-empty', animated && 'is-animated', props.className) },
      h('svg', { width: 220, height: 150, viewBox: '0 0 220 150', role: 'img', 'aria-label': props['aria-label'] || 'No contacts yet' },
        h('rect', { className: 'nx-empty__card', x: 20, y: 18, width: 180, height: 116, rx: 16 }),
        [0, 1, 2].map(function (i) {
          return h('g', { key: i, className: 'nx-empty__row', style: { animationDelay: (0.25 + i * 0.35) + 's' } },
            h('circle', { className: 'nx-empty__avatar', cx: 46, cy: 46 + i * 32, r: 10 }),
            h('rect', { className: 'nx-empty__line', x: 64, y: 40 + i * 32, width: 90 - i * 18, height: 6, rx: 3 }),
            h('rect', { className: 'nx-empty__line2', x: 64, y: 50 + i * 32, width: 56 - i * 8, height: 5, rx: 2.5 }));
        }),
        h('g', { className: 'nx-empty__badge' }, h('circle', { cx: 186, cy: 26, r: 16 }), h('path', { d: 'M186 18V34M178 26H194', className: 'nx-empty__plus' }))),
      props.title ? h('div', { className: 'nx-empty__title' }, props.title) : null,
      props.description ? h('div', { className: 'nx-empty__desc' }, props.description) : null,
      props.action || null);
  }

  window.NexaDS = { Button: Button, Tag: Tag, TextField: TextField, Checkbox: Checkbox, Tabs: Tabs, Tab: Tab, SegmentedControl: SegmentedControl,
    Tooltip: Tooltip, NavItem: NavItem, CountBadge: CountBadge, SearchBar: SearchBar, Pagination: Pagination, Icon: Icon,
    Select: Select, Day: Day, DatePicker: DatePicker, MonthPicker: MonthPicker, DateField: DateField, TimeSlot: TimeSlot, DateTimePicker: DateTimePicker,
    Sidebar: Sidebar, SidebarToggle: SidebarToggle, StatCard: StatCard, GoalCard: GoalCard, DealCard: DealCard, ContactCard: ContactCard, ContactDrawer: ContactDrawer,
    StageBadge: StageBadge, LeadStageTracker: LeadStageTracker, ActivityShield: ActivityShield, EmptyIllustration: EmptyIllustration };
})();
