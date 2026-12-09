import type { BlockId, Blueprint, CapDomain, Goal, KeyResult, Objective, Priority } from '../types';

export const has = (s: unknown): boolean => String(s ?? '').trim().length > 0;
export const num = (v: unknown): number | null => {
  if (v === '' || v == null) return null;
  const n = parseFloat(String(v).replace(/[,%\s]/g, ''));
  return Number.isFinite(n) ? n : null;
};

/* Purpose */
export function purposeAuto(p: Blueprint['purpose']): string {
  if (!has(p.s_contribution) && !has(p.s_people) && !has(p.s_transformation)) return '';
  return `We exist to ${p.s_contribution.trim() || '[contribution]'} for ${p.s_people.trim() || '[people we serve]'} so that ${p.s_transformation.trim() || '[meaningful transformation]'}.`;
}
export const purposeStatement = (d: Blueprint): string => (d.purpose.custom ? d.purpose.statement : purposeAuto(d.purpose)) || '';

/* Capabilities */
export const capGap = (x: CapDomain): number | null => (x.cur && x.des ? x.des - x.cur : null);
export function capPrio(x: CapDomain): { p: Priority | null; auto: boolean } {
  if (x.ovr) return { p: x.ovr, auto: false };
  const g = capGap(x);
  if (g == null || !x.imp) return { p: null, auto: true };
  const s = Math.max(g, 0) * x.imp;
  return { p: s >= 9 ? 'High' : s >= 4 ? 'Medium' : 'Low', auto: true };
}
export const capScore = (x: CapDomain): number => {
  const g = capGap(x);
  return g == null ? -1 : Math.max(g, 0) * (x.imp || 0) + (x.ovr === 'High' ? 100 : x.ovr === 'Medium' ? 50 : 0);
};
/** Heat class for a gap: 0 gap is best (h5), 4+ worst (h1). */
export const gapHeat = (g: number | null) => (g == null ? 'h0' : 'h' + Math.max(1, 5 - Math.max(0, g)));

/* OKRs: progress from baseline towards target. Handles decreasing targets, missing values and
   target == baseline, and may exceed 100%; bars are capped separately with barW(). */
export function krProgress(k: Pick<KeyResult, 'b' | 'c' | 't' | 'dir'>): { p: number | null; note: string } {
  const b = num(k.b), c = num(k.c), t = num(k.t);
  if (b == null || t == null) return { p: null, note: 'Add a baseline and target' };
  if (c == null) return { p: null, note: 'Add a current value' };
  if (t === b) { const met = k.dir === 'down' ? c <= t : c >= t; return { p: met ? 100 : 0, note: 'Target equals baseline: shows met / not met' }; }
  let note = '';
  if (k.dir === 'up' && t < b) note = 'Target is below baseline. Switch direction to decreasing?';
  if (k.dir === 'down' && t > b) note = 'Target is above baseline. Switch direction to increasing?';
  const raw = k.dir === 'down' ? (b - c) / (b - t) : (c - b) / (t - b);
  return { p: raw * 100, note };
}
export const fmtPct = (p: number | null) => (p == null ? '—' : `${Math.round(p)}%`);
export const barW = (p: number | null) => (p == null ? 0 : Math.max(0, Math.min(100, p)));
export function objProgress(o: Objective): number | null {
  const ps = o.krs.map(k => krProgress(k).p).filter((p): p is number => p != null);
  return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : null;
}

/* Harada */
export const countActs = (g: Goal) => g.drivers.flatMap(d => d.actions).filter(a => has(a.t)).length;
export function allActions(d: Blueprint) {
  const out: { g: Goal; gi: number; dr: Goal['drivers'][number]; di: number; a: Goal['drivers'][number]['actions'][number] }[] = [];
  d.goals.list.forEach((g, gi) => g.drivers.forEach((dr, di) => dr.actions.forEach(a => { if (has(a.t)) out.push({ g, gi, dr, di, a }); })));
  return out;
}
export const findAction = (d: Blueprint, id: string) => allActions(d).find(x => x.a.id === id);
export function linkLabel(d: Blueprint, link: string): string {
  if (!link) return '';
  if (link === 'bhag') return 'BHAG' + (has(d.bhag.statement) ? `: ${d.bhag.statement}` : '');
  if (link.startsWith('cap:')) { const c = d.caps.domains.find(x => x.id === link.slice(4)); return c ? `Capability: ${c.name}` : ''; }
  if (link.startsWith('brand:')) { const p = d.brand.promises.find(x => x.id === link.slice(6)); return p ? `Brand promise: ${p.title || 'Untitled'}` : ''; }
  return '';
}

/* Completion + summaries */
export function filled(id: BlockId, d: Blueprint): boolean {
  switch (id) {
    case 'values': return d.values.cards.some(c => has(c.name)) || d.values.moments.some(m => has(m.moment));
    case 'beliefs': return d.beliefs.cards.some(c => has(c.believe));
    case 'purpose': return has(purposeStatement(d)) || (['who', 'problem', 'contribution', 'impact', 'significance'] as const).some(k => has(d.purpose[k]));
    case 'bhag': return has(d.bhag.statement) || Object.values(d.bhag.prompts).some(has);
    case 'caps': return d.caps.domains.some(x => x.cur || x.des);
    case 'brand': return d.brand.promises.some(p => has(p.title)) || has(d.brand.customer);
    case 'goals': return d.goals.list.some(g => has(g.title));
    case 'okrs': return d.okrs.objectives.some(o => has(o.statement));
  }
}
export type Status = 'done' | 'prog' | 'none';
export const statusOf = (id: BlockId, d: Blueprint): Status => (d.done[id] ? 'done' : filled(id, d) ? 'prog' : 'none');
export const STATUS_LABEL: Record<Status, string> = { done: 'Complete', prog: 'In progress', none: 'Not started' };

export function summary(id: BlockId, d: Blueprint): string {
  switch (id) {
    case 'values': return d.values.cards.filter(c => has(c.name)).map(c => c.name).join(' · ');
    case 'beliefs': {
      const c = d.beliefs.cards.filter(x => has(x.believe)), s = c.filter(x => x.star), first = s[0] || c[0];
      return first ? `We believe ${first.believe.replace(/^we believe (that )?/i, '')}` + (c.length > 1 ? ` (+${(s.length || c.length) - 1} more)` : '') : '';
    }
    case 'purpose': return purposeStatement(d);
    case 'bhag': return d.bhag.statement + (has(d.bhag.year) ? ` · ${d.bhag.year}` : '');
    case 'caps': return d.caps.top.map(t => d.caps.domains.find(x => x.id === t)?.name).filter(Boolean).join(' · ') || (d.caps.domains.some(x => x.cur) ? `${d.caps.domains.filter(x => x.cur).length} domains assessed` : '');
    case 'brand': return d.brand.promises.filter(p => has(p.title)).map(p => p.title).join(' · ');
    case 'goals': return d.goals.list.filter(g => has(g.title)).map(g => g.title).join(' · ');
    case 'okrs': {
      const os = d.okrs.objectives.filter(o => has(o.statement)); if (!os.length) return '';
      const ps = os.map(objProgress).filter((p): p is number => p != null);
      return os.map(o => o.statement).join(' · ') + (ps.length ? ` · avg ${Math.round(ps.reduce((a, b) => a + b, 0) / ps.length)}% progress` : '');
    }
  }
}
export const fmtDate = (iso: string | null) => iso ? new Date(iso).toLocaleString('en-SG', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Not yet';
