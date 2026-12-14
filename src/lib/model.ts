import type { Action, Belief, Blueprint, CapDomain, CoreCustomer, CriticalNumber, Driver, Goal, Initiative, KPI, KeyResult, Moment, Objective, Promise_, ValueCardData } from '../types';
import { CONTENT } from '../data/content';
import { EXAMPLE } from '../data/example';

export const uid = (): string => Math.random().toString(36).slice(2, 9);
export const clone = <T,>(o: T): T => JSON.parse(JSON.stringify(o)) as T;

export const blankValue = (): ValueCardData => ({ id: uid(), name: '', def: '', do: ['', '', ''], dont: ['', '', ''], filter: '', ritual: '' });
export const blankMoment = (): Moment => ({ id: uid(), moment: '', behaviours: [] });
export const blankBelief = (): Belief => ({ id: uid(), cat: 'People and human potential', believe: '', therefore: '', star: false });
export const blankPromise = (): Promise_ => ({ id: uid(), title: '', need: '', statement: '', deliver: '', capability: '', proof: '', kpi: '', unit: '%', current: '', target: '' });
export const blankAction = (): Action => ({ id: uid(), t: '', o: '', d: '', p: 'Medium', done: false, sl: false });
export const blankDriver = (name = ''): Driver => ({ id: uid(), name, actions: [blankAction(), blankAction()], habits: '', resources: '', support: '', owner: '', deadline: '', priority: 'Medium' });
export const blankGoal = (): Goal => ({ id: uid(), title: '', desc: '', alignment: '', link: '', baseline: '', target: '', unit: '', deadline: '', significance: '', owner: '', sel: 0, drivers: (CONTENT.goals.drivers || []).map(blankDriver) });
export const blankKR = (): KeyResult => ({ id: uid(), s: '', b: '', c: '', t: '', u: '', dir: 'up', o: '', d: '', st: 'Not Started' });
export const blankObjective = (): Objective => ({ id: uid(), statement: '', doneDef: '', goal: '', quarter: '', owner: '', start: '', end: '', confidence: 5, st: 'Not Started', supportsCN: false, krs: [] });
export const blankInit = (): Initiative => ({ id: uid(), ref: '', kr: '', st: 'Not Started' });
export const blankDomain = (name = ''): CapDomain => ({ id: uid(), name, cur: 0, des: 0, imp: 0, ev: '', ovr: '' });
export const blankCN = (): CriticalNumber => ({ name: '', unit: '', dir: 'up', baseline: '', current: '', amber: '', green: '', stretch: '', owner: '', why: '', link: '', period: '' });
export const blankKPI = (name = '', source = 'Business Health'): KPI => ({ id: uid(), name, source, owner: '', f: 'Monthly', dir: 'up', target: '', current: '', unit: '', ovr: '' });
export const KPI_SOURCES = ['Business Health', 'Sales & Marketing', 'Operations', 'People', 'Capabilities', 'Other'];
export const blankCustomer = (): CoreCustomer => ({ name: '', role: '', segment: '', context: '', goals: '', pains: '', motivations: {}, whyMotivated: '', triggers: '', channels: '', quote: '', notUs: '' });
export const MILESTONES = ['Long-term destination', 'Five-year milestone', 'Three-year milestone', 'One-year milestone', 'Current baseline'];

export function blank(): Blueprint {
  return {
    v: 1, meta: { org: '', period: '', updated: null, fromExample: false }, done: {},
    values: { stage: 1, moments: [blankMoment()], groups: [], assign: {}, cards: [blankValue(), blankValue(), blankValue()] },
    beliefs: { cards: [blankBelief(), blankBelief(), blankBelief()] },
    purpose: { who: '', problem: '', contribution: '', impact: '', significance: '', s_contribution: '', s_people: '', s_transformation: '', statement: '', custom: false, checks: {}, examples: ['', '', ''] },
    bhag: { prompts: { accomplished: '', known: '', serving: '', impact: '', evidence: '' }, statement: '', metric: '', target: '', year: '', milestones: MILESTONES.map(label => ({ label, year: '', value: '', note: '' })) },
    customer: blankCustomer(),
    caps: { domains: (CONTENT.caps.domains || []).map(n => blankDomain(n)), top: [], dev: {} },
    brand: { stage: 1, customer: '', needs: '', frustrations: '', outcomes: '', differentiation: '', promises: [blankPromise()] },
    goals: { active: 0, expanded: false, list: [blankGoal()] },
    critical: { annual: blankCN(), quarter: blankCN() },
    okrs: { objectives: [blankObjective()], initiatives: [] },
    kpis: { list: ['Revenue', 'Gross margin', 'Cash flow', 'Sales pipeline', 'Customer retention', 'Employee engagement'].map(n => blankKPI(n)) },
    ui: { bpView: 'compact', healthOpen: false }
  };
}

