import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Avatar, Badge, Button, Card, Checkbox, Field, SearchField, SectionHeading, SegmentedControl } from './components';
import Contacts from './components/Contacts';
import Sidebar from './components/Sidebar';
import { DealPipeline, HotLeads, RecentActivity, RevenueAndGoal, SalesControls, SalesMetrics } from './components/DashboardOverview';
import { enrichLegacySamples, initialCustomers } from './data/sample';
import './styles/tokens.css';
import './styles/dashboard.css';
import './styles/sidebar.css';
import './styles/sales.css';
import './styles/components.css';
const icon = (id) => `/assets/figma-${id}.svg`;
const initialFollowups = [
 {name:'Liam Turner',detail:'Helios Energy, renewal 2027',type:'Call',time:'4:00 PM',when:'Overdue, yesterday',overdue:true},
 {name:'Olivia Brooks',detail:'Kestrel Logistics, fleet tracking',type:'Email',time:'9:00 AM',when:'Overdue, today',overdue:true},
 {name:'Emma Collins',detail:'Northstar Labs, enterprise CRM',type:'Call',time:'10:30 AM',when:'Today'},
 {name:'Sara Morris',detail:'Digital Lantern, subscription',type:'Meeting',time:'1:00 PM',when:'Today'},
 {name:'Daniel Parker',detail:'Acme Inc., CRM migration',type:'Call',time:'3:15 PM',when:'Today'},
 {name:'Mia Williams',detail:'Brightline Agency, consultation',type:'Meeting',time:'4:30 PM',when:'Today'}
];
const initials = name => name.split(/\s+/).filter(Boolean).map(s=>s[0]).slice(0,2).join('').toUpperCase();
function CustomerDialog({open,onClose,onSave}) {
 const ref=useRef(null);
 useEffect(()=>{const node=ref.current;if(open&&!node.open)node.showModal();else if(!open&&node.open)node.close()},[open]);
 function submit(e){e.preventDefault();const form=e.currentTarget;onSave(Object.fromEntries(new FormData(form)));form.reset()}
 return <dialog ref={ref} onClose={onClose}><form onSubmit={submit}><div className="dialog-head"><h2>Add customer</h2><button type="button" onClick={onClose} aria-label="Close">x</button></div><p>Add a contact from an incoming call.</p><Field label="Full name" name="name" required autoComplete="name" /><Field label="Phone number" name="phone" required type="tel" autoComplete="tel" /><Field label="Service of interest" name="service" required /><Field label="Status" as="select" name="status"><option>Follow-up</option><option>New</option></Field><div className="dialog-actions"><Button type="button" variant="secondary" onClick={onClose}>Cancel</Button><Button>Save customer</Button></div></form></dialog>
}
function App(){
 const [route,setRoute]=useState(()=>window.location.hash);
 const isContacts=route==='#crm';
 const [customers,setCustomers]=useState(()=>{try{const value=JSON.parse(localStorage.getItem('nexa-customers'));return Array.isArray(value)?enrichLegacySamples(value):initialCustomers}catch{return initialCustomers}});
 const [search,setSearch]=useState(''),[open,setOpen]=useState(false),[notice,setNotice]=useState(''),[tab,setTab]=useState('Today'),[done,setDone]=useState([]);
 const searchRef=useRef(null), inboundRef=useRef(null);
 useEffect(()=>{
   const onNavigate=()=>setRoute(window.location.hash);
   window.addEventListener('hashchange',onNavigate);
   return()=>window.removeEventListener('hashchange',onNavigate);
 },[]);
 useEffect(()=>{
   if(isContacts||!route)return;
   document.getElementById(route.slice(1))?.scrollIntoView();
 },[route,isContacts]);
 function saveContact(customer,index){
   if(index===-1){
     save(customer);
     return;
   }
   const next=customers.map((entry,i)=>i===index?customer:entry);
   setCustomers(next);
   try {
     localStorage.setItem('nexa-customers',JSON.stringify(next));
     setNotice('Contact updated');
   } catch {
     setNotice('Contact updated, but browser storage is unavailable.');
   }
 }
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),4000);return()=>clearTimeout(t)},[notice]);
 useEffect(()=>{const key=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchRef.current?.focus()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 function save(customer){const next=[{...customer,added:'Today'},...customers];setCustomers(next);try{localStorage.setItem('nexa-customers',JSON.stringify(next))}catch{setNotice('Customer added, but browser storage is unavailable.');setOpen(false);return}setOpen(false);setSearch('');setNotice('Customer added successfully')}
 function saveCaller(e){e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));save({...data,status:'Follow-up'});form.reset()}
 const filtered=customers.filter(c=>`${c.name} ${c.service} ${c.status}`.toLowerCase().includes(search.trim().toLowerCase()));
 const calls=customers.filter(c=>c.next && c.when).map(c=>({name:c.name,detail:c.service,type:c.next,time:c.when,when:'Scheduled'}));
 const visible=[...calls,...initialFollowups].filter(f=>tab==='Today'?true:tab==='Overdue'?f.overdue: f.when==='Scheduled');
 return <><div className="app sales-app"><Sidebar isContacts={isContacts} /><div className="workspace"><header><SearchField inputRef={searchRef} shortcut={navigator.platform.startsWith("Mac") ? "?K" : "Ctrl K"} placeholder="Search customers, deals or notes" aria-label="Search customers" value={search} onChange={e=>setSearch(e.target.value)} /><div className="header-actions"><button className="icon-button notification" aria-label="Notifications" onClick={()=>setNotice('No new notifications')}><img src={icon('65a4f')} alt="" /></button><Avatar round>KK</Avatar></div></header>{isContacts ? <Contacts customers={customers} search={search} onSave={saveContact} /> : <main id="dashboard" className="sales-dashboard"><div className="intro"><div><h1>Good morning, Kimiya</h1><p>Saturday, 21 November. You have 6 follow-ups to do: 4 due today and 2 overdue.</p></div><div className="intro-actions"><Button variant="secondary" onClick={()=>inboundRef.current?.focus()}><img src={icon('6c7dc')} alt="" /> Log a call</Button><Button onClick={()=>setOpen(true)}><img src={icon('5e3fd')} alt="" /> Add customer</Button></div></div><SalesControls /><SalesMetrics /><RevenueAndGoal /><DealPipeline /><div className="sales-pair"><Card id="followups"><SectionHeading title="Follow-ups" description="Sorted by time. Overdue items stay on top until you complete them." action={<a className="text-link" href="#activity">View all activities</a>} /><SegmentedControl label="Filter follow-ups" options={["Today","Overdue","Upcoming"].map((id,i)=>({id,label:id+" "+[6,2,9][i]}))} value={tab} onChange={setTab} /><div className="follow-list">{visible.map((f,i)=><div className={`follow ${done.includes(f.name)?'completed':''}`} key={f.name}><Checkbox aria-label={`Complete follow-up for ${f.name}`} checked={done.includes(f.name)} onChange={()=>setDone(d=>d.includes(f.name)?d.filter(n=>n!==f.name):[...d,f.name])}/><Avatar round tone={f.overdue?'red':'blue'}>{initials(f.name)}</Avatar><div className="follow-person"><strong>{f.name}</strong><small>{f.detail}</small></div><Badge tone="neutral">{f.type}</Badge><div className="follow-time"><strong>{f.time}</strong><small className={f.overdue?'urgent':''}>{f.when}</small></div><button className="row-action" aria-label={`Call ${f.name}`} onClick={()=>setNotice('Phone integration is not connected')}><img src={icon('a2829')} alt="" /></button><button className="row-action" aria-label={`Email ${f.name}`} onClick={()=>setNotice('Email integration is not connected')}><img src={icon('e3cc1')} alt="" /></button></div>)}{!visible.length&&<p className="empty">No follow-ups in this view.</p>}</div></Card><Card className="inbound"><h2>Log an inbound call</h2><p>Save the caller while you talk. They are added as a follow-up automatically.</p><form onSubmit={saveCaller}><Field label="Full name" inputRef={inboundRef} name="name" placeholder="e.g. Jordan Lee" required autoComplete="name" /><Field label="Phone number" name="phone" type="tel" placeholder="+43 660 000 0000" required autoComplete="tel" /><Field label="Interested in" as="select" name="service" required defaultValue=""><option value="" disabled>Choose a service</option><option>Enterprise CRM</option><option>Onboarding support</option><option>Annual service plan</option><option>Consultation</option></Field><div className="form-row"><Field label="Next step" as="select" name="next"><option>Follow-up call</option><option>Email</option><option>Meeting</option></Field><Field label="When" as="select" name="when"><option>Tue 10:00</option><option>Tomorrow</option><option>Next week</option></Field></div><Button>� &nbsp; Save caller</Button></form><button className="text-link full-form" onClick={()=>setOpen(true)}>Need more detail? Open the full customer form</button></Card></div><div className="sales-pair"><Card id="customers"><SectionHeading title="Recent customers" description="Added in the last 7 days" action={<a className="text-link" href="#crm">View all customers</a>} /><div className="customer-table"><div className="customer customer-header"><span>Customer</span><span>Interested in</span><span>Status</span><span>Added</span><span /></div>{filtered.map((c,i)=><div className="customer" key={`${c.name}-${i}`}><div className="customer-name"><Avatar round>{initials(c.name)}</Avatar><strong>{c.name}</strong></div><span>{c.service}</span><div><Badge tone={c.status==='New'?'blue':c.status==='Won'?'green':c.status==='Qualified'?'brand':'amber'}>{c.status}</Badge></div><span>{c.added||'-'}</span><img src={icon('5bcc9')} alt="" /></div>)}</div>{filtered.length===0&&<p className="empty">No customers found.</p>}</Card><HotLeads /></div><RecentActivity /></main>}</div></div><CustomerDialog open={open} onClose={()=>setOpen(false)} onSave={save}/><div id="notice" className={notice?'show':''} role="status" aria-live="polite">{notice}</div></>
}
createRoot(document.getElementById('root')).render(<App />);


