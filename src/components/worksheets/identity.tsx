import { useState } from 'react';
import { useApp } from '../../lib/store';
import { has, purposeAuto } from '../../lib/calc';
import { blankValue, uid } from '../../lib/model';
import { CONTENT } from '../../data/content';
import type { ValueCardData } from '../../types';
import { AddButton, Empty, Field, Icon, ListTools, Stepper, Toggle, Warn } from '../ui';

/* ---------- 01 Core Values: Behaviour Mapping ---------- */
function ChipInput({ onAdd, label, ph }: { onAdd: (v: string) => void; label: string; ph: string }) {
  const [v, setV] = useState('');
  return <span className="chip-input"><input aria-label={label} placeholder={ph} value={v} onChange={e => setV(e.target.value)}
    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); const t = v.trim(); if (t) { onAdd(t); setV(''); } } }} /></span>;
}

/** Editable Value Card: name, definition, 3 do, 3 don't, decision filter, ritual. */
export function ValueCard({ c, i, len }: { c: ValueCardData; i: number; len: number }) {
  const p = `values.cards.${i}`;
  return <div className="cardx"><div className="cardx-h"><span className="mono">Value card {i + 1}</span><ListTools p="values.cards" i={i} len={len} /></div>
    <div className="g2"><Field path={`${p}.name`} label="Name of value" ph="e.g. Own the Outcome" /><Field path={`${p}.def`} label="Definition" ph="What does this value mean, in one sentence?" /></div>
    <div className="g2" style={{ marginTop: 12 }}>
      <div className="stack"><span className="lbl">We do</span>{c.do.map((_, j) => <Field key={j} path={`${p}.do.${j}`} label={`We do ${j + 1}`} sr ph={['Follow through', 'Surface problems early', 'Propose solutions'][j]} />)}</div>
      <div className="stack"><span className="lbl">We don’t</span>{c.dont.map((_, j) => <Field key={j} path={`${p}.dont.${j}`} label={`We don’t ${j + 1}`} sr ph={['Pass blame', 'Hide mistakes', 'Wait for instructions'][j]} />)}</div></div>
    <div className="g2" style={{ marginTop: 12 }}><Field path={`${p}.filter`} label="Decision filter" ph="A question anyone can ask in the moment" /><Field path={`${p}.ritual`} label="Reinforcement ritual" ph="A recurring habit that keeps it alive" /></div></div>;
}

