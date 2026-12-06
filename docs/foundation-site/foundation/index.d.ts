// Nexa Foundation — component props (documentation; window.NexaDS)
type IconName = 'search' | 'call' | 'add' | 'sms' | 'user' | 'more' | 'calendar' | 'check' | 'minus' | 'close' | 'chevronLeft' | 'chevronRight' | 'chevronDown' | 'flash' | 'trendUp' | 'trendDown' | 'clock' | 'building';
type ForcedState = 'default' | 'hover' | 'pressed' | 'focus';

export interface IconProps { name: IconName; size?: number; className?: string; }

export interface ButtonProps {
  /** Hierarchy. Figma Style: Primary / Secondary / Ghost / Destructive. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  /** md 44px · sm 36px · tiny 28px. */
  size?: 'md' | 'sm' | 'tiny';
  icon?: IconName;
  /** Figma Icon: Left / Right / Only (None = no icon). */
  iconPosition?: 'left' | 'right' | 'only';
  /** Accessible name for icon-only buttons. */
  label?: string;
  disabled?: boolean;
  /** Forces a look for documentation only. */
  state?: ForcedState;
  onClick?: (e: unknown) => void;
  children?: unknown;
}

export interface TagProps {
  color?: 'neutral' | 'success' | 'warning' | 'error' | 'info';
  variant?: 'filled' | 'outlined' | 'dot';
  size?: 'md' | 'sm';
  icon?: IconName;
  /** Adds a remove button (Figma Type=Action). */
  onRemove?: () => void;
  children?: unknown;
}

export interface TextFieldProps {
  label?: string;
  optional?: boolean;
  placeholder?: string;
  helper?: string;
  /** Error message; turns the field into the Error state. */
  error?: string;
  size?: 'large' | 'medium' | 'small';
  icon?: IconName;
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (e: unknown) => void;
  type?: string;
  state?: 'hover' | 'focused';
}

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  label?: string;
  labelPosition?: 'right' | 'left';
  size?: 'md' | 'sm';
  disabled?: boolean;
  onChange?: (checked: boolean, e: unknown) => void;
  state?: ForcedState;
}

export interface TabItem { label: string; icon?: IconName; count?: number | string; disabled?: boolean; }
export interface TabsProps {
  items: TabItem[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  size?: 'md' | 'sm';
  icons?: boolean;
  panels?: unknown[];
  'aria-label'?: string;
}
export interface TabProps { label: string; selected?: boolean; disabled?: boolean; icon?: IconName; count?: number | string; size?: 'md' | 'sm'; state?: ForcedState; onClick?: () => void; }

export interface SegmentedControlProps {
  options: (string | { label: string; disabled?: boolean })[];
  value?: number | number[];
  defaultValue?: number | number[];
  onChange?: (value: number | number[]) => void;
  size?: 'md' | 'sm';
  selection?: 'single' | 'multiple';
  'aria-label'?: string;
}

export interface TooltipProps { label: string; placement?: 'top' | 'bottom' | 'left' | 'right'; arrow?: boolean; open?: boolean; children: unknown; }

export interface NavItemProps { label: string; icon?: IconName; active?: boolean; disabled?: boolean; collapsed?: boolean; badge?: number; dot?: boolean; onClick?: () => void; state?: ForcedState; }

export interface CountBadgeProps { count: number | string; 'aria-label'?: string; }

export interface SearchBarProps { placeholder?: string; value?: string; defaultValue?: string; onChange?: (e: unknown) => void; shortcut?: string | false; disabled?: boolean; }

export interface PaginationProps { total: number; page?: number; defaultPage?: number; onChange?: (page: number) => void; size?: 'md' | 'sm'; container?: 'filled' | 'none'; }

export interface SelectProps { label?: string; optional?: boolean; placeholder?: string; options: (string | { label: string })[]; value?: number | null; defaultValue?: number; onChange?: (index: number) => void; icon?: IconName; size?: 'large' | 'medium' | 'small'; helper?: string; error?: string; disabled?: boolean; open?: boolean; }
export interface DayProps { label: string; state?: 'default' | 'hover' | 'selected' | 'today' | 'outside' | 'inrange'; onClick?: () => void; }
export interface DatePickerProps { value?: Date; defaultValue?: Date; onChange?: (d: Date) => void; month?: Date; today?: Date; range?: [Date, Date]; }
export interface MonthPickerProps { year?: number; value?: number; today?: Date; onChange?: (month: number, year: number) => void; }
export interface DateFieldProps { label?: string; value?: Date; defaultValue?: Date; onChange?: (d: Date) => void; placeholder?: string; range?: [Date, Date]; time?: boolean; open?: boolean; defaultOpen?: boolean; }
export interface TimeSlotProps { label: string; selected?: boolean; disabled?: boolean; state?: 'default' | 'hover'; onClick?: () => void; }
export interface DateTimePickerProps { value?: Date; time?: string; slots?: string[]; timeZone?: string; error?: string; today?: Date; onApply?: (date: Date, time: string) => void; onCancel?: () => void; }
export interface SidebarItem { label: string; icon?: IconName; badge?: number; dot?: boolean; }
export interface SidebarProps { items?: SidebarItem[]; bottomItems?: SidebarItem[]; defaultActive?: number; collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (c: boolean) => void; brand?: string; initials?: string; userName?: string; userRole?: string; }
export interface SidebarToggleProps { collapsed?: boolean; onClick?: () => void; state?: ForcedState; }
export interface StatCardProps { label: string; value: string; delta?: string; deltaType?: 'positive' | 'negative' | 'neutral'; context?: string; icon?: IconName; trend?: 'up' | 'down' | 'flat' | 'wave'; sparkline?: boolean; state?: 'default' | 'hover'; }
export interface GoalCardProps { title?: string; subtitle?: string; status?: 'ahead' | 'ontrack' | 'behind' | 'achieved'; amount?: string; target?: string; percent?: number; expectedPercent?: number; remaining?: string; stats?: [string, string][]; linkLabel?: string; href?: string; }
export interface DealCardProps { initials?: string; title?: string; contact?: string; amount?: string; due?: string; showDue?: boolean; overdue?: boolean; onClick?: () => void; state?: 'default' | 'hover'; }
export interface ContactCardProps { type?: 'grid' | 'board'; initials?: string; name?: string; status?: string; statusColor?: TagProps['color']; dealValue?: string; nextFollowUp?: string; overdue?: boolean; email?: string; phone?: string; company?: string; owner?: string; lastActivity?: string; selected?: boolean; onSelect?: (checked: boolean) => void; selectable?: boolean; }
export interface ContactDrawerProps { name?: string; initials?: string; subtitle?: string; fields?: [string, string][]; onClose?: () => void; }
export interface StageBadgeProps { state?: 'done' | 'current' | 'upcoming'; color?: 'brand' | 'blue' | 'amber' | 'green' | 'violet' | 'neutral'; icon?: IconName; label?: string; }
export interface LeadStageTrackerProps { current?: number; stages?: [string, 'blue' | 'amber' | 'green' | 'violet', IconName][]; compact?: boolean; }
export interface ActivityShieldProps { type?: 'created' | 'follow-up' | 'status'; 'aria-label'?: string; }
export interface EmptyIllustrationProps { title?: string; description?: string; action?: unknown; animated?: boolean; }
