import React, { useId, useRef, useState } from 'react';

const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' });
const displayFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' });
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const twoDigits = value => String(value).padStart(2, '0');
const dateKey = date => `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
const parseDay = value => new Date(`${value}T12:00:00`);
const monthStart = date => new Date(date.getFullYear(), date.getMonth(), 1);

export default function DateTimeField({ name, label, defaultValue = '' }) {
  const [value, setValue] = useState(() => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(defaultValue || '')
    && !Number.isNaN(parseDay(defaultValue.slice(0, 10)).valueOf()) ? defaultValue.slice(0, 16) : '');
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('10:00');
  const [month, setMonth] = useState(() => monthStart(new Date()));
  const toggle = useRef(null);
  const panelId = useId();
  const offset = (month.getDay() + 6) % 7;
  const days = Array.from({ length: 42 }, (_, index) => new Date(month.getFullYear(), month.getMonth(), index - offset + 1));
  const today = dateKey(new Date());
  const displayValue = value ? `${displayFormat.format(parseDay(value.slice(0, 10)))}, ${value.slice(11)}` : 'Choose date and time';

  function show() {
    const [nextDay, nextTime] = value.split('T');
    setDay(nextDay);
    setTime(nextTime || '10:00');
    setMonth(monthStart(nextDay ? parseDay(nextDay) : new Date()));
    setOpen(true);
  }

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  function changeMonth(amount) {
    setMonth(current => new Date(current.getFullYear(), current.getMonth() + amount, 1));
  }

  return <div className="ui-date-field" onKeyDown={event => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }}>
    <span>{label}</span>
    <input type="hidden" name={name} value={value} />
    <button ref={toggle} type="button" className="ui-date-trigger" aria-expanded={open} aria-controls={open ? panelId : undefined}
      aria-label={`${label}: ${displayValue}`}
      onClick={open ? close : show}>
      <img src={`${import.meta.env.BASE_URL}assets/navigation/calendar.png`} width="18" height="18" alt="" />
      {displayValue}
    </button>
    {open && <div id={panelId} className="ui-calendar" role="group" aria-label="Choose follow-up date and time">
      <div className="ui-calendar-heading">
        <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)}><</button>
        <strong aria-live="polite">{monthFormat.format(month)}</strong>
        <button type="button" aria-label="Next month" onClick={() => changeMonth(1)}>></button>
      </div>
      <div className="ui-calendar-grid">
        {weekDays.map(weekday => <span key={weekday} aria-hidden="true">{weekday}</span>)}
        {days.map(date => {
          const key = dateKey(date);
          return <button key={key} type="button" className={date.getMonth() === month.getMonth() ? '' : 'outside'}
            aria-label={displayFormat.format(date)} aria-current={key === today ? 'date' : undefined}
            aria-pressed={key === day} onClick={() => setDay(key)}>{date.getDate()}</button>;
        })}
      </div>
      <label className="ui-calendar-time">Time<input type="time" value={time} onChange={event => setTime(event.target.value)} /></label>
      <div className="ui-calendar-actions">
        <button type="button" onClick={() => { setValue(''); close(); }}>Clear</button>
        <button type="button" onClick={close}>Cancel</button>
        <button type="button" disabled={!day || !time} onClick={() => { setValue(`${day}T${time}`); close(); }}>Apply</button>
      </div>
    </div>}
  </div>;
}
