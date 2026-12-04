import React, { useEffect, useRef, useState } from 'react';
import { Avatar, Badge, Button, Card, Checkbox, Field, Pagination, SearchField, SegmentedControl } from './ui';
import DateTimeField from './DateTimeField';
import '../styles/contacts.css';

const statuses = ['New', 'Contacted', 'Qualified', 'Follow-up', 'Won'];
const views = ['Table', 'Cards', 'Board'];
const tones = { New: 'blue', Contacted: 'amber', Qualified: 'green', Won: 'green' };
const pageSize = 7;
const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 });
const followupFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

function followupText(contact) {
  if (contact.followupLabel) return contact.followupLabel;
  const date = new Date(contact.followupDate);
  return Number.isNaN(date.valueOf()) ? '-' : followupFormat.format(date);
}

function Icon({ name }) {
  return <img className="contact-icon" src={`${import.meta.env.BASE_URL}assets/contacts/${name}.png`} alt="" />;
}

function Status({ value }) {
  return <Badge tone={tones[value] || 'neutral'}>{value || 'New'}</Badge>;
}

function ContactAvatar({ name = '' }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('');
  return <Avatar round>{initials.toUpperCase()}</Avatar>;
}

function ContactDrawer({ customer, owners, onClose, onSave }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function submit(event) {
    event.preventDefault();
    const updated = Object.fromEntries(new FormData(event.currentTarget));
    if (!updated.name.trim()) {
      event.currentTarget.elements.name.focus();
      return;
    }
    onSave({
      ...customer,
      ...updated,
      name: updated.name.trim(),
      followupLabel: updated.followupDate === customer.followupDate ? customer.followupLabel : undefined,
    });
  }

  return (
    <dialog ref={dialog} className="contact-drawer" aria-labelledby="contact-drawer-title"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <form onSubmit={submit}>
        <div className="contact-drawer-header">
          <ContactAvatar name={customer.name} />
          <div><h2 id="contact-drawer-title">{customer.name || 'Add contact'}</h2><Status value={customer.status} /></div>
          <Button type="button" variant="secondary" size="icon" className="icon-button" aria-label="Close contact" onClick={onClose}><Icon name="close-circle" /></Button>
        </div>
        <div className="contact-drawer-body">
          <Card>
            <h3><Icon name="profile-circle" /> Contact details</h3>
            <p>Where to reach this person</p>
            <Field label="Full name" icon={<Icon name="user" />} name="name" required defaultValue={customer.name} autoComplete="name" />
            <Field label="Company" icon={<Icon name="building-3" />} name="company" defaultValue={customer.company} autoComplete="organization" />
            <Field label="Email" icon={<Icon name="sms" />} name="email" type="email" defaultValue={customer.email} autoComplete="email" />
            <Field label="Phone" icon={<Icon name="call" />} name="phone" type="tel" defaultValue={customer.phone} autoComplete="tel" />
            <Field label="Service of interest" name="service" defaultValue={customer.service} />
          </Card>
          <Card>
            <h3><Icon name="dollar-circle" /> Deal &amp; follow-up</h3>
            <p>Value and the next step</p>
            <div className="contact-fields">
              <Field label="Deal value (?)" icon={<Icon name="dollar-circle" />} name="dealValue" type="number" min="0" step="0.01" defaultValue={customer.dealValue} />
              <DateTimeField label="Next follow-up" name="followupDate" defaultValue={customer.followupDate} />
            </div>
          </Card>
          <Card>
            <h3><Icon name="user-tag" /> Ownership</h3>
            <p>Who owns this lead</p>
            <div className="contact-fields">
              <Field label="Lead status" as="select" name="status" defaultValue={customer.status || 'New'}>
                {[...new Set([...statuses, customer.status].filter(Boolean))].map(status => <option key={status}>{status}</option>)}
              </Field>
              <Field label="Owner" as="select" icon={<Icon name="user" />} name="owner" defaultValue={customer.owner || ''}>
                <option value="">Unassigned</option>
                {owners.map(owner => <option key={owner}>{owner}</option>)}
              </Field>
            </div>
          </Card>
        </div>
        <div className="contact-drawer-actions">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button>{customer.name ? 'Save changes' : 'Add contact'}</Button>
        </div>
      </form>
    </dialog>
  );
}

