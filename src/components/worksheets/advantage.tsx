import { useApp } from '../../lib/store';
import { capGap, capPrio, capScore, gapHeat } from '../../lib/calc';
import type { Promise_ } from '../../types';
import { AddButton, DelIcon, Empty, Field, Icon, ListTools, Seg, Stepper } from '../ui';
import { CapViz } from '../deliverables';

/* ---------- 04 BHAG: Future Back + AmbitionTimeline ---------- */
export function AmbitionTimeline() {
  const { s } = useApp();
  return <div className="tl">{s.bhag.milestones.map((m, i) => <div className="ms cardx" style={{ padding: 12 }} key={m.label}>
    <span className="mono" style={{ color: 'var(--c)', fontSize: 9.5 }}>{m.label}</span>
    <div className="stack" style={{ gap: 8, marginTop: 8 }}>
      <Field path={`bhag.milestones.${i}.year`} label="Year" type="number" ph={['2037', '2031', '2029', '2027', '2026'][i]} />
      <Field path={`bhag.milestones.${i}.value`} label={i === 4 ? 'Where we are' : 'Milestone value'} ph={i === 4 ? 'e.g. 18,000 learners' : 'e.g. 250,000 learners'} />
      <Field path={`bhag.milestones.${i}.note`} label="What is true then" ph="Short description" /></div></div>)}</div>;
}
export function BhagWorksheet() {
  const { s } = useApp(); const b = s.bhag;
  const pr: [keyof typeof b.prompts, string][] = [['accomplished', 'What have we accomplished?'], ['known', 'What are we known for?'], ['serving', 'Who are we serving?'], ['impact', 'How large is our impact?'], ['evidence', 'What evidence demonstrates our success?']];
  return <><p className="stage-intro">Imagine it is {b.year || '10–15 years from now'} and the organisation has achieved extraordinary success. Answer from the future, in the past tense.</p>
    <div className="g3">{pr.map(([k, q]) => <Field key={k} path={`bhag.prompts.${k}`} label={q} ta rows={3} />)}</div>
    <div className="sub-h">Craft one measurable BHAG</div>
    <Field path="bhag.statement" label="Our BHAG" ph="e.g. Empower one million unique learners across Asia by 2037." />
    <div className="g3" style={{ marginTop: 12 }}><Field path="bhag.metric" label="Success metric" ph="e.g. Unique learners reached" /><Field path="bhag.target" label="Target value" ph="e.g. 1,000,000" /><Field path="bhag.year" label="Target year" type="number" ph="2037" min="2025" max="2060" /></div>
    <div className="sub-h">Milestone timeline (working backwards)</div><AmbitionTimeline /></>;
}

/* ---------- 05 Capabilities: Capability Gap Audit ---------- */
export function CapabilitiesWorksheet() {
  const { s, set, mutate, toast } = useApp(); const C = s.caps;
  const tops = C.top.map(id => C.domains.find(x => x.id === id)).filter(Boolean) as typeof C.domains;
  const toggleTop = (id: string) => {
    if (!C.top.includes(id) && C.top.length >= 3) { toast('Choose three. Unstar one first.'); return; }
    mutate(d => { const i = d.caps.top.indexOf(id); if (i > -1) d.caps.top.splice(i, 1); else d.caps.top.push(id); });
  };
  const suggest = () => {
    const ranked = C.domains.filter(x => capScore(x) > 0).sort((a, b) => capScore(b) - capScore(a)).slice(0, 3);
    if (!ranked.length) { toast('Rate current, desired and importance first'); return; }
    set('caps.top', ranked.map(x => x.id)); toast('Top three suggested from gap × importance. Adjust freely.');
  };
  return <><p className="stage-intro">Rate each domain from 1 (Non-existent) to 5 (Exceptional). Current and desired use red, amber and green maturity colours. Rate strategic importance separately. Priority is suggested from gap × importance; override it if you disagree.</p>
    <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Capability</th><th>Current</th><th>Desired</th><th>Importance</th><th>Evidence</th><th>Gap</th><th>Priority</th><th>Top 3</th><th /></tr></thead>
      <tbody>{C.domains.map((x, i) => { const g = capGap(x), pr = capPrio(x), on = C.top.includes(x.id); return <tr key={x.id}>
        <td style={{ minWidth: 180 }}><Field path={`caps.domains.${i}.name`} label="Capability name" sr ph="Capability domain" /></td>
        <td><Seg path={`caps.domains.${i}.cur`} mat /></td><td><Seg path={`caps.domains.${i}.des`} mat /></td><td><Seg path={`caps.domains.${i}.imp`} /></td>
        <td style={{ minWidth: 160 }}><Field path={`caps.domains.${i}.ev`} label="Evidence" sr ph="Evidence for rating" /></td>
        <td style={{ textAlign: 'center' }}><span className={`gap-badge ${gapHeat(g)}`}>{g == null ? '–' : (g > 0 ? '+' : '') + g}</span></td>
        <td><div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
          {pr.p ? <span className={`prio prio-${pr.p}`}><i />{pr.p}{pr.auto ? '' : ' ·set'}</span> : <span className="prio prio-none">–</span>}
          <select aria-label="Override priority" value={x.ovr} onChange={e => set(`caps.domains.${i}.ovr`, e.target.value)} style={{ minHeight: 30, padding: '3px 6px', fontSize: 12, width: 'auto' }}>
            <option value="">Auto</option><option>High</option><option>Medium</option><option>Low</option></select></div></td>
        <td style={{ textAlign: 'center' }}><button className="icon-toggle" aria-pressed={on} aria-label="Select as top three priority" onClick={() => toggleTop(x.id)}><Icon name="star" /></button></td>
        <td><DelIcon p="caps.domains" i={i} label={`Remove ${x.name}`} /></td></tr>; })}</tbody></table></div>
    <div className="add-row"><AddButton p="caps.domains" label="Add capability domain" /><button className="btn btn-sm btn-ghost edit-only" onClick={suggest}><Icon name="star" /> Use suggested top three</button>
      <span className="help" style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{tops.length}/3 selected</span></div>
    <CapViz d={s} />
    <div className="sub-h">Development cards for your top three</div>
    {tops.length ? <div className="list-gap">{tops.map(x => { const k = `caps.dev.${x.id}`; return <div className="cardx" key={x.id}>
      <div className="cardx-h"><span className="mono">Capability to build</span><b style={{ fontFamily: 'var(--f-display)', fontSize: 18 }}>{x.name}</b></div>
      <div className="g3"><Field path={`${k}.challenge`} label="Current challenge" ta /><Field path={`${k}.desired`} label="Desired state" ta /><Field path={`${k}.actions`} label="Development actions" ta /></div>
      <div className="g4" style={{ marginTop: 12 }}><Field path={`${k}.resources`} label="Required resources" /><Field path={`${k}.measure`} label="Measure of success" /><Field path={`${k}.owner`} label="Accountable owner" /><Field path={`${k}.date`} label="Target completion" type="date" /></div></div>; })}</div>
      : <Empty t="Select your top three capabilities" s="Star three domains in the audit, or use the suggestion button." />}</>;
}

