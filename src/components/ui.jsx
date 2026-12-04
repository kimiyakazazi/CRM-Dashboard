import React, { useEffect, useRef } from 'react';

export function Button({ variant = 'primary', size = 'md', children, className = '', ...props }) {
  return <button className={`ui-button ui-button--${size} ${variant} ${className}`.trim()} {...props}>{children}</button>;
}
export function Card({ as: Element = 'section', className = '', children, ...props }) {
  return <Element className={`card ${className}`.trim()} {...props}>{children}</Element>;
}
export function Badge({ tone = 'neutral', size = 'sm', outline = false, children }) {
  return <span className={`ui-tag pill ${tone} ui-tag--${size}${outline ? ' ui-tag--outline' : ''}`}>{children}</span>;
}
export function Avatar({ children, tone = '', round = false }) { return <span className={`avatar ${tone} ${round ? 'round' : ''}`.trim()}>{children}</span>; }
export function SectionHeading({ title, description, action }) { return <div className="section-head"><div><h2>{title}</h2><p>{description}</p></div>{action}</div>; }

export function Field({ label, as: Control = 'input', inputRef, icon, children, className = '', ...props }) {
  return <label className={`ui-field ${className}`.trim()}>
    <span>{label}</span>
    <span className={`ui-field-control${icon ? ' has-icon' : ''}`}>
      {icon}
      <Control ref={inputRef} {...props}>{children}</Control>
    </span>
  </label>;
}

export function SearchField({ inputRef, shortcut, className = '', ...props }) {
  return <label className={`search ui-search ${className}`.trim()}>
    <img src={`${import.meta.env.BASE_URL}assets/contacts/search-normal.png`} alt="" width="18" height="18" />
    <input ref={inputRef} type="search" {...props} />
    {shortcut && <kbd aria-hidden="true">{shortcut}</kbd>}
  </label>;
}

export function Checkbox({ indeterminate = false, className = '', ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return <input ref={ref} type="checkbox" className={`ui-checkbox ${className}`.trim()} {...props} />;
}

export function SegmentedControl({ label, options, value, onChange }) {
  return <div className="ui-segmented" role="group" aria-label={label}>
    {options.map(option => {
      const { id, label: text } = typeof option === 'string' ? { id: option, label: option } : option;
      return <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>{text}</button>;
    })}
  </div>;
}

export function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)
    .filter(number => number === 1 || number === pageCount || Math.abs(number - page) <= 1);
  return <nav className="ui-pagination" aria-label="Pagination">
    <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
    {pages.map((number, index) => <React.Fragment key={number}>
      {index > 0 && number - pages[index - 1] > 1 && <span aria-hidden="true">.</span>}
      <button type="button" aria-label={`Page ${number}`} aria-current={page === number ? 'page' : undefined}
        onClick={() => onChange(number)}>{number}</button>
    </React.Fragment>)}
    <button type="button" disabled={page === pageCount} onClick={() => onChange(page + 1)}>Next</button>
  </nav>;
}
