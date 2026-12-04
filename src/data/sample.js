const customerSeeds = [
  { name: 'Noah Wilson', service: 'Onboarding support', status: 'New', added: 'Today' },
  { name: 'Sofia Rivera', service: 'Annual service plan', status: 'Follow-up', added: 'Yesterday' },
  { name: 'Emma Collins', service: 'Enterprise CRM', status: 'Qualified', added: '19 Nov' },
  { name: 'James Lee', service: 'Website redesign', status: 'Won', added: '18 Nov' },
];

const sampleDetails = {
  'Noah Wilson': {
    company: 'Northwind', email: 'noah.wilson@northwind.com', phone: '+43 660 120 4411',
    dealValue: '18500', followupDate: '2026-12-05T10:00', followupLabel: 'Tomorrow, 10:00',
    owner: 'Kimiya', lastActivity: '2 h ago',
  },
  'Sofia Rivera': {
    company: 'Acme Studio', email: 'sofia@acmestudio.io', phone: '+43 664 553 0182',
    dealValue: '11500', followupDate: '2026-12-05T10:00', followupLabel: 'Tomorrow, 10:00',
    owner: 'Reza', lastActivity: 'Yesterday',
  },
  'Emma Collins': {
    company: 'Fleetly', email: 'emma@fleetly.com', phone: '+43 676 800 1290',
    dealValue: '28000', followupDate: '2026-12-07T09:30', followupLabel: 'Mon, 09:30',
    owner: 'Reza', lastActivity: '5 days ago',
  },
};

export const initialCustomers = customerSeeds.map(customer => ({ ...customer, ...sampleDetails[customer.name] }));

export function enrichLegacySamples(customers) {
  return customers.map(customer => {
    const seed = customerSeeds.find(entry => entry.name === customer?.name && entry.service === customer.service);
    if (!seed || !sampleDetails[seed.name]) return customer;
    const matchesCurrentSeed = customer.status === seed.status && customer.added === seed.added;
    const matchesOriginalSeed = !Object.hasOwn(customer, 'added')
      && customer.status === (seed.name === 'Noah Wilson' ? 'New' : 'Follow-up');
    const hasOnlySeedFields = Object.keys(customer).every(key => Object.hasOwn(seed, key));
    return hasOnlySeedFields && (matchesCurrentSeed || matchesOriginalSeed)
      ? { ...customer, ...sampleDetails[seed.name] }
      : customer;
  });
}
export const followups = [
  ['EC', 'Emma Collins', 'Northstar Labs � Enterprise CRM', 'Today � 10:30 AM'],
  ['SM', 'Sara Morris', 'Digital Lantern � Subscription', 'Today � 1:00 PM'],
  ['DP', 'Daniel Parker', 'Acme Inc. � CRM migration', 'Today � 3:15 PM'],
  ['MW', 'Mia Williams', 'Brightline Agency � Consultation', 'Tomorrow � 11:00 AM'],
];
