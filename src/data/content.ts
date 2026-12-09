import type { BlockContent, BlockId } from '../types';

/* ============ CONCEPTUAL CONTENT ============ */
export const CONTENT: Record<BlockId, BlockContent> = {
  values: {
    understand: `<p>Core values are not words for the office wall. They are <strong>behavioural principles</strong>: the small number of non-negotiables that shape how people decide, collaborate and act when nobody is checking.</p><p>Values matter most when things get difficult. A value that costs nothing to keep is a preference. A real value will sometimes cost you a deal, a hire or a shortcut.</p>`,
    compare: [['Aspirational value', 'A word on the wall: “Integrity”.'], ['Behavioural value', 'We surface problems early, even when it is uncomfortable.']],
    connects: 'Values filter how Capabilities are built and how Brand Promises are delivered day to day.',
    links: ['caps', 'brand'],
    unpack: [
      ['Value', 'What matters to us?', 'Name it in plain language your team would actually use.'],
      ['Definition', 'What does this value mean?', 'One sentence. Specific enough to disagree with.'],
      ['Do', 'What behaviours demonstrate it?', 'Observable actions you could catch someone doing.'],
      ['Don’t', 'What behaviours contradict it?', 'The tempting shortcuts the value rules out.'],
      ['Decision filter', 'How should it influence decisions?', 'A question anyone can ask in the moment.'],
      ['Ritual', 'How do we reinforce it regularly?', 'A recurring habit that keeps it alive.']
    ],
    notes: { intent: 'Leaders move from abstract value words to observable, coachable behaviours.', duration: '60–75 minutes', how: ['Pairs share a story of the organisation at its best (8 min).', 'Harvest behaviours on sticky notes; cluster on a wall (15 min).', 'Name clusters as candidate values; dot-vote to 3–5 (15 min).', 'Small groups complete one Value Card each; gallery walk (25 min).'], questions: ['Which value would we keep even if it cost us a client?', 'What do we tolerate today that contradicts this?', 'How would a new hire spot this value in week one?'], pitfalls: ['Generic words (Excellence, Integrity) with no behaviours attached.', 'Too many values; nobody can recall more than five.', 'Describing who we wish we were, not who we are at our best.'], expected: 'Culture Code: 3–5 value cards with Do, Don’t, filter and ritual.' }
  },
  beliefs: {
    understand: `<p>Values and beliefs are often confused. The difference is simple: <strong>beliefs are how we think; values are how we behave.</strong></p><p>Beliefs are the convictions about people, customers and the future that sit underneath your strategy. Making them explicit lets you test them, debate them and build on them deliberately. Each belief should carry a consequence: <em>therefore, we will…</em></p>`,
    compare: [['Belief · how we think', 'People learn best through experience.'], ['Value · how we behave', 'We make it matter for the learner.']],
    connects: 'Beliefs explain your Purpose and shape the kind of BHAG you are willing to chase.',
    links: ['purpose', 'bhag'],
    unpack: [
      ['People & human potential', 'What do we believe about people?', '', ['What do people need to do their best work?', 'Is talent fixed or grown?', 'What do we owe the people who work with us?']],
      ['Customers & their needs', 'What do we believe about customers?', '', ['What do customers really buy from us?', 'What do they misunderstand about their own problem?', 'When do they trust a provider?']],
      ['Industry & the future', 'What do we believe is changing?', '', ['What will be obvious in ten years that is debated today?', 'Which industry habit do we think is wrong?', 'What will customers stop paying for?']],
      ['Value creation', 'What do we believe creates value?', '', ['Where does real value come from in our work?', 'What makes a result last?', 'What is overrated in our field?']],
      ['Business growth', 'What do we believe about growth?', '', ['What kind of growth is healthy for us?', 'What would we refuse to do to grow?', 'Do we grow through scale, depth or partnership?']]
    ],
    notes: { intent: 'Surface the assumptions that already drive decisions, and turn them into commitments.', duration: '45–60 minutes', how: ['Assign each table one belief category (5 min).', 'Silent brainstorm: “We believe that…” statements (10 min).', 'Pressure-test: would a competitor disagree? If not, sharpen (10 min).', 'Add “Therefore, we will…” and shortlist 3–5 (20 min).'], questions: ['Which belief would a competitor disagree with?', 'What have we proven true from our own experience?', 'What does this belief force us to stop doing?'], pitfalls: ['Platitudes everyone agrees with.', 'Beliefs with no “therefore” attached.', 'Confusing beliefs with marketing claims.'], expected: 'Belief Manifesto: 3–5 convictions, each with its strategic implication.' }
  },
  purpose: {
    understand: `<p>Every business can describe <strong>what</strong> it does and <strong>how</strong> it does it. Purpose answers <strong>why</strong> its existence matters, beyond making money.</p><p>A strong purpose is meaningful, clear, human-centred, enduring and actionable. It should still be true in twenty years, and still guide a decision next Tuesday.</p>`,
    compare: [['What we do', 'We run workshops and learning programmes.'], ['How we do it', 'Through experiential, gamified design.'], ['Why it matters', 'To unlock human potential.']],
    connects: 'Purpose is the anchor for the BHAG: the BHAG is your purpose at extraordinary scale.',
    links: ['bhag', 'brand'],
    canvas: true,
    unpack: [
      ['Who', 'Who do we exist to serve?', 'The people whose lives change because we exist.'],
      ['Problem', 'What meaningful problem do we address?', 'The gap, frustration or injustice we refuse to accept.'],
      ['Contribution', 'What unique contribution do we make?', 'What we bring that others do not.'],
      ['Impact', 'What transformation do we create?', 'The before-and-after for the people we serve.'],
      ['Significance', 'Why does this transformation matter?', 'The ripple effect beyond the individual.']
    ],
    notes: { intent: 'Agree one enduring sentence that explains why the organisation exists.', duration: '45 minutes', how: ['Individually complete the five canvas boxes (10 min).', 'Share and merge into one team canvas (10 min).', 'Draft three candidate statements with the sentence builder (15 min).', 'Test against the quality checklist and choose (10 min).'], questions: ['If we disappeared tomorrow, who would miss us and why?', 'Would this still be true in 20 years?', 'Does this help us say no to something?'], pitfalls: ['Describing products instead of impact.', 'Grandiose statements nobody can act on.', 'Wordsmithing too early; agree the idea first.'], expected: 'North Star: one purpose statement plus three ways it shows up in practice.' }
  },
  bhag: {
    understand: `<p>A <strong>Big Hairy Audacious Goal</strong> is a 10–15 year destination so ambitious that reaching it would require the organisation to fundamentally change how it works.</p><p>A good BHAG is clear, measurable and slightly uncomfortable. It is not a forecast. It is a commitment that makes today’s priorities obvious once you work backwards from it.</p>`,
    compare: [['Forecast', 'Grow revenue 10% a year.'], ['BHAG', 'Empower one million unique learners across Asia by 2037.']],
    connects: 'The BHAG sets the size of the Capabilities gap and sets direction for every Annual Goal.',
    links: ['caps', 'goals'],
    unpack: [
      ['Future destination', 'Where will we be?', 'A picture of the organisation at extraordinary success.'],
      ['Scale of ambition', 'How big is big?', 'Roughly 10× today, not 10% more.'],
      ['Industry positioning', 'What will we be known for?', 'Your place in the field when you get there.'],
      ['Customer reach', 'Who and how many?', 'The people and markets you will serve.'],
      ['Impact', 'What will have changed?', 'The difference in the world, not just the business.'],
      ['Measure of success', 'How will we know?', 'One metric everyone can track.'],
      ['Target date', 'By when?', 'A specific year, 10–15 years out.']
    ],
    notes: { intent: 'Commit to one measurable long-range destination and a believable path to it.', duration: '60 minutes', how: ['Future Back visualisation: it is the target year, what happened? (10 min).', 'Groups answer the five prompts (15 min).', 'Converge on one BHAG and one metric (15 min).', 'Work backwards: 5-, 3- and 1-year milestones from today’s baseline (20 min).'], questions: ['Does this BHAG excite people and scare them a little?', 'What would have to be true at the 5-year mark?', 'Is the metric something we can actually count?'], pitfalls: ['A BHAG that is just a revenue target.', 'Vague destinations with no metric.', 'Milestones that jump unrealistically in the final years.'], expected: 'Ambition Map: BHAG, target date, metric and milestone roadmap.' }
  },
  caps: {
    understand: `<p>Ambitious goals require matching organisational capabilities. A capability is the combination of <strong>people, skills, systems, processes, technology and resources</strong> that lets you perform well, repeatedly.</p><p>Most organisations over-invest in strategy and under-invest in capability. This audit shows where you are today, where the ambition needs you to be, and which gaps matter most.</p>`,
    compare: [['Activity', 'We posted on LinkedIn this month.'], ['Capability', 'A repeatable engine that generates qualified leads every week.']],
    connects: 'Capabilities exist to deliver the BHAG and Brand Promises. Your top three become Annual Goals.',
    links: ['bhag', 'brand', 'goals'],
    unpack: [
      ['1 · Non-existent', 'No established capability.', ''], ['2 · Reactive', 'Dependent on individuals and ad hoc efforts.', ''],
      ['3 · Functional', 'Basic working processes exist.', ''], ['4 · Systemised', 'Consistent and repeatable processes.', ''],
      ['5 · Exceptional', 'Demonstrated competitive advantage.', '']
    ],
    domains: ['People and Talent', 'Marketing and Brand', 'Sales and Partnerships', 'Product and Innovation', 'Operations and Systems', 'Customer Experience', 'Technology and Intelligence', 'Financial Management'],
    notes: { intent: 'Agree an honest maturity picture and three capabilities worth building this year.', duration: '75–90 minutes', how: ['Individuals rate current and desired maturity silently (15 min).', 'Reveal and discuss the biggest disagreements first (20 min).', 'Rate strategic importance against the BHAG (10 min).', 'Choose the top three and draft development cards (30 min).'], questions: ['What evidence supports this rating?', 'Which gap, if closed, unlocks the most?', 'What are we good at that no longer matters?'], pitfalls: ['Rating ambition instead of reality.', 'Trying to fix all eight domains at once.', 'No accountable owner for a capability.'], expected: 'Capability Heatmap and Development Roadmap with three initiatives.' }
  },
  brand: {
    understand: `<p>A marketing slogan describes how you want to be seen. An <strong>operational brand promise</strong> describes what customers can count on, every time, and is backed by how you work.</p><p>A real brand promise is <strong>relevant</strong> to the customer, <strong>distinctive</strong> from competitors, <strong>deliverable</strong> by your capabilities and <strong>measurable</strong> with a KPI.</p>`,
    compare: [['Slogan', '“Learning reimagined.”'], ['Brand promise', '80% of participants apply their learning within 30 days.']],
    connects: 'Each promise needs a supporting Capability, and its KPI can become an Annual Goal or OKR.',
    links: ['caps', 'goals', 'okrs'],
    unpack: [
      ['Core customer', 'Who exactly?', 'The customer you are built to delight.'], ['Customer needs', 'What do they need?', 'The jobs they hire you to do.'],
      ['Frustrations', 'What annoys them?', 'What they hate about the alternatives.'], ['Desired outcomes', 'What does success look like?', 'In their words, not yours.'],
      ['Differentiation', 'Why us?', 'What you do that others cannot or will not.'], ['Brand promise', 'What do we guarantee?', 'Short, specific, repeatable.'],
      ['Proof of delivery', 'How do we prove it?', 'Evidence customers can see.'], ['Performance indicator', 'How do we measure it?', 'The KPI that keeps you honest.']
    ],
    notes: { intent: 'Translate customer insight into up to three measurable, deliverable promises.', duration: '60 minutes', how: ['Describe the ideal customer as one real person (10 min).', 'List needs and frustrations; star the top three (10 min).', 'Map where we create distinctive value (10 min).', 'Draft promises with a KPI, current and target (30 min).'], questions: ['Would a customer notice if we broke this promise?', 'Which capability makes this promise deliverable?', 'What is our current performance, honestly?'], pitfalls: ['Promises nobody measures.', 'Promising what competitors also promise.', 'Targets with no current baseline.'], expected: 'Brand Promise Scorecard: up to three promise cards with KPIs.' }
  },
  goals: {
    understand: `<p>The <strong>Harada Method</strong>, developed by Japanese coach Takashi Harada, breaks a single goal into eight supporting areas and eight actions each, a 64-cell map often called the <strong>Open Window 64</strong>.</p><p>This app uses a simplified, Harada-inspired version: keep the eight success drivers, but start with <strong>two to four actions per driver</strong>. Teams can switch on the full 64-action mode when they are ready.</p>`,
    compare: [['Goal', 'Grow learner reach from 18,000 to 40,000.'], ['Driver', 'Strategic partnerships.'], ['Action', 'Sign two distribution partners by June.']],
    connects: 'Goals link to the BHAG, a Capability or a Brand Promise. Shortlisted actions feed your OKR initiatives.',
    links: ['bhag', 'caps', 'okrs'],
    unpack: [
      ['Centre', 'The annual goal', 'One measurable result for this year.'],
      ['Eight drivers', 'What must go right?', 'The eight areas that together make the goal inevitable.'],
      ['Actions', 'What will we do?', 'Two to four concrete actions per driver to start.'],
      ['Habits', 'What will we repeat?', 'Recurring routines that build momentum.'],
      ['90-day shortlist', 'What happens first?', 'The actions you commit to this quarter.']
    ],
    drivers: ['Lead generation', 'Sales conversion', 'Customer retention', 'Product development', 'Team capability', 'Operational efficiency', 'Strategic partnerships', 'Brand visibility'],
    notes: { intent: 'Make each annual goal feel achievable by mapping what must go right.', duration: '60–90 minutes per goal', how: ['Agree the goal statement, baseline and target (10 min).', 'Name eight success drivers; customise the defaults (15 min).', 'Rotate groups around drivers to add 2–4 actions each (30 min).', 'Dot-vote the 90-day shortlist (15 min).'], questions: ['If only three drivers went well, which would they be?', 'Which actions are habits rather than one-off tasks?', 'Who owns each driver?'], pitfalls: ['Drivers that overlap or repeat.', 'Actions that are vague (“improve marketing”).', 'Shortlisting everything for the next 90 days.'], expected: 'Annual Goal Blueprint: one Harada map per goal and a priority action bank.' }
  },
  okrs: {
    understand: `<p>OKRs turn annual goals into a focused 90-day sprint. Keep four ideas distinct:</p>`,
    compare: [['Objective', 'What meaningful outcome do we want?'], ['Key Result', 'How will we know we achieved it?'], ['Initiative', 'What will we do to achieve it?'], ['KPI', 'What ongoing indicator do we monitor?']],
    extra: `<p>Key results are measurable <strong>outcomes</strong>, not tasks. Actions from your Harada maps become initiatives linked to key results; they never become key results themselves.</p>`,
    connects: 'Each objective links to an Annual Goal. Initiatives come from your Harada priority action bank.',
    links: ['goals', 'brand'],
    unpack: [
      ['Objective', 'Qualitative and inspiring', 'Up to three per quarter.'], ['Key Results', 'Two to four per objective', 'Baseline, target, unit, direction.'],
      ['Progress', 'Calculated, not guessed', 'From baseline towards target, can exceed 100%.'], ['Status', 'Your judgement', 'On Track, At Risk, Off Track, Completed, Not Started.'],
      ['Initiatives', 'Linked actions', 'Pulled from Harada maps, linked to a key result.']
    ],
    notes: { intent: 'Agree a focused 90-day sprint with measurable outcomes and clear owners.', duration: '60 minutes', how: ['Review annual goals; choose what must move this quarter (10 min).', 'Draft up to three objectives (10 min).', 'Write 2–4 key results each with baseline and target (25 min).', 'Link initiatives from the action bank; set owners (15 min).'], questions: ['If we hit every KR, is the objective achieved?', 'Is this a result or an activity?', 'How confident are we, 1–10?'], pitfalls: ['Key results that are tasks.', 'Too many objectives.', 'Setting and forgetting; review weekly.'], expected: 'Quarterly OKR Scoreboard with progress, owners and linked initiatives.' }
  }
};

