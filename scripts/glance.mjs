// The plain facts shown on each homepage card and near the top of each project page.
// Every line must already be true in the project's catalogue entry. Say what works today.
export const glance = {
  readycheck: {
    what: 'Property care and inspection app for short-term rentals and hotels',
    industry: 'Short-term rentals and hotels', for: 'Cleaners and supervisors in the field', buyer: 'Rental operators and cleaning companies',
    where: 'Dubai, UAE · English and Arabic',
    features: ['Guided photos for each room', 'Flags visible issues for a supervisor', 'Retake request for a single room', 'Signed-off handover report'],
    status: 'Web beta you can try. Preparing a first pilot.'
  },
  oris: {
    what: 'AI customer service agent for every customer conversation',
    industry: 'Retail, travel and hospitality, technology, telecoms', for: 'Customer service teams', buyer: 'Heads of customer service and operations',
    where: 'Arabic-speaking markets · Arabic and English',
    features: ['Answers from documents the business uploads', 'Works on WhatsApp and a website chat', 'Replies in Arabic and English', 'Staff can read every chat and reply'],
    status: 'Live app. No verified paying customers yet.'
  },
  manzl: {
    what: 'AI leasing assistant for residential property',
    industry: 'Residential property', for: 'Leasing teams', buyer: 'Property owners, operators and managers',
    where: 'UAE · English and Arabic',
    features: ['Asks for budget, area, move-in date and cheques', 'Proposes a viewing slot', 'Writes a summary for the agent'],
    status: 'Online demo with simulated WhatsApp. No pilot yet.'
  },
  'quote-operations': {
    what: 'AI quoting for equipment distributors',
    industry: 'Distribution, starting with HVAC', for: 'Inside sales and quotation teams', buyer: 'Distributors and equipment suppliers',
    where: 'UAE · Reads English and Arabic requests',
    features: ['Reads a request from text or PDF', 'Suggests products and shows each price source', 'Flags missing details', 'A second person approves every quotation'],
    status: 'Online sample you can try. No pilot yet.'
  },
  stackline: {
    what: 'Equipment health and energy use for chemical plants',
    industry: 'Chemicals (chlorine and caustic soda)', for: 'Maintenance, reliability and process teams', buyer: 'Plant managers',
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
