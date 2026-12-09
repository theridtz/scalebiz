import { useApp } from '../../lib/store';
import { allActions, barW, countActs, fmtPct, has, krProgress } from '../../lib/calc';
import { blankInit } from '../../lib/model';
import type { Goal, KeyResult, Objective } from '../../types';
import { AddButton, DelIcon, Empty, Field, Icon, KRBadge, ListTools, STATUSES, Toggle } from '../ui';

/* ---------- 07 Goals: Harada 9-grid ---------- */
export function HaradaGrid({ g, onPick }: { g: Goal; onPick: (k: number) => void }) {
  return <div className="harada">{[0, 1, 2, 3, -1, 4, 5, 6, 7].map(k => {
    if (k < 0) { const sl = g.drivers.flatMap(d => d.actions).filter(a => a.sl && has(a.t)).length;
      return <div key="c" className="hcell center"><span className="mono">Annual goal</span><span className="nm">{g.title || 'Your annual goal'}</span><span className="cnt">{countActs(g)} actions · {sl} in 90 days</span></div>; }
    const d = g.drivers[k], acts = d.actions.filter(a => has(a.t)), done = acts.filter(a => a.done).length;
    return <button key={d.id} className={`hcell ${g.sel === k ? 'sel' : ''}`} aria-pressed={g.sel === k} onClick={() => onPick(k)}>
      <span className="mono">Driver {k + 1}</span><span className="nm">{d.name || 'Name this driver'}</span>
      <span><span className="cnt">{done}/{acts.length} done</span><span className="hbar" style={{ display: 'block', marginTop: 5 }}><i style={{ width: `${acts.length ? done / acts.length * 100 : 0}%` }} /></span></span></button>;
  })}</div>;
}

export function GoalActionPanel({ gi }: { gi: number }) {
  const { s, set } = useApp(); const g = s.goals.list[gi], di = g.sel ?? 0, d = g.drivers[di], dp = `goals.list.${gi}.drivers.${di}`, max = s.goals.expanded ? 8 : 4;
  const P = ['High', 'Medium', 'Low'];
  return <div className="cardx" style={{ borderColor: 'color-mix(in srgb,var(--c) 30%,var(--line))' }}>
    <div className="cardx-h"><span className="mono">Action plan · driver {di + 1}</span><span className="help" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{d.actions.length}/{max} actions</span></div>
    <div className="g4"><Field path={`${dp}.name`} label="Success driver" /><Field path={`${dp}.owner`} label="Owner" /><Field path={`${dp}.deadline`} label="Deadline" type="date" /><Field path={`${dp}.priority`} label="Priority" opts={P} /></div>
    <div className="sub-h">Specific actions</div>
    <div className="stack" style={{ gap: 8 }}>{d.actions.map((a, ai) => { const ap = `${dp}.actions.${ai}`; return <div className="action-row" key={a.id}>
      <Field path={`${ap}.t`} label={`Action ${ai + 1}`} sr ph="Specific action" /><Field path={`${ap}.o`} label="Owner" sr ph="Owner" /><Field path={`${ap}.d`} label="Deadline" sr type="date" /><Field path={`${ap}.p`} label="Priority" sr opts={P} />
      <div style={{ display: 'flex', gap: 4 }}><Toggle path={`${ap}.done`} label="Mark done" icon="check" done /><Toggle path={`${ap}.sl`} label="Shortlist for next 90 days" /><DelIcon p={`${dp}.actions`} i={ai} label="Delete action" /></div></div>; })}</div>
    <div className="add-row"><AddButton p={`${dp}.actions`} label="Add action" />
      <span className="checks" style={{ marginLeft: 'auto' }}><label><input type="checkbox" checked={s.goals.expanded} onChange={e => set('goals.expanded', e.target.checked)} /> Full 64-action mode</label></span></div>
    <div className="g3" style={{ marginTop: 12 }}><Field path={`${dp}.habits`} label="Recurring habits" ta /><Field path={`${dp}.resources`} label="Required resources" ta /><Field path={`${dp}.support`} label="Support required" ta /></div></div>;
}

