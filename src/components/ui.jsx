import React from 'react';
export function Button({ variant = 'primary', children, className = '', ...props }) {
  return <button className={`${variant} ${className}`.trim()} {...props}>{children}</button>;
}
export function Card({ as: Element = 'section', className = '', children, ...props }) {
  return <Element className={`card ${className}`.trim()} {...props}>{children}</Element>;
}
export function Badge({ tone = 'amber', children }) { return <span className={`pill ${tone}`}>{children}</span>; }
export function Avatar({ children, tone = '', round = false }) { return <span className={`avatar ${tone} ${round ? 'round' : ''}`.trim()}>{children}</span>; }
export function SectionHeading({ title, description, action }) { return <div className="section-head"><div><h2>{title}</h2><p>{description}</p></div>{action}</div>; }