export function ValuesWorksheet() {
  const { s, set, mutate, toast } = useApp(); const v = s.values, st = v.stage;
  const setStage = (n: number) => set('values.stage', n);
  const promote = () => {
    let added = 0;
    mutate(d => {
      const V = d.values;
      V.groups.filter(g => has(g.name)).forEach(g => {
        if (V.cards.some(c => c.name.trim().toLowerCase() === g.name.trim().toLowerCase())) return;
        const beh = Object.entries(V.assign).filter(([, gid]) => gid === g.id).map(([b]) => b.replace(/·/g, '.'));
        const empty = V.cards.find(c => !has(c.name) && !has(c.def));
        if (empty) { empty.name = g.name; empty.do = [...beh, '', '', ''].slice(0, 3); added++; }
        else if (V.cards.length < 5) { V.cards.push({ ...blankValue(), name: g.name, do: [...beh, '', '', ''].slice(0, 3) }); added++; }
      });
      V.stage = 3;
    });
    setTimeout(() => toast(added ? `${added} value card${added > 1 ? 's' : ''} created` : 'Those values already have cards'), 0);
  };
  const steps = <Stepper steps={['Brainstorm', 'Distil', 'Define']} cur={st} onPick={setStage} />;
  if (st === 1) return <>{steps}<p className="stage-intro">Think of moments when the organisation was at its best. For each one, list the behaviours that made it work. Press Enter to add a behaviour.</p>
    <div className="list-gap">{v.moments.map((m, i) => <div className="cardx" key={m.id}><div className="cardx-h"><span className="mono">Moment {i + 1}</span><ListTools p="values.moments" i={i} len={v.moments.length} noDup /></div>
      <Field path={`values.moments.${i}.moment`} label="When were we at our best?" ph="e.g. We rebuilt a programme overnight when a client changed the brief" />
      <div className="lbl" style={{ margin: '12px 0 6px' }}>Behaviours responsible</div>
      <div className="chips">{m.behaviours.map((b, j) => <span className="chip" key={b}>{b}<button aria-label={`Remove ${b}`} onClick={() => mutate(d => { d.values.moments[i].behaviours.splice(j, 1); })}><Icon name="x" sw={2.2} /></button></span>)}
        <ChipInput label={`Add behaviour for moment ${i + 1}`} ph="Type a behaviour and press Enter" onAdd={t => mutate(d => { const arr = d.values.moments[i].behaviours; if (!arr.includes(t)) arr.push(t); })} /></div></div>)}</div>
    <div className="add-row"><AddButton p="values.moments" label="Add a moment" /><button className="btn btn-sm btn-ghost" onClick={() => setStage(2)}>Next: distil <Icon name="arrow" /></button></div></>;
  if (st === 2) {
    const beh = [...new Set(v.moments.flatMap(m => m.behaviours))];
    return <>{steps}<p className="stage-intro">Group related behaviours. Each group is a candidate core value. Name the groups, assign behaviours, then promote your shortlist to Value Cards.</p>
      <div className="sub-h">Candidate values</div>
      <div className="chips" style={{ marginBottom: 8 }}>{v.groups.map((g, i) => <span className="chip" key={g.id} style={{ paddingLeft: 4 }}>
        <input aria-label="Group name" value={g.name} placeholder="Name this value" onChange={e => set(`values.groups.${i}.name`, e.target.value)} style={{ minHeight: 30, border: 0, background: 'transparent', padding: '2px 8px', width: `${Math.max(12, g.name.length + 2)}ch`, fontWeight: 600 }} />
        <button aria-label="Remove group" onClick={() => mutate(d => { const [rem] = d.values.groups.splice(i, 1); Object.keys(d.values.assign).forEach(k => { if (d.values.assign[k] === rem.id) d.values.assign[k] = ''; }); })}><Icon name="x" sw={2.2} /></button></span>)}
        <span style={{ maxWidth: 280, flex: 1 }}><ChipInput label="New value group" ph="New value group + Enter" onAdd={t => { if (v.groups.length >= 8) { toast('Eight groups is plenty. Merge some.'); return; } mutate(d => { d.values.groups.push({ id: uid(), name: t }); }); }} /></span></div>
      <div className="sub-h">Behaviours</div>
      {beh.length ? <div className="tbl-wrap"><table className="tbl" style={{ minWidth: 0 }}><thead><tr><th>Behaviour</th><th style={{ width: '40%' }}>Belongs to</th></tr></thead><tbody>
        {beh.map(b => <tr key={b}><td>{b}</td><td><Field path={`values.assign.${b.replace(/\./g, '·')}`} label={`Group for ${b}`} sr opts={[['', 'Unassigned'], ...v.groups.map(g => [g.id, g.name || 'Untitled group'] as [string, string])]} /></td></tr>)}</tbody></table></div>
        : <Empty t="No behaviours yet" s="Add behaviours in stage 1 first, or create groups directly." />}
      <div className="add-row"><button className="btn btn-sm btn-solid edit-only" disabled={!v.groups.some(g => has(g.name))} onClick={promote}><Icon name="arrowUpRight" /> Promote groups to Value Cards</button>
        <button className="btn btn-sm btn-ghost" onClick={() => setStage(3)}>Next: define <Icon name="arrow" /></button></div></>;
  }
  const n = v.cards.filter(c => has(c.name)).length;
  return <>{steps}<p className="stage-intro">Select three to five core values and complete a Value Card for each. Cards can be reordered, duplicated or removed.</p>
    <div className="list-gap">{v.cards.map((c, i) => <ValueCard key={c.id} c={c} i={i} len={v.cards.length} />)}</div>
    <div className="add-row"><AddButton p="values.cards" label="Add value card" /></div>
    <Warn ok={n >= 3 && n <= 5}>{n} named value{n === 1 ? '' : 's'}. Aim for three to five.</Warn></>;
}

