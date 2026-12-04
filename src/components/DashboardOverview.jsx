import React, { useState } from 'react';
import { Avatar, Badge, Card, SectionHeading, SegmentedControl } from './ui';

const metrics = [
  ['New leads today', '24', '+6', 'vs. yesterday', 'green', 'profile-2user', [8, 12, 10, 19, 17, 26, 29]],
  ['Follow-ups due', '6', '2 overdue', '4 due today', 'red', 'calendar', [12, 25, 12, 26, 14, 23, 18]],
  ['Open opportunities', '12', '?184,500', 'in pipeline', 'neutral', 'kanban', [15, 16, 14, 16, 15, 17, 15]],
  ['Deals won this month', '5', '+2', 'vs. October', 'green', 'chart', [7, 11, 9, 18, 19, 22, 29]],
];
const revenue = [['Jun', 58], ['Jul', 66], ['Aug', 49], ['Sep', 81], ['Oct', 94], ['Nov', 72.4]];
const stages = [
  ['New inquiry', '4 deals � ?38,000', '+ 2 more deals � ?14,500', [
    ['Onboarding support', 'Noah Wilson', '?12,000', 'Today'],
    ['Annual service plan', 'Sofia Rivera', '?11,500', 'Yesterday'],
  ]],
  ['Needs analysis', '3 deals � ?42,500', '+ 1 more deal � ?11,000', [
    ['CRM migration', 'Daniel Parker', '?18,500', '3:15 PM today'],
    ['Consultation', 'Mia Williams', '?13,000', '4:30 PM today'],
  ]],
  ['Proposal', '3 deals � ?61,000', '+ 1 more deal � ?12,000', [
    ['Enterprise CRM', 'Emma Collins', '?28,000', '10:30 AM today'],
    ['Renewal 2027', 'Liam Turner', '?21,000', 'Overdue'],
  ]],
  ['Negotiation', '2 deals � ?43,000', '', [
    ['Fleet tracking', 'Olivia Brooks', '?24,000', 'Overdue'],
    ['Subscription', 'Sara Morris', '?19,000', '1:00 PM today'],
  ]],
];
const leads = [
  ['Emma Collins', 'Opened the proposal 3 times', 92],
  ['Olivia Brooks', 'Visited the pricing page', 86],
  ['Daniel Parker', 'Replied to your last email', 74],
  ['Noah Wilson', 'Submitted the website form', 61],
];
const activity = [
  ['Email', 'Emma Collins opened "Enterprise CRM proposal"', 'Northstar Labs � 3rd open', 'Today, 9:12 AM'],
  ['Deal', 'Fleet tracking moved to Negotiation', 'Kestrel Logistics � ?24,000', 'Today, 8:40 AM'],
  ['Call', 'You logged a call with Sofia Rivera', 'Annual service plan � follow-up booked', 'Yesterday, 4:05 PM'],
  ['Note', 'You added a note to James Lee', 'Website redesign � marked as won', '18 Nov, 11:20 AM'],
];

const initials = name => name.split(' ').map(part => part[0]).join('');

function Sparkline({ values }) {
  const points = values.map((value, index) => [index * 14 + 2, 35 - value]);
  const line = points.map(point => point.join(',')).join(' ');
  const [lastX, lastY] = points.at(-1);
  return <svg className="sales-sparkline" viewBox="0 0 94 38" aria-hidden="true">
    <polygon points={`2,37 ${line} ${lastX},37`} fill="#eef0f2" />
    <polyline points={line} fill="none" stroke="#1f2937" strokeWidth="1.25" strokeLinejoin="round" />
    <circle cx={lastX} cy={lastY} r="4" fill="#1f2937" />
  </svg>;
}

export function SalesControls() {
  return <div className="sales-controls">
    <div className="sales-filters" aria-label="Sample sales filters">
      {['Pipeline: Sales', 'Date: This month', 'Owner: My records'].map(label =>
        <button key={label} type="button" disabled>{label} <span aria-hidden="true">?</span></button>)}
      <button type="button" disabled>+ More filters</button>
    </div>
    <nav className="sales-views" aria-label="Dashboard sections">
      <a href="#overview" aria-current="true">Sales Overview</a>
      <a href="#activity">My activity</a>
      <a href="#forecast">Forecast</a>
    </nav>
  </div>;
}

export function SalesMetrics() {
  return <section className="metrics sales-metrics" id="overview" aria-label="Sales overview">
    {metrics.map(([label, value, status, description, tone, icon, values]) => <article key={label}>
      <div className="sales-metric-label"><span><img src={`${import.meta.env.BASE_URL}assets/navigation/${icon}.png`} alt="" /></span>{label}</div>
      <div className="sales-metric-value"><b>{value}</b><Sparkline values={values} /></div>
      <div className="metric-status"><Badge tone={tone}>{status}</Badge><span>{description}</span></div>
    </article>)}
  </section>;
}

