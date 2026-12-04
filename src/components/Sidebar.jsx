import React, { useState } from 'react';
import { Avatar } from './ui';

const links = [
  ['Home', 'home', '#dashboard'],
  ['Bookmarks', 'bookmark'],
  ['CRM', 'personalcard', '#crm'],
  ['Marketing', 'speaker'],
  ['Content', 'note-text'],
  ['Sales', 'dollar-circle', '#pipeline'],
  ['Commerce', 'wallet'],
  ['Service', 'headphone', '#followups'],
  ['Data Management', 'layer'],
  ['Automation', 'hierarchy'],
  ['Reporting', 'chart', '#forecast'],
];
const supportLinks = [
  ['Settings', 'setting-2'],
  ['Help', 'message-question'],
];

export default function Sidebar({ isContacts }) {
  const [collapsed, setCollapsed] = useState(false);

  function renderLink([label, icon, href]) {
    const active = label === (isContacts ? 'CRM' : 'Home');
    const content = <>
      <img src={`${import.meta.env.BASE_URL}assets/navigation/${icon}.png`} alt="" width="20" height="20" />
      <span className="sidebar-label">{label}</span>
    </>;
    if (!href) return <span key={label} className="sidebar-item unavailable" title={`${label} is unavailable`}>{content}</span>;
    return <a key={label} className={`sidebar-item${active ? ' active' : ''}`} href={href}
      title={label} aria-label={label} aria-current={active ? 'page' : undefined}>{content}</a>;
  }

  return (
    <aside className={`sidebar nexa-sidebar${collapsed ? ' is-collapsed' : ''}`}>
      <div className="sidebar-brand">
        <a href="#dashboard" className="sidebar-logo" aria-label="Nexa dashboard">
          <img className="sidebar-mark" src={`${import.meta.env.BASE_URL}assets/nexa-favicon.png`} alt="" width="32" height="32" />
          <span className="sidebar-wordmark" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}assets/nexa-logo-tile.png`} alt="" width="197" height="67" /></span>
        </a>
        <button type="button" className="sidebar-toggle" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)}>
          <img src={`${import.meta.env.BASE_URL}assets/navigation/menu.png`} alt="" width="16" height="16" />
        </button>
      </div>
      <nav aria-label="Main navigation">{links.map(renderLink)}</nav>
      <div className="sidebar-footer">
        <div className="sidebar-support">{supportLinks.map(renderLink)}</div>
        <div className="profile">
          <Avatar round>KK</Avatar>
          <span className="sidebar-label"><strong>Kimiya Kazazi</strong><small>Sales representative</small></span>
        </div>
      </div>
    </aside>
  );
}