export function GoalsWorksheet() {
  const { s, set, listOp } = useApp(); const G = s.goals, gi = G.active, g = G.list[gi], p = `goals.list.${gi}`;
  const linkOpts: [string, string][] = [['', 'Not linked'], ['bhag', 'BHAG' + (has(s.bhag.statement) ? ': ' + s.bhag.statement.slice(0, 48) : '')],
    ...s.caps.domains.map(x => ['cap:' + x.id, 'Capability: ' + x.name] as [string, string]), ...s.brand.promises.filter(x => has(x.title)).map(x => ['brand:' + x.id, 'Brand promise: ' + x.title] as [string, string])];
  return <><div className="goal-tabs" role="tablist">{G.list.map((x, i) => <button key={x.id} role="tab" aria-selected={i === gi} onClick={() => set('goals.active', i)}>Goal {i + 1}{has(x.title) ? `: ${x.title}` : ''}</button>)}
    {G.list.length < 3 && <button className="edit-only" style={{ borderStyle: 'dashed' }} onClick={() => listOp('add', 'goals.list')}><Icon name="plus" sw={2} style={{ width: 14, height: 14, display: 'inline', verticalAlign: -2 }} /> Add goal</button>}</div>
    <div className="cardx"><div className="cardx-h"><span className="mono">Annual goal {gi + 1}</span>{G.list.length > 1 && <div className="tools edit-only"><button aria-label="Delete goal" onClick={() => listOp('del', 'goals.list', gi)}><Icon name="trash" /></button></div>}</div>
      <div className="g2"><Field path={`${p}.title`} label="Goal title" ph="e.g. Grow annual learner reach from 18,000 to 40,000" /><Field path={`${p}.link`} label="Linked to" opts={linkOpts} /></div>
      <div className="g2" style={{ marginTop: 12 }}><Field path={`${p}.desc`} label="Description" ta /><Field path={`${p}.alignment`} label="Strategic alignment" ta ph="How does this goal move us toward the BHAG?" /></div>
      <div className="g4" style={{ marginTop: 12 }}><Field path={`${p}.baseline`} label="Current baseline" /><Field path={`${p}.target`} label="Desired target" /><Field path={`${p}.unit`} label="Unit of measurement" /><Field path={`${p}.deadline`} label="Deadline" type="date" /></div>
      <div className="g2" style={{ marginTop: 12 }}><Field path={`${p}.significance`} label="Significance" ph="Why does this goal matter this year?" /><Field path={`${p}.owner`} label="Accountable owner" /></div></div>
    <div className="sub-h">Harada 9-grid · click a driver to plan it</div>
    <HaradaGrid g={g} onPick={k => set(`${p}.sel`, k)} />
    <GoalActionPanel gi={gi} />
    <div className="help" style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 10 }}>Starred actions go to your priority action bank for OKR initiatives. Full 64-action mode allows eight actions per driver.</div></>;
}