/* ---------- 02 Beliefs: Conviction Mapping ---------- */
export function BeliefCard({ i, len }: { i: number; len: number }) {
  const cats = CONTENT.beliefs.unpack.map(u => u[0]);
  return <div className="cardx"><div className="cardx-h"><div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Toggle path={`beliefs.cards.${i}.star`} label="Shortlist this belief" /><span className="mono">Belief {i + 1}</span></div><ListTools p="beliefs.cards" i={i} len={len} /></div>
    <div className="g3"><Field path={`beliefs.cards.${i}.cat`} label="Category" opts={[...cats, 'Other']} /><Field path={`beliefs.cards.${i}.believe`} label="We believe that…" ta ph="people learn best through experience." />
      <Field path={`beliefs.cards.${i}.therefore`} label="Therefore, we will…" ta ph="design opportunities for application, experimentation and reflection." /></div></div>;
}
export function BeliefsWorksheet() {
  const { s } = useApp(); const cards = s.beliefs.cards; const n = cards.filter(c => c.star && has(c.believe)).length;
  return <><p className="stage-intro">Brainstorm as many convictions as you like. Use the guiding questions above. Then star the three to five that best represent your organisation.</p>
    <div className="list-gap">{cards.map((c, i) => <BeliefCard key={c.id} i={i} len={cards.length} />)}</div>
    <div className="add-row"><AddButton p="beliefs.cards" label="Add belief" /></div>
    <Warn ok={n >= 3 && n <= 5}>{n} shortlisted. Star three to five convictions for your manifesto.</Warn></>;
}

/* ---------- 03 Purpose: Purpose Statement Builder ---------- */
export function PurposeBuilder() {
  const { s, set, mutate } = useApp(); const p = s.purpose, auto = purposeAuto(p);
  const keys = ['who', 'problem', 'contribution', 'impact', 'significance'] as const;
  const part = (k: 's_contribution' | 's_people' | 's_transformation', ph: string) =>
    <input aria-label={ph} placeholder={ph} value={p[k]} onChange={e => set(`purpose.${k}`, e.target.value)} />;
  return <><div className="sub-h">Purpose discovery canvas</div>
    <div className="canvas5" style={{ gap: 10 }}>{CONTENT.purpose.unpack.map(([k, q], i) => <Field key={k} path={`purpose.${keys[i]}`} label={`${k}: ${q}`} ta rows={3} />)}</div>
    <div className="sub-h" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>Purpose statement builder
      <button className="btn btn-sm btn-ghost edit-only" onClick={() => mutate(d => { const P = d.purpose; if (has(P.contribution)) P.s_contribution = P.contribution; if (has(P.who)) P.s_people = P.who; if (has(P.impact)) P.s_transformation = P.impact; })}><Icon name="refresh" /> Pull from canvas</button></div>
    <div className="sentence">We exist to {part('s_contribution', 'contribution')}<br />for {part('s_people', 'people we serve')}<br />so that {part('s_transformation', 'meaningful transformation')}.</div>
    <div style={{ marginTop: 14 }}><Field path="purpose.statement" label="Final purpose statement (edit freely)" ta rows={2} value={p.custom ? p.statement : auto} ph="Your statement appears here as you build it. Edit it independently." />
      <div className="add-row" style={{ marginTop: 6 }}><span className="help" style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>{p.custom ? 'Edited by you. Builder changes no longer overwrite it.' : 'Auto-combined from the builder.'}</span>
        {p.custom && <button className="btn btn-sm btn-ghost edit-only" onClick={() => mutate(d => { d.purpose.custom = false; d.purpose.statement = ''; })}><Icon name="refresh" /> Reset to builder</button>}</div></div>
    <div className="sub-h">Purpose quality checklist</div>
    <div className="checks">{['Meaningful', 'Clear', 'Human-centred', 'Enduring', 'Actionable'].map(k => <label key={k}><input type="checkbox" checked={!!p.checks[k]} onChange={e => set(`purpose.checks.${k}`, e.target.checked)} /> {k}</label>)}</div>
    <div className="sub-h">How we bring it to life (three practical examples)</div>
    <div className="g3">{[0, 1, 2].map(i => <Field key={i} path={`purpose.examples.${i}`} label={`Example ${i + 1}`} sr ph={['e.g. Every programme ends with a 30-day commitment', 'e.g. Strengths profiling in every engagement', 'e.g. Debrief every session within 48 hours'][i]} />)}</div></>;
}