function ContactCard({ contact, layout, selected, onSelect, onEdit }) {
  const isGrid = layout === 'Cards';
  const amount = contact.dealValue;
  const dealValue = amount !== '' && amount != null && Number.isFinite(Number(amount)) ? euro.format(Number(amount)) : '-';
  const details = [
    ['sms', 'Email', contact.email],
    ['call', 'Phone', contact.phone],
    ['building-3', 'Company', contact.company],
  ];
  return (
    <Card as="article" className={`contact-record contact-record--${layout.toLowerCase()}${selected ? ' is-selected' : ''}`}>
      <div className="contact-record-heading">
        <ContactAvatar name={contact.name} />
        <div className="contact-record-identity">
          <button type="button" className="contact-name" onClick={onEdit}>{contact.name}</button>
          <Status value={contact.status} />
        </div>
        {isGrid && <Checkbox aria-label={`Select ${contact.name}`} checked={selected} onChange={onSelect} />}
      </div>
      {isGrid ? <>
        <dl className="contact-record-facts">
          <div><dt>Deal value</dt><dd>{dealValue}</dd></div>
          <div><dt>Next follow-up</dt><dd>{followupText(contact)}</dd></div>
        </dl>
        <ul className="contact-record-details">{details.map(([name, label, value]) => (
          <li key={name}><Icon name={name} /><span className="contact-sr-only">{label}: </span><span>{value || '-'}</span></li>
        ))}</ul>
        <footer className="contact-record-footer">
          <span><span className="contact-owner-icon"><Icon name="user" /></span>{contact.owner || 'Unassigned'}</span>
          <span><Icon name="clock" />{contact.lastActivity || 'No activity'}</span>
        </footer>
      </> : <ul>
        {contact.company && <li><Icon name="building-3" />{contact.company}</li>}
        {contact.owner && <li><Icon name="user" />{contact.owner}</li>}
      </ul>}
    </Card>
  );
}

