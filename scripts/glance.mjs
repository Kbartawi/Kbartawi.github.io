// The plain facts shown on each homepage card and near the top of each project page.
// Every line must already be true in the project's catalogue entry. Say what works today.
export const glance = {
  readycheck: {
    what: 'Room inspection app for holiday homes and hotels',
    industry: 'Hospitality', for: 'Cleaners and supervisors', buyer: 'Operations managers and cleaning company owners',
    where: 'Dubai, UAE · English and Arabic',
    features: ['Guided photos for each room', 'Flags visible issues for a supervisor', 'Retake request for a single room', 'Signed-off handover report'],
    status: 'Web beta you can try. Preparing a first pilot.'
  },
  oris: {
    what: 'AI customer support on WhatsApp and web chat',
    industry: 'Any business with customer enquiries', for: 'Customer support teams', buyer: 'Support and operations leads',
    where: 'Arabic-speaking markets · Arabic and English',
    features: ['Answers from documents the business uploads', 'Works on WhatsApp and a website chat', 'Replies in Arabic and English', 'Staff can read every chat and reply'],
    status: 'Live app. No verified paying customers yet.'
  },
  manzl: {
    what: 'AI leasing assistant for property teams',
    industry: 'Real estate', for: 'Leasing agents and coordinators', buyer: 'Brokerages and property managers',
    where: 'UAE · English and Arabic',
    features: ['Asks for budget, area, move-in date and cheques', 'Proposes a viewing slot', 'Writes a summary for the agent'],
    status: 'Online demo with simulated WhatsApp. No pilot yet.'
  },
  'quote-operations': {
    what: 'Quotation software for HVAC equipment sales',
    industry: 'HVAC and building equipment', for: 'Salespeople and estimators', buyer: 'Sales directors and quotation managers',
    where: 'UAE · Reads English and Arabic requests',
    features: ['Reads a request from text or PDF', 'Suggests products and shows each price source', 'Flags missing details', 'A second person approves every quotation'],
    status: 'Online sample you can try. No pilot yet.'
  },
  stackline: {
    what: 'Electricity and maintenance planning for chlorine plants',
    industry: 'Chemicals (chlorine and caustic soda)', for: 'Process and maintenance engineers', buyer: 'Plant managers',
    where: 'Middle East · English',
    features: ['Finds the electrolyzer wasting electricity', 'Explains the likely cause', 'Compares when to replace membranes', 'Reads the plant’s own CSV or Excel files'],
    status: 'Offline demo. No plant pilot yet.'
  },
  'dubai-game': {
    what: 'A game world set in Dubai',
    industry: 'Games', for: 'Players interested in Emirati stories',
    where: 'Set in Dubai',
    features: ['Downtown and Marina concept art', 'Early movement and photography prototypes'],
    featuresLabel: 'So far',
    status: 'Future project. Nothing to play yet.'
  },
  frame: {
    what: 'A private daily planner for iPhone',
    industry: 'Personal productivity', for: 'The owner and close friends',
    where: 'Private use · English',
    features: ['Plan the day and week', 'Prayers, routines and tasks together', 'Quick capture with review'],
    status: 'Private pilot. Not for sale.'
  }
};

export function glanceFor(p) {
  const g = glance[p.slug];
  if (!g) throw new Error('Add the plain facts for ' + p.slug + ' in scripts/glance.mjs');
  for (const key of ['what', 'industry', 'for', 'where', 'status']) if (!g[key]?.trim()) throw new Error('Missing ' + key + ' in scripts/glance.mjs for ' + p.slug);
  if (!g.features?.length) throw new Error('Missing features in scripts/glance.mjs for ' + p.slug);
  return g;
}

export const factRows = g => [['Industry', g.industry], ['Who uses it', g.for], ...(g.buyer ? [['Who buys it', g.buyer]] : []), ['Market', g.where]];