export function RevenueAndGoal() {
  const [quarterly, setQuarterly] = useState(false);
  const [period, setPeriod] = useState('6');
  const series = quarterly ? [['Jun', 58], ['Q3', 196], ['Q4 to date', 166.4]] : revenue.slice(-Number(period));
  const goal = quarterly ? 270 : 90;
  const max = quarterly ? 300 : 105;
  function exportRevenue() {
    const data = ['Period,Revenue EUR', ...series.map(([label, amount]) => `${label},${amount * 1000}`)].join('\n');
    const url = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'nexa-closed-revenue.csv';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="sales-pair" id="forecast">
    <Card className="sales-revenue">
      <SectionHeading title="Closed revenue" description={`Compared with the ${quarterly ? 'quarterly' : 'monthly'} goal`} action={
        <div className="sales-revenue-controls">
          <SegmentedControl label="Revenue grouping" options={['Monthly', 'Quarterly']}
            value={quarterly ? 'Quarterly' : 'Monthly'} onChange={value => setQuarterly(value === 'Quarterly')} />
          <select aria-label="Revenue date range" value={quarterly ? '6' : period} disabled={quarterly} onChange={event => setPeriod(event.target.value)}>
            <option value="6">Last 6 months</option>
            <option value="3">Last 3 months</option>
          </select>
          <button type="button" className="sales-export" aria-label="Export revenue as CSV" onClick={exportRevenue}>
            <img src={`${import.meta.env.BASE_URL}assets/navigation/export.png`} width="16" height="16" alt="" />
          </button>
        </div>
      } />
      <figure className="sales-chart">
        <div className="sales-chart-plot" style={{ '--goal-level': `${100 - goal / max * 100}%` }}>
          <div className="sales-chart-target"><span>Goal ?{goal}k</span></div>
          {series.map(([label, amount], index) => <div key={label}
            className={`sales-chart-column${index === series.length - 1 ? ' current' : amount > goal ? ' above' : ''}`}
            style={{ '--bar-level': `${amount / max * 100}%` }}>
            <div className="sales-chart-bar"><strong>?{amount}k</strong><span>{Math.round(amount / goal * 100)}%</span></div>
            <span className="sales-chart-period">{label}</span>
          </div>)}
        </div>
        <figcaption className="sales-chart-key">
          <span>November is month to date (1-21 Nov).</span>
          <span><i /> Below goal</span><span><i /> Above goal</span><span><i /> Month to date</span>
        </figcaption>
      </figure>
    </Card>
    <Card className="sales-goal">
      <SectionHeading title="November goal" description="9 days left" action={<Badge tone="green">Ahead of pace</Badge>} />
      <p className="sales-goal-amount"><strong>?72,400</strong> of ?90,000</p>
      <div className="sales-goal-meter"><progress value="72400" max="90000" aria-label="November revenue goal">80%</progress></div>
      <div className="sales-goal-status"><span>80% reached</span><span>?17,600 to go</span></div>
      <dl>
        <div><dt>Expected by today</dt><dd>?63,000</dd></div>
        <div><dt>Needed per day</dt><dd>?1,956</dd></div>
        <div><dt>Deals to close</dt><dd>~2 at avg ?14,480</dd></div>
        <div><dt>Pipeline coverage</dt><dd>10x what's left</dd></div>
      </dl>
      <a className="text-link" href="#pipeline">View deals closing this month <span aria-hidden="true"></span></a>
    </Card>
  </div>;
}

export function DealPipeline() {
  return <Card id="pipeline" className="sales-pipeline">
    <SectionHeading title="Deal pipeline" description="?184,500 across 12 open deals"
      action={<a className="text-link" href="#pipeline-stages">Open pipeline</a>} />
    <div className="sales-stages" id="pipeline-stages">
      {stages.map(([stage, summary, more, deals]) => <section key={stage} className="sales-stage">
        <h3>{stage}</h3><p>{summary}</p>
        {deals.map(([title, contact, value, due]) => <article key={title} className="sales-deal">
          <div className="sales-deal-person"><Avatar round>{initials(contact)}</Avatar><div><strong>{title}</strong><small>{contact}</small></div></div>
          <div className="sales-deal-value"><strong>{value}</strong>{due === 'Overdue' ? <Badge tone="red">{due}</Badge> : <small>{due}</small>}</div>
        </article>)}
        {more && <p className="sales-stage-more">{more}</p>}
      </section>)}
    </div>
  </Card>;
}

export function HotLeads() {
  return <Card className="sales-leads">
    <SectionHeading title="Hot leads" description="Ranked by lead score (0-100)" action={<a className="text-link" href="#crm">View all</a>} />
    <ul>{leads.map(([name, detail, score]) => <li key={name}>
      <Avatar round>{initials(name)}</Avatar><div><strong>{name}</strong><small>{detail}</small></div>
      <Badge tone={score >= 85 ? 'green' : 'neutral'}>{score}</Badge>
    </li>)}</ul>
  </Card>;
}

export function RecentActivity() {
  const [filter, setFilter] = useState('All activity');
  const filters = ['All activity', 'Notes', 'Emails', 'Calls', 'Tasks', 'Meetings'];
  const entries = activity.filter(([type]) => filter === 'All activity' || filter === `${type}s`);
  return <Card id="activity" className="sales-activity">
    <SectionHeading title="Recent activity" description="Calls, emails, meetings and deal changes in one timeline"
      action={<button className="text-link" type="button" onClick={() => setFilter('All activity')}>View all activities</button>} />
    <div className="sales-activity-filters" aria-label="Filter recent activity">
      {filters.map(label => <button key={label} type="button" aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>)}
    </div>
    <ul>{entries.map(([type, title, detail, date]) => <li key={title}>
      <Badge tone="neutral">{type}</Badge><div><strong>{title}</strong><small>{detail}</small></div><small>{date}</small>
    </li>)}</ul>
    {!entries.length && <p className="empty" role="status">No activity in this view.</p>}
  </Card>;
}
