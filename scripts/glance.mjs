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
    what: 'AI customer service agent in Arabic and English',
    industry: 'Retail, travel and hospitality, technology, telecoms', for: 'Customer service teams', buyer: 'Heads of customer service and operations',
    where: 'Arabic-speaking markets · Arabic and English',
    features: ['Answers from documents the business uploads', 'Works in a chat on the business’s website', 'Replies in Arabic and English', 'Staff can read every chat and reply'],
    status: 'Live on web chat. WhatsApp is switched off. No verified paying customers yet.'
  },
  manzl: {
    what: 'AI leasing assistant for residential property',
    industry: 'Residential property', for: 'Leasing teams', buyer: 'Property owners, operators and managers',
    where: 'UAE · English and Arabic',
    features: ['Demo asks for budget, area, move-in date and cheques', 'Proposes a viewing slot', 'Writes a summary for the agent'],
    status: 'Guided demo with simulated WhatsApp. Team product not released. No customers.'
  },
  'quote-operations': {
    what: 'AI quoting for equipment distributors',
    industry: 'Distribution, starting with HVAC', for: 'Inside sales and quotation teams', buyer: 'Distributors and equipment suppliers',
    where: 'UAE',
    features: ['Shows a prepared sample request', 'Suggests products and shows each price source', 'Flags missing details', 'A second person approves every quotation'],
    status: 'Online sample you can try. Team product not released. No verified customers.'
  },
  stackline: {
    what: 'Equipment health and energy use for chemical plants',
    industry: 'Chemicals (chlorine and caustic soda)', for: 'Maintenance, reliability and process teams', buyer: 'Plant managers',
    where: 'Middle East · English',
    features: ['Finds the electrolyzer wasting electricity', 'Explains the likely cause', 'Compares when to replace membranes', 'Opens CSV or Excel readings, for testing only'],
    status: 'Offline demo with invented data. Not released. Not for plant decisions.'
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
