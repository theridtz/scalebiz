/* eslint-disable @typescript-eslint/no-explicit-any */
/* ============ ILLUSTRATIVE EXAMPLE (fictional company) ============ */
export const EXAMPLE_ORG = 'Fieldwork Learning Co.';
/** Raw example (index-based links); normalize() converts it to the id-based Blueprint. */
export const EXAMPLE: any = {
  meta: { org: 'Fieldwork Learning Co. (fictional)', period: 'FY2027' },
  done: { values: true, beliefs: true, purpose: true, bhag: true, customer: true, caps: true, brand: true, goals: true, critical: true, okrs: true, kpis: true },
  values: {
    stage: 3,
    moments: [
      { moment: 'Rebuilt a full programme overnight when a school changed its brief', behaviours: ['Took ownership', 'Raised the risk early', 'Proposed options, not problems'] },
      { moment: 'Shared a failed pilot openly at the team retro', behaviours: ['Admitted what didn’t work', 'Asked for feedback', 'Wrote up the lessons'] },
      { moment: 'Redesigned an activity after watching students disengage', behaviours: ['Watched the learner closely', 'Changed the plan mid-session'] }
    ],
    groups: [{ name: 'Own the Outcome' }, { name: 'Learn Out Loud' }, { name: 'Make It Matter' }],
    assign: {},
    cards: [
      { name: 'Own the Outcome', def: 'We take responsibility for delivering results, not merely completing tasks.', do: ['Follow through', 'Surface problems early', 'Propose solutions'], dont: ['Pass blame', 'Hide mistakes', 'Wait unnecessarily for instructions'], filter: 'Am I taking responsibility or merely completing a task?', ritual: 'Friday “outcome check”: each lead names one result shipped, not one task done.' },
      { name: 'Learn Out Loud', def: 'We share what we are learning, including what did not work.', do: ['Debrief every session within 48 hours', 'Share drafts early', 'Ask for critique'], dont: ['Polish in private', 'Repeat a known mistake', 'Treat feedback as attack'], filter: 'Who else would benefit from knowing this now?', ritual: 'Monthly “fail forward” retro with one shared lesson each.' },
      { name: 'Make It Matter', def: 'Every design choice is judged by its effect on the learner.', do: ['Test activities with real learners', 'Cut what doesn’t serve the outcome', 'Design for application'], dont: ['Add activities to fill time', 'Design for the facilitator’s comfort', 'Skip the debrief'], filter: 'Will the learner do something differently because of this?', ritual: 'Every programme review opens with one learner story.' }
    ]
  },
  beliefs: { cards: [
    { cat: 'People and human potential', believe: 'People learn best through experience.', therefore: 'Design opportunities for application, experimentation and reflection in every programme.', star: true },
    { cat: 'People and human potential', believe: 'Every person has strengths worth building on.', therefore: 'Start every engagement from strengths, not deficits.', star: true },
    { cat: 'Customers and their needs', believe: 'Clients buy change, not workshops.', therefore: 'Measure learning transfer, not just satisfaction.', star: true },
    { cat: 'Industry and the future', believe: 'One-off training days will give way to learning journeys.', therefore: 'Build digital companions that extend learning beyond the room.', star: true },
    { cat: 'Business growth', believe: 'Partnerships scale impact faster than headcount.', therefore: 'Grow through distribution partners before hiring ahead of demand.', star: false }
  ] },
  purpose: {
    who: 'Young people, educators and teams across Singapore and the region', problem: 'Most training is forgotten within weeks and never changes behaviour',
    contribution: 'unlock human potential', impact: 'people who learn, grow and lead with confidence', significance: 'Capable people build stronger schools, workplaces and communities',
    s_contribution: 'unlock human potential', s_people: 'learners and leaders across Asia', s_transformation: 'they transform the way they learn, grow and lead',
    statement: 'We exist to unlock human potential by transforming the way people learn, grow and lead.', custom: true,
    checks: { Meaningful: true, Clear: true, 'Human-centred': true, Enduring: true, Actionable: false },
    examples: ['Every programme ends with a 30-day application commitment.', 'Strengths profiling is built into every school engagement.', 'Facilitators debrief every session within 48 hours to improve the next one.']
  },
  bhag: {
    prompts: { accomplished: 'One million learners have been through a Fieldwork experience.', known: 'The region’s reference point for learning that sticks.', serving: 'Schools, polytechnics and employers in six Asian markets.', impact: 'Measurable gains in confidence and capability for a generation of learners.', evidence: 'Independent studies of learning transfer; partner renewals above 90%.' },
    statement: 'Empower one million unique learners across Asia by 2037.', metric: 'Unique learners reached', target: '1,000,000', year: '2037',
    milestones: [
      { label: 'Long-term destination', year: '2037', value: '1,000,000 learners', note: 'Six markets, digital + live' },
      { label: 'Five-year milestone', year: '2031', value: '250,000 learners', note: 'Three markets, platform-led' },
      { label: 'Three-year milestone', year: '2029', value: '120,000 learners', note: 'Regional partner network' },
      { label: 'One-year milestone', year: '2027', value: '40,000 learners', note: 'Digital companion live' },
      { label: 'Current baseline', year: '2026', value: '18,000 learners', note: 'Singapore schools focus' }
    ]
  },
  customer: {
    name: 'Priya Raman', role: 'Head of Talent Development',
    segment: 'HR and L&D leaders at 300 to 2,000-person companies and schools in Singapore and South-east Asia, with a training budget and a mandate to show impact.',
    context: 'Reports to the CHRO. Runs a lean team of three. Has 18 programmes a year to deliver and a leadership team that keeps asking what changed afterwards.',
    goals: 'Show leadership that development changes behaviour on the job. Build managers fast enough to keep up with growth. Look like a strategic partner, not an events planner.',
    pains: 'Workshops forgotten within a week. Vendors with generic decks. Budget questioned every year. No time to chase follow-up after programmes.',
    motivations: { order: 'high', status: 'high', curiosity: 'high', idealism: 'high', tranquility: 'low', independence: 'low' },
    whyMotivated: 'Order and Status: she needs a plan she can defend upwards. Curiosity: she reads the research and spots fluff. Idealism: she joined HR to grow people. Low Tranquillity: open to new formats if the case is clear. Low Independence: happy to lean on an expert partner.',
    triggers: 'New financial-year budget. Engagement survey results land. A leadership offsite is announced. Rapid hiring of first-time managers.',
    channels: 'LinkedIn. HR and L&D industry events. Referrals from HR peers. School leaders’ networks.',
    quote: 'I don’t need another fun day out. I need people to come back and do something differently.',
    notUs: 'Buyers who want the cheapest one-off team-bonding day with no follow-through.'
  },
  caps: { domains: [
    { name: 'People and Talent', cur: 3, des: 4, imp: 4, ev: 'Strong facilitators; thin bench of designers.', ovr: '' },
    { name: 'Marketing and Brand', cur: 2, des: 4, imp: 3, ev: 'Referral-driven; no consistent content.', ovr: '' },
    { name: 'Sales and Partnerships', cur: 2, des: 5, imp: 5, ev: 'Founder-led sales; zero active partners.', ovr: '' },
    { name: 'Product and Innovation', cur: 3, des: 5, imp: 5, ev: 'Good programmes, built bespoke each time.', ovr: '' },
    { name: 'Operations and Systems', cur: 3, des: 4, imp: 3, ev: 'Checklists exist; scheduling is manual.', ovr: '' },
    { name: 'Customer Experience', cur: 4, des: 5, imp: 4, ev: '86% positive engagement ratings.', ovr: '' },
    { name: 'Technology and Intelligence', cur: 1, des: 4, imp: 5, ev: 'No learner data beyond feedback forms.', ovr: '' },
    { name: 'Financial Management', cur: 3, des: 4, imp: 3, ev: 'Monthly P&L; no programme-level margins.', ovr: '' }
  ], top: [2, 3, 6], dev: {
    2: { challenge: 'All sales depend on the founder.', desired: 'Five active partners generating a third of revenue.', actions: 'Define partner offer; shortlist 20 partners; pilot 2.', resources: 'Partnerships lead (0.5 FTE)', measure: '5 active partners', owner: 'Head of Growth', date: '2027-09-30' },
    3: { challenge: 'Every programme is designed from scratch.', desired: 'A modular programme library covering 70% of requests.', actions: 'Catalogue segments; build 12 core modules.', resources: 'Design sprint time', measure: 'Design time per programme halved', owner: 'Head of Design', date: '2027-06-30' },
    6: { challenge: 'No learner data after the session.', desired: 'A digital companion tracking application at 30 days.', actions: 'Prototype companion; pilot with 3 schools.', resources: 'Dev partner budget', measure: '50% of programmes using companion', owner: 'Product Lead', date: '2027-12-31' }
  } },
  brand: {
    customer: 'School leaders and L&D heads who need programmes that change behaviour, not just fill a day.',
    needs: 'Programmes that engage, transfer to real life, and are delivered without fuss.', frustrations: 'Generic content, no follow-through, last-minute changes.',
    outcomes: 'Students and staff who visibly apply what they learned.', differentiation: 'Experiential design with built-in 30-day application.',
    promises: [
      { title: 'Experiences That Engage', need: 'Participants who are present, not passive', statement: 'Every session is active, social and relevant.', deliver: 'Experiential activities and live facilitation', capability: 'Customer Experience', proof: 'Post-session ratings', kpi: 'Positive participant engagement ratings', unit: '%', current: '86', target: '90' },
      { title: 'Learning That Transfers', need: 'Learning that changes behaviour', statement: 'Participants apply what they learned within 30 days.', deliver: '30-day application commitments and follow-up', capability: 'Technology and Intelligence', proof: '30-day pulse survey', kpi: 'Participants applying learning within 30 days', unit: '%', current: '64', target: '80' },
      { title: 'Delivery You Can Trust', need: 'No surprises for busy schools', statement: 'What we agree is what we deliver, on time.', deliver: 'Project plans and confirmed run-sheets', capability: 'Operations and Systems', proof: 'Delivery log', kpi: 'On-time fulfilment of agreed deliverables', unit: '%', current: '95', target: '98' }
    ]
  },
  goals: { active: 0, expanded: false, list: [
    { title: 'Grow annual learner reach from 18,000 to 40,000', desc: 'Reach more learners through partners and repeatable programmes.', link: 'bhag', baseline: '18000', target: '40000', unit: 'learners', deadline: '2027-12-31', significance: 'First major step towards the one-million BHAG.', owner: 'CEO', sel: 6,
      drivers: [
        { name: 'Lead generation', actions: [{ t: 'Publish monthly case study', o: 'Marketing', d: '2027-03-31', p: 'Medium', done: false, sl: false }, { t: 'Run two educator webinars a term', o: 'Marketing', d: '2027-06-30', p: 'High', done: false, sl: true }], habits: 'Weekly LinkedIn post from a facilitator', resources: 'Content budget', support: 'Design team for visuals', owner: 'Marketing Lead', deadline: '2027-06-30', priority: 'High' },
        { name: 'Sales conversion', actions: [{ t: 'Standardise proposal template', o: 'Growth', d: '2027-02-28', p: 'High', done: true, sl: true }, { t: 'Follow up every proposal within 48h', o: 'Growth', d: '2027-03-31', p: 'Medium', done: false, sl: false }], habits: 'Weekly pipeline review', resources: 'CRM', support: '', owner: 'Head of Growth', deadline: '2027-03-31', priority: 'High' },
        { name: 'Customer retention', actions: [{ t: 'Annual review meeting with every school', o: 'Accounts', d: '2027-11-30', p: 'Medium', done: false, sl: false }, { t: 'Share 30-day impact report after each programme', o: 'Accounts', d: '2027-06-30', p: 'High', done: false, sl: true }], habits: '', resources: '', support: '', owner: 'Accounts Lead', deadline: '', priority: 'Medium' },
        { name: 'Product development', actions: [{ t: 'Build 12 core modules', o: 'Design', d: '2027-06-30', p: 'High', done: false, sl: true }, { t: 'Launch digital companion pilot', o: 'Product', d: '2027-09-30', p: 'High', done: false, sl: false }], habits: '', resources: '', support: '', owner: 'Head of Design', deadline: '', priority: 'High' },
        { name: 'Team capability', actions: [{ t: 'Train 6 associate facilitators', o: 'People', d: '2027-05-31', p: 'Medium', done: false, sl: false }, { t: 'Monthly facilitation masterclass', o: 'People', d: '2027-12-31', p: 'Low', done: false, sl: false }], habits: '', resources: '', support: '', owner: 'People Lead', deadline: '', priority: 'Medium' },
        { name: 'Operational efficiency', actions: [{ t: 'Automate scheduling and logistics', o: 'Ops', d: '2027-04-30', p: 'Medium', done: false, sl: false }, { t: 'Programme-level margin tracking', o: 'Finance', d: '2027-03-31', p: 'Medium', done: false, sl: false }], habits: '', resources: '', support: '', owner: 'Ops Lead', deadline: '', priority: 'Medium' },
        { name: 'Strategic partnerships', actions: [{ t: 'Define partner offer and pricing', o: 'Growth', d: '2027-02-28', p: 'High', done: false, sl: true }, { t: 'Pilot with two distribution partners', o: 'Growth', d: '2027-06-30', p: 'High', done: false, sl: true }, { t: 'Shortlist 20 potential partners', o: 'Growth', d: '2027-01-31', p: 'Medium', done: true, sl: false }], habits: 'Fortnightly partner call', resources: 'Partnerships lead (0.5 FTE)', support: 'CEO introductions', owner: 'Head of Growth', deadline: '2027-06-30', priority: 'High' },
        { name: 'Brand visibility', actions: [{ t: 'Speak at two regional education conferences', o: 'CEO', d: '2027-10-31', p: 'Medium', done: false, sl: false }, { t: 'Refresh website with impact stories', o: 'Marketing', d: '2027-04-30', p: 'Low', done: false, sl: false }], habits: '', resources: '', support: '', owner: 'Marketing Lead', deadline: '', priority: 'Low' }
      ] },
    { title: 'Lift learning transfer from 64% to 80%', desc: 'Make learning stick beyond the workshop day.', link: 'brand:1', baseline: '64', target: '80', unit: '%', deadline: '2027-12-31', significance: 'Delivers Brand Promise 2.', owner: 'Head of Design', sel: 0, drivers: [] },
    { title: 'Launch a digital companion used in 50% of programmes', desc: 'Build the technology capability the BHAG needs.', link: 'cap:6', baseline: '0', target: '50', unit: '%', deadline: '2027-12-31', significance: 'Closes the largest capability gap.', owner: 'Product Lead', sel: 0, drivers: [] }
  ] },
  okrs: {
    objectives: [
      { statement: 'Build a predictable customer acquisition engine.', doneDef: 'Leads, conversion and partner pipeline reported every Monday from one dashboard.', st: 'On Track', supportsCN: true, goal: 0, quarter: 'Q1 2027', owner: 'Head of Growth', start: '2027-01-01', end: '2027-03-31', confidence: 6,
        krs: [
          { s: 'Increase quarterly qualified leads from 40 to 100', b: '40', c: '72', t: '100', u: 'leads', dir: 'up', o: 'Marketing Lead', d: '2027-03-31', st: 'On Track' },
          { s: 'Increase sales conversion from 15% to 25%', b: '15', c: '19', t: '25', u: '%', dir: 'up', o: 'Head of Growth', d: '2027-03-31', st: 'At Risk' },
          { s: 'Increase active strategic partnerships from zero to five', b: '0', c: '2', t: '5', u: 'partners', dir: 'up', o: 'Head of Growth', d: '2027-03-31', st: 'On Track' }
        ] },
      { statement: 'Make learning stick beyond the workshop day.', doneDef: 'Every programme ships with a 30-day application plan and follow-up pulse.', st: 'At Risk', supportsCN: false, goal: 1, quarter: 'Q1 2027', owner: 'Head of Design', start: '2027-01-01', end: '2027-03-31', confidence: 7,
        krs: [
          { s: 'Raise 30-day application rate from 64% to 72%', b: '64', c: '69', t: '72', u: '%', dir: 'up', o: 'Head of Design', d: '2027-03-31', st: 'On Track' },
          { s: 'Reduce programme design turnaround from 15 to 8 days', b: '15', c: '11', t: '8', u: 'days', dir: 'down', o: 'Design Lead', d: '2027-03-31', st: 'At Risk' }
        ] },
      { statement: 'Launch the partner pilot with two distributors.', doneDef: 'Two signed pilot agreements and the first joint programme scheduled.', st: 'On Track', supportsCN: true, goal: 0, quarter: 'Q1 2027', owner: 'CEO', start: '2027-01-01', end: '2027-03-31', confidence: 8, krs: [] }
    ],
    initiatives: [
      { ref: '0|6|1', kr: '0|2', st: 'On Track' }, { ref: '0|0|1', kr: '0|0', st: 'On Track' }, { ref: '0|1|0', kr: '0|1', st: 'Completed' }, { ref: '0|3|0', kr: '1|1', st: 'At Risk' }
    ]
  },
  critical: {
    annual: { name: 'Unique learners reached, rolling 12 months', unit: 'learners', dir: 'up', baseline: '18000', current: '26400', amber: '25000', green: '40000', stretch: '45000', owner: 'CEO', why: 'Reach is the first step to the one-million BHAG, and every other goal feeds it.', link: 'goal:0', period: 'FY2027' },
    quarter: { name: 'Qualified leads this quarter', unit: 'leads', dir: 'up', baseline: '40', current: '72', amber: '70', green: '100', stretch: '120', owner: 'Head of Growth', why: 'Founder-led sales is our biggest constraint; a steady lead flow unlocks reach.', link: 'goal:0', period: 'Q1 2027' }
  },
  kpis: { list: [
    { name: 'Revenue (SGD, millions)', source: 'Business Health', owner: 'CEO', f: 'Monthly', dir: 'up', target: '1.6', current: '1.35', unit: 'SGD M', ovr: '' },
    { name: 'Gross margin', source: 'Business Health', owner: 'Finance', f: 'Monthly', dir: 'up', target: '45', current: '41', unit: '%', ovr: '' },
    { name: 'Cash runway', source: 'Business Health', owner: 'Finance', f: 'Monthly', dir: 'up', target: '6', current: '4', unit: 'months', ovr: '' },
    { name: 'Sales pipeline (SGD, millions)', source: 'Sales & Marketing', owner: 'Head of Growth', f: 'Weekly', dir: 'up', target: '1.0', current: '0.94', unit: 'SGD M', ovr: '' },
    { name: 'Proposals sent', source: 'Sales & Marketing', owner: 'Head of Growth', f: 'Weekly', dir: 'up', target: '8', current: '8', unit: 'per week', ovr: '' },
    { name: 'Customer retention', source: 'Business Health', owner: 'Accounts Lead', f: 'Quarterly', dir: 'up', target: '90', current: '82', unit: '%', ovr: '' },
    { name: 'Employee engagement', source: 'People', owner: 'People Lead', f: 'Quarterly', dir: 'up', target: '8.0', current: '7.4', unit: '/10', ovr: '' },
    { name: 'Programme design turnaround', source: 'Operations', owner: 'Design Lead', f: 'Weekly', dir: 'down', target: '8', current: '11', unit: 'days', ovr: '' }
  ] }
};