/* ---------- 06 Brand Promise: Customer Promise Builder ---------- */
export function BrandPromiseEditor({ p, i, len }: { p: Promise_; i: number; len: number }) {
  const { s } = useApp(); const k = `brand.promises.${i}`;
  const capOpts: [string, string][] = [['', 'Choose a capability'], ...s.caps.domains.map(x => [x.name, x.name] as [string, string])];
  if (p.capability && !capOpts.some(o => o[0] === p.capability)) capOpts.push([p.capability, p.capability]);
  return <div className="cardx"><div className="cardx-h"><span className="mono">Promise {i + 1}</span><ListTools p="brand.promises" i={i} len={len} /></div>
    <div className="g3"><Field path={`${k}.title`} label="Promise title" ph="e.g. Learning That Transfers" /><Field path={`${k}.need`} label="Customer need addressed" /><Field path={`${k}.capability`} label="Supporting capability" opts={capOpts} /></div>
    <div className="g2" style={{ marginTop: 12 }}><Field path={`${k}.statement`} label="Promise statement" ta /><Field path={`${k}.deliver`} label="What we must consistently deliver" ta /></div>
    <div className="g4" style={{ marginTop: 12 }}><Field path={`${k}.proof`} label="Evidence or proof" /><Field path={`${k}.kpi`} label="KPI" ph="e.g. % applying learning in 30 days" /><Field path={`${k}.current`} label="Current performance" ph="64" /><Field path={`${k}.target`} label="Target performance" ph="80" /></div></div>;
}
export function BrandWorksheet() {
  const { s, set } = useApp(); const B = s.brand, st = B.stage;
  return <><Stepper steps={['Ideal customer', 'What matters', 'Distinctive value', 'Promises']} cur={st} onPick={n => set('brand.stage', n)} />
    {st === 1 && <><p className="stage-intro">Describe your core customer as specifically as you can. One real type of person, not a market segment.</p><Field path="brand.customer" label="Core customer" ta rows={3} ph="Who are we built to delight?" /></>}
    {st === 2 && <><p className="stage-intro">What matters most to that customer?</p><div className="g3"><Field path="brand.needs" label="Customer needs" ta rows={4} /><Field path="brand.frustrations" label="Customer frustrations" ta rows={4} /><Field path="brand.outcomes" label="Desired outcomes" ta rows={4} /></div></>}
    {st === 3 && <><p className="stage-intro">How do we create value that is distinctive, not just good?</p><Field path="brand.differentiation" label="Differentiation" ta rows={3} ph="What do we do that others cannot or will not?" /></>}
    {st === 4 && <><p className="stage-intro">Create up to three promises that are relevant, distinctive, deliverable and measurable.</p>
      <div className="list-gap">{B.promises.map((p, i) => <BrandPromiseEditor key={p.id} p={p} i={i} len={B.promises.length} />)}</div>
      <div className="add-row"><AddButton p="brand.promises" label="Add promise" /></div></>}
    {st < 4 && <div className="add-row"><button className="btn btn-sm btn-ghost" onClick={() => set('brand.stage', st + 1)}>Next <Icon name="arrow" /></button></div>}</>;
}