export default function Contacts({ customers, search: globalSearch, onSave }) {
  const [view, setView] = useState('Table');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [owner, setOwner] = useState('');
  const [sorted, setSorted] = useState(false);
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [selected, setSelected] = useState([]);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const owners = [...new Set(['Kimiya', 'Reza', ...customers.map(customer => customer.owner).filter(Boolean)])];
  const queries = [globalSearch, search].map(query => query.trim().toLowerCase());
  const matches = customers.map((customer, index) => ({ customer, index })).filter(({ customer }) => {
    const text = [customer.name, customer.email, customer.company, customer.phone, customer.service, customer.status].join(' ').toLowerCase();
    return queries.every(query => text.includes(query))
      && (!status || (customer.status || 'New') === status)
      && (!owner || customer.owner === owner);
  });
  if (sorted) matches.sort((a, b) => a.customer.name.localeCompare(b.customer.name));
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const currentMatches = matches.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const selectedOnPage = currentMatches.filter(({ customer }) => selected.includes(customer)).length;
  const allSelected = currentMatches.length > 0 && selectedOnPage === currentMatches.length;
  const toggleSelection = customer => setSelected(current => current.includes(customer)
    ? current.filter(item => item !== customer) : [...current, customer]);
  const renderCard = ({ customer, index }) => (
    <ContactCard key={index} contact={customer} layout={view} selected={selected.includes(customer)}
      onSelect={() => toggleSelection(customer)} onEdit={() => setEditing(index)} />
  );

  return (
    <main className="contacts-page" id="crm">
      <div className="intro">
        <div><h1>Contacts</h1><p>Manage your contacts and follow-ups.</p></div>
        <Button onClick={() => setEditing(-1)}><Icon name="add" /> Add contact</Button>
      </div>
      <Card className="contacts-panel">
        <div className="contacts-toolbar">
          <SearchField aria-label="Search contacts" placeholder="Search by name, email or company" value={search}
            onChange={event => { setSearch(event.target.value); setPage(1); }} />
          <Button variant="secondary" size="icon" className="icon-button" aria-label="Filters" aria-expanded={filtersVisible} onClick={() => setFiltersVisible(!filtersVisible)}><Icon name="filter" /></Button>
          <Button variant="secondary" size="icon" className="icon-button" aria-label="Sort contacts by name" aria-pressed={sorted} onClick={() => { setSorted(!sorted); setPage(1); }}><Icon name="sort" /></Button>
        </div>
        <div className="contacts-toolbar contacts-views">
          {filtersVisible && <div className="contact-filter-options">
            <select aria-label="Contact owner" value={owner} onChange={event => { setOwner(event.target.value); setPage(1); }}>
              <option value="">Contact owner</option>{owners.map(value => <option key={value}>{value}</option>)}
            </select>
            <select aria-label="Lead status" value={status} onChange={event => { setStatus(event.target.value); setPage(1); }}>
              <option value="">Lead status</option>{[...new Set([...statuses, ...customers.map(customer => customer.status).filter(Boolean)])].map(value => <option key={value}>{value}</option>)}
            </select>
          </div>}
          <SegmentedControl label="Contact layout" options={views} value={view} onChange={value => { setView(value); setPage(1); }} />
        </div>
        {view === 'Table' && (
          <div className="contact-table-wrap">
            <table className="contact-table">
              <thead><tr>
                <th scope="col"><Checkbox aria-label="Select all visible contacts" checked={allSelected} indeterminate={selectedOnPage > 0 && !allSelected}
                  onChange={() => setSelected(current => allSelected
                    ? current.filter(customer => !currentMatches.some(match => match.customer === customer))
                    : [...new Set([...current, ...currentMatches.map(match => match.customer)])])} /></th>
                {['Name', 'Email', 'Phone', 'Lead status', 'Company', 'Owner', 'Last activity'].map(label => <th key={label} scope="col">{label}</th>)}
              </tr></thead>
              <tbody>{currentMatches.map(({ customer, index }) => <tr key={index}>
                <td><Checkbox aria-label={`Select ${customer.name}`} checked={selected.includes(customer)}
                  onChange={() => toggleSelection(customer)} /></td>
                <td><button className="contact-name" onClick={() => setEditing(index)}><ContactAvatar name={customer.name} />{customer.name}</button></td>
                <td>{customer.email || '-'}</td><td>{customer.phone || '-'}</td><td><Status value={customer.status} /></td>
                <td>{customer.company || '-'}</td><td>{customer.owner || '-'}</td><td>{customer.lastActivity || '-'}</td>
              </tr>)}</tbody>
            </table>
          </div>
        )}
        {view === 'Cards' && <div className="contact-card-grid">{currentMatches.map(renderCard)}</div>}
        {view === 'Board' && <div className="contact-board">
          {[...new Set([...statuses, ...matches.map(({ customer }) => customer.status).filter(Boolean)])].map(value => {
            const column = matches.filter(({ customer }) => (customer.status || 'New') === value);
            return <section key={value}><h2>{value} <span>{column.length}</span></h2>{column.map(renderCard)}</section>;
          })}
        </div>}
        <div className="contact-list-footer">
          <p className="contact-result-count" role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? 'contact' : 'contacts'}` : 'No contacts found.'}</p>
          {view !== 'Board' && <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />}
        </div>
      </Card>
      {editing !== null && <ContactDrawer customer={customers[editing] || {}} owners={owners} onClose={() => setEditing(null)}
        onSave={customer => { onSave(customer, editing); setEditing(null); }} />}
    </main>
  );
}
