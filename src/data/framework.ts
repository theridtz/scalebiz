import type { BlockId, BlockMeta, LayerId, LayerMeta } from '../types';

/* ============ LAYERS + BLOCKS ============ */
export const LAYERS: LayerMeta[] = [
  { id: 'identity', n: '01', name: 'Identity', q: 'Who we are', color: '#355A78', anchor: 'identity',
    desc: 'The foundation. How we behave, what we believe and why we exist. Identity rarely changes; it filters every decision above it.' },
  { id: 'direction', n: '02', name: 'Direction', q: 'Where we are going', color: '#65518A', anchor: 'direction',
    desc: 'The long-range destination. One audacious, measurable ambition that tells everyone what extraordinary looks like.' },
  { id: 'advantage', n: '03', name: 'Advantage', q: 'How we win', color: '#23695E', anchor: 'advantage',
    desc: 'What we must become exceptionally good at, and what customers can count on us for, every time.' },
  { id: 'execution', n: '04', name: 'Execution', q: 'How we make it happen', color: '#A36132', anchor: 'execution',
    desc: 'Ambition reverse-engineered into annual goals, daily actions and 90-day measurable outcomes.' }
];

export const BLOCKS: BlockMeta[] = [
  { id: 'values', anchor: 'core-values', n: '01', layer: 'identity', title: 'Core Values', short: 'Values',
    one: 'How we behave.', pos: 'How we behave, especially when things get difficult.',
    q: 'What behaviours are non-negotiable in our organisation?', deliverable: 'Our Culture Code',
    hover: 'Turn aspirational words into observable behaviours, decision filters and rituals.' },
  { id: 'beliefs', anchor: 'beliefs', n: '02', layer: 'identity', title: 'Beliefs', short: 'Beliefs',
    one: 'What we believe.', pos: 'What we believe shapes what we build.',
    q: 'What fundamental convictions guide our thinking and decisions?', deliverable: 'Our Belief Manifesto',
    hover: 'Name the convictions behind your choices, and what each one commits you to do.' },
  { id: 'purpose', anchor: 'purpose', n: '03', layer: 'identity', title: 'Purpose', short: 'Purpose',
    one: 'Why we exist.', pos: 'Our reason for existing beyond making money.',
    q: 'What meaningful difference do we exist to make?', deliverable: 'Our North Star',
    hover: 'Combine who you serve, the change you create and why it matters into one sentence.' },
  { id: 'bhag', anchor: 'bhag', n: '04', layer: 'direction', title: 'BHAG', short: 'BHAG',
    one: 'The extraordinary future we are building.', pos: 'The extraordinary future we are committed to building.',
    q: 'What would extraordinary success look like in 10–15 years?', deliverable: 'Our Ambition Map',
    hover: 'Work backwards from a 10–15 year destination to the milestones that make it real.' },
  { id: 'caps', anchor: 'capabilities', n: '05', layer: 'advantage', title: 'Capabilities', short: 'Capabilities',
    one: 'What we must become exceptionally good at.', pos: 'Build the business capable of achieving the ambition.',
    q: 'What must we become exceptionally good at?', deliverable: 'Capability Heatmap & Roadmap',
    hover: 'Audit maturity across eight domains, see the gaps, and commit to three to build.' },
  { id: 'brand', anchor: 'brand-promise', n: '06', layer: 'advantage', title: 'Brand Promise', short: 'Brand Promise',
    one: 'What customers can consistently expect from us.', pos: 'What customers can consistently count on us for.',
    q: 'Why should customers choose us, trust us and return to us?', deliverable: 'Brand Promise Scorecard',
    hover: 'Write promises you can deliver and measure, not slogans.' },
  { id: 'goals', anchor: 'goals', n: '07', layer: 'execution', title: 'Goals', short: 'Goals · Harada', sub: 'Harada Method',
    one: 'Reverse-engineering our ambitions.', pos: 'Reverse-engineer success into actionable steps.',
    q: 'What needs to happen for us to achieve our most important goals?', deliverable: 'Annual Goal Blueprint',
    hover: 'Put each annual goal at the centre of a 9-grid and map eight drivers of success around it.' },
  { id: 'okrs', anchor: 'okrs', n: '08', layer: 'execution', title: 'OKRs', short: 'OKRs',
    one: 'Measuring what matters now.', pos: 'Turn strategic ambition into measurable execution.',
    q: 'What must move in the next 90 days?', deliverable: 'Quarterly OKR Scoreboard',
    hover: 'Choose up to three objectives a quarter and track the key results that prove progress.' }
];
export const BLOCK = Object.fromEntries(BLOCKS.map(b => [b.id, b])) as Record<BlockId, BlockMeta>;
export const LAYER = Object.fromEntries(LAYERS.map(l => [l.id, l])) as Record<LayerId, LayerMeta>;