/* ---------- 08 OKRs: 90-Day Execution Sprint ---------- */
export function KeyResultTracker({ k, oi, ki, len }: { k: KeyResult; oi: number; ki: number; len: number }) {
  const kp = `okrs.objectives.${oi}.krs.${ki}`, pr = krProgress(k);
  return <div className="kr"><div className="cardx-h" style={{ marginBottom: 8 }}><span className="mono">Key result {ki + 1}</span><div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><KRBadge st={k.st} /><ListTools p={`okrs.objectives.${oi}.krs`} i={ki} len={len} noDup /></div></div>
    <Field path={`${kp}.s`} label="Key result statement" sr ph="e.g. Increase quarterly qualified leads from 40 to 100" />
    <div className="kr-grid" style={{ marginTop: 8 }}><Field path={`${kp}.b`} label="Baseline" ph="40" /><Field path={`${kp}.c`} label="Current" ph="72" /><Field path={`${kp}.t`} label="Target" ph="100" /><Field path={`${kp}.u`} label="Unit" ph="leads" />
      <Field path={`${kp}.dir`} label="Direction" opts={[['up', 'Increasing'], ['down', 'Decreasing']]} /><Field path={`${kp}.st`} label="Status" opts={STATUSES} /></div>
    <div className="kr-grid" style={{ marginTop: 8 }}><Field path={`${kp}.o`} label="Owner" /><Field path={`${kp}.d`} label="Deadline" type="date" /></div>
    <div className="progline"><div className="bar"><i style={{ width: `${barW(pr.p)}%` }} /></div><b>{fmtPct(pr.p)}</b></div>
    <div className="help" style={{ fontSize: 12, color: pr.note.startsWith('Target is') ? 'var(--warn)' : 'var(--ink-3)', marginTop: 4 }}>{pr.note}</div></div>;
}
export function OKRCard({ o, oi, len }: { o: Objective; oi: number; len: number }) {
  const { s, set } = useApp(); const op = `okrs.objectives.${oi}`;
  const goalOpts: [string, string][] = [['', 'Link an annual goal'], ...s.goals.list.filter(g => has(g.title)).map(g => [g.id, g.title] as [string, string])];
  return <div className="okr"><div className="cardx-h"><span className="mono">Objective {oi + 1}</span><ListTools p="okrs.objectives" i={oi} len={len} /></div>
    <Field path={`${op}.statement`} label="Objective statement" ph="e.g. Build a predictable customer acquisition engine." />
    <div className="g4" style={{ marginTop: 12 }}><Field path={`${op}.goal`} label="Linked annual goal" opts={goalOpts} /><Field path={`${op}.quarter`} label="Quarter" ph="Q1 2027" /><Field path={`${op}.owner`} label="Accountable owner" />
      <div className="field"><label htmlFor={`cf-${o.id}`}>Confidence (1–10)</label><div className="range"><input id={`cf-${o.id}`} type="range" min={1} max={10} value={o.confidence} onChange={e => set(`${op}.confidence`, +e.target.value)} /><output>{o.confidence}</output></div></div></div>
    <div className="g4" style={{ marginTop: 12 }}><Field path={`${op}.start`} label="Start date" type="date" /><Field path={`${op}.end`} label="End date" type="date" /></div>
    {o.krs.map((k, ki) => <KeyResultTracker key={k.id} k={k} oi={oi} ki={ki} len={o.krs.length} />)}
    <div className="add-row"><AddButton p={`${op}.krs`} label="Add key result" /><span className="help" style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>Two to four key results per objective.</span></div></div>;
}
export function OKRWorksheet() {
  const { s, mutate, toast } = useApp(); const O = s.okrs;
  const acts = allActions(s).sort((a, b) => Number(b.a.sl) - Number(a.a.sl));
  const actOpts: [string, string][] = [['', acts.length ? 'Choose a Harada action' : 'Add actions in your Harada map first'], ...acts.map(x => [x.a.id, `${x.a.sl ? '★ ' : ''}G${x.gi + 1} · ${x.dr.name}: ${x.a.t}`] as [string, string])];
  const krOpts: [string, string][] = [['', 'Link a key result'], ...O.objectives.flatMap((o, oi) => o.krs.map((k, ki) => [k.id, `O${oi + 1} · KR${ki + 1}: ${k.s || 'untitled'}`] as [string, string]))];
  const pull = () => {
    const have = new Set(O.initiatives.map(i => i.ref)); const add = allActions(s).filter(x => x.a.sl && !have.has(x.a.id));
    mutate(d => { add.forEach(x => d.okrs.initiatives.push({ ...blankInit(), ref: x.a.id })); });
    toast(add.length ? `${add.length} initiative${add.length > 1 ? 's' : ''} added. Link each to a key result.` : 'No new shortlisted actions. Star actions in your Harada maps.');
  };
  return <><p className="stage-intro">Up to three objectives per quarter. Progress is calculated from baseline towards target, handles decreasing targets, and can exceed 100%. Status is your judgement of progress against time elapsed and blockers.</p>
    <div className="list-gap">{O.objectives.map((o, oi) => <OKRCard key={o.id} o={o} oi={oi} len={O.objectives.length} />)}</div>
    <div className="add-row"><AddButton p="okrs.objectives" label="Add objective" /></div>
    <div className="sub-h">Initiative tracker</div>
    {O.initiatives.length ? <div className="tbl-wrap"><table className="tbl" style={{ minWidth: 720 }}><thead><tr><th style={{ width: '44%' }}>Initiative (from Harada)</th><th style={{ width: '34%' }}>Moves key result</th><th>Status</th><th /></tr></thead>
      <tbody>{O.initiatives.map((it, i) => <tr key={it.id}><td><Field path={`okrs.initiatives.${i}.ref`} label="Initiative" sr opts={actOpts} /></td><td><Field path={`okrs.initiatives.${i}.kr`} label="Key result" sr opts={krOpts} /></td>
        <td><Field path={`okrs.initiatives.${i}.st`} label="Status" sr opts={STATUSES} /></td><td><DelIcon p="okrs.initiatives" i={i} label="Remove initiative" /></td></tr>)}</tbody></table></div>
      : <Empty t="No initiatives linked yet" s="Initiatives are actions from your Harada maps. Link each one to the key result it moves." />}
    <div className="add-row"><AddButton p="okrs.initiatives" label="Add initiative" /><button className="btn btn-sm btn-ghost edit-only" onClick={pull}><Icon name="star" /> Add all 90-day shortlisted actions</button></div></>;
}
