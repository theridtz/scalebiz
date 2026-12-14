import { useApp } from '../../lib/store';
import { REISS } from '../../data/framework';
import type { ReissLevel } from '../../types';
import { Field } from '../ui';

/* ---------- 05 Core Customer: avatar + Reiss motivation cards ---------- */
const NEXT: Record<string, ReissLevel | ''> = { '': 'high', high: 'low', low: '' };

export function MotivationCards() {
  const { s, mutate } = useApp(); const m = s.customer.motivations;
  const hi = REISS.filter(r => m[r.id] === 'high').length, lo = REISS.filter(r => m[r.id] === 'low').length;
  const cycle = (id: string) => mutate(d => { const n = NEXT[d.customer.motivations[id] || '']; if (n) d.customer.motivations[id] = n; else delete d.customer.motivations[id]; });
  return <>
    <div className="reiss-head"><p className="help" style={{ margin: 0, fontSize: 13, color: 'var(--ink-3)' }}>Tap a card once for <b>High</b>, twice for <b>Low</b>, three times to clear. Keep three to five Highs and two Lows.</p>
      <span className={`reiss-count ${hi > 5 ? 'warn' : ''}`}>{hi} high · {lo} low</span></div>
    <div className="reiss-grid" role="group" aria-label="Reiss motivation cards">{REISS.map(r => { const lv = m[r.id] || '';
      return <button key={r.id} type="button" className={`reiss-card ${lv ? 'is-' + lv : ''}`} aria-pressed={!!lv} aria-label={`${r.name}: ${lv || 'not chosen'}`} onClick={() => cycle(r.id)}>
        <span className="rc-top"><b>{r.name}</b>{lv && <em>{lv === 'high' ? 'High' : 'Low'}</em>}</span>
        <span className="rc-d">{r.desire}</span>
        <span className="rc-x">{lv === 'low' ? r.low : r.high}</span></button>; })}</div></>;
}

export function CustomerWorksheet() {
  return <><p className="stage-intro">Describe one real person, not a market. Write as if you have met them, then use the motivation cards to name what drives their decisions.</p>
    <div className="sub-h">1 · Who they are</div>
    <div className="g2"><Field path="customer.name" label="Avatar name" ph="e.g. Priya Raman" /><Field path="customer.role" label="Role" ph="e.g. Head of Talent Development" /></div>
    <div className="g2" style={{ marginTop: 12 }}><Field path="customer.segment" label="Segment" ta rows={3} ph="Organisation type, size, place, and what makes them a fit." /><Field path="customer.context" label="Their situation" ta rows={3} ph="Who they report to, what their week looks like, what is on their plate." /></div>
    <div className="sub-h">2 · Goals and pains</div>
    <div className="g2"><Field path="customer.goals" label="Goals" ta rows={3} ph="The progress they want to make. What they are measured on." /><Field path="customer.pains" label="Pains" ta rows={3} ph="Frustrations, risks and costs they live with today." /></div>
    <div className="sub-h">3 · Motivation cards <small>Steven Reiss’s 16 basic desires</small></div>
    <MotivationCards />
    <div style={{ marginTop: 12 }}><Field path="customer.whyMotivated" label="Evidence" ta rows={2} ph="For each High card, one real customer moment that proves it." /></div>
    <div className="sub-h">4 · How they buy</div>
    <div className="g2"><Field path="customer.triggers" label="Buying triggers" ta rows={2} ph="The moments that make them act." /><Field path="customer.channels" label="Where to find them" ta rows={2} ph="Channels, events and the people they trust." /></div>
    <div className="g2" style={{ marginTop: 12 }}><Field path="customer.quote" label="In their words" ta rows={2} ph="A sentence they would actually say." /><Field path="customer.notUs" label="Not our customer" ta rows={2} ph="The buyer we deliberately do not chase." /></div></>;
}