type Loose = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Fill gaps, assign ids and convert index-based references (from the example or older files) to ids. */
export function normalize(input: Loose): Blueprint {
  const d = clone(input);
  const b = blank() as unknown as Loose;
  const out: Loose = { ...b, ...d };
  for (const k of ['meta', 'values', 'beliefs', 'purpose', 'bhag', 'customer', 'caps', 'brand', 'goals', 'okrs', 'ui', 'critical', 'kpis']) out[k] = { ...b[k], ...(d[k] || {}) };
  out.critical.annual = { ...blankCN(), ...(out.critical.annual || {}) }; out.critical.quarter = { ...blankCN(), ...(out.critical.quarter || {}) };
  out.bhag.prompts = { ...b.bhag.prompts, ...(out.bhag.prompts || {}) };
  out.customer.motivations = { ...(out.customer.motivations || {}) };
  out.done = d.done || {};
  const idify = (arr: Loose[] | undefined) => (arr || []).forEach(x => { if (x && typeof x === 'object' && !x.id) x.id = uid(); });
  idify(out.values.cards); idify(out.values.moments); idify(out.values.groups); idify(out.beliefs.cards);
  out.values.cards.forEach((c: Loose) => { c.do = [...(c.do || []), '', '', ''].slice(0, 3); c.dont = [...(c.dont || []), '', '', ''].slice(0, 3); });
  idify(out.caps.domains); idify(out.brand.promises); idify(out.goals.list); idify(out.okrs.objectives); idify(out.okrs.initiatives);
  /* v1 saves kept a separate Business Health list: it becomes the KPI list */
  if (!d.kpis && Array.isArray(d.health)) out.kpis = { list: d.health.map((h: Loose) => ({ ...blankKPI(h.name || '', 'Business Health'), owner: h.o || '', f: h.f || 'Monthly', target: h.t || '', current: h.c || '' })) };
  out.kpis.list = (out.kpis.list || []).map((k: Loose) => ({ ...blankKPI(), ...k })); idify(out.kpis.list);
  delete out.health;
  if (!out.bhag.milestones || out.bhag.milestones.length !== 5) out.bhag.milestones = b.bhag.milestones;
  const doms: Loose[] = out.caps.domains;
  out.caps.top = (out.caps.top || []).map((t: string | number) => (typeof t === 'number' ? doms[t]?.id : t)).filter(Boolean);
  const dev: Loose = {}; Object.entries(out.caps.dev || {}).forEach(([k, v]) => { const id = /^\d+$/.test(k) ? doms[+k]?.id : k; if (id) dev[id] = v; }); out.caps.dev = dev;
  out.goals.list.forEach((g: Loose) => {
    g.drivers = g.drivers || [];
    while (g.drivers.length < 8) g.drivers.push(blankDriver((CONTENT.goals.drivers || [])[g.drivers.length]));
    g.drivers.forEach((dr: Loose) => { if (!dr.id) dr.id = uid(); idify(dr.actions); });
    if (g.link && /^cap:\d+$/.test(g.link)) g.link = 'cap:' + (doms[+g.link.slice(4)]?.id || '');
    if (g.link && /^brand:\d+$/.test(g.link)) g.link = 'brand:' + (out.brand.promises[+g.link.slice(6)]?.id || '');
    if (g.alignment == null) g.alignment = '';
  });
  out.okrs.objectives = out.okrs.objectives.map((o: Loose) => ({ ...blankObjective(), ...o, id: o.id || uid() }));
  out.okrs.objectives.forEach((o: Loose) => { idify(o.krs); if (typeof o.goal === 'number') o.goal = out.goals.list[o.goal]?.id || ''; });
  for (const cn of [out.critical.annual, out.critical.quarter]) if (/^goal:\d+$/.test(cn.link)) cn.link = 'goal:' + (out.goals.list[+cn.link.slice(5)]?.id || '');
  out.okrs.initiatives.forEach((it: Loose) => {
    if (it.ref && it.ref.includes('|')) { const [g, dr, a] = it.ref.split('|').map(Number); it.ref = out.goals.list[g]?.drivers[dr]?.actions[a]?.id || ''; }
    if (it.kr && it.kr.includes('|')) { const [o, k] = it.kr.split('|').map(Number); it.kr = out.okrs.objectives[o]?.krs[k]?.id || ''; }
  });
  out.goals.active = Math.min(out.goals.active || 0, out.goals.list.length - 1);
  return out as Blueprint;
}

export const exampleBlueprint = (): Blueprint => normalize(EXAMPLE);
/** The example used read-only in every "Explore an example" panel. */
export const EX: Blueprint = exampleBlueprint();

/* ---------- path helpers used by bound inputs ---------- */
export const getP = (o: unknown, p: string): any => p.split('.').reduce<any>((a, k) => (a == null ? undefined : a[k]), o); // eslint-disable-line @typescript-eslint/no-explicit-any
export function setP(o: unknown, p: string, v: unknown): void {
  const ks = p.split('.'); let a: any = o; // eslint-disable-line @typescript-eslint/no-explicit-any
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null) a[ks[i]] = {}; a = a[ks[i]]; }
  a[ks[ks.length - 1]] = v;
}
export const pkey = (p: string) => p.replace(/\.\d+/g, '.#');
const LIMITS: Record<string, number> = { 'values.cards': 5, 'brand.promises': 3, 'goals.list': 3, 'okrs.objectives': 5, 'okrs.objectives.#.krs': 4, 'caps.domains': 12, 'values.moments': 12, 'beliefs.cards': 15, 'kpis.list': 16, 'okrs.initiatives': 30 };
export const FACTORY: Record<string, () => unknown> = {
  'values.cards': blankValue, 'values.moments': blankMoment, 'beliefs.cards': blankBelief, 'brand.promises': blankPromise,
  'goals.list': blankGoal, 'goals.list.#.drivers.#.actions': blankAction, 'okrs.objectives': blankObjective,
  'okrs.objectives.#.krs': blankKR, 'okrs.initiatives': blankInit, 'caps.domains': () => blankDomain(), 'kpis.list': () => blankKPI('', 'Other')
};
export const limitOf = (s: Blueprint, p: string) => pkey(p) === 'goals.list.#.drivers.#.actions' ? (s.goals.expanded ? 8 : 4) : (LIMITS[pkey(p)] || 50);
