import type { BlockId, Blueprint, CapDomain, Promise_ } from '../types';
import { allActions, barW, capGap, capPrio, capScore, countActs, findAction, fmtPct, gapHeat, has, krProgress, linkLabel, num, objProgress, purposeStatement } from '../lib/calc';
import { Empty, KRBadge } from './ui';

/* Every deliverable renders from any dataset: the user's blueprint or the illustrative example. */

export function CapabilityHeatmap({ domains, compact }: { domains: CapDomain[]; compact?: boolean }) {
  if (compact) return <div className="heat" style={{ gridTemplateColumns: '1.6fr repeat(3,1fr)', fontSize: 11 }}>{domains.map(x => { const g = capGap(x); return <FragmentRow key={x.id}>
    <div className="hn" style={{ padding: '4px 2px' }}>{x.name}</div><div className={`hc h${x.cur || 0}`} style={{ minHeight: 22 }}>{x.cur || '–'}</div>
    <div className={`hc h${x.des || 0}`} style={{ minHeight: 22 }}>{x.des || '–'}</div><div className={`hc ${gapHeat(g)}`} style={{ minHeight: 22 }}>{g ?? '–'}</div></FragmentRow>; })}</div>;
  return <div className="heat" role="table" aria-label="Capability heatmap">
    <div className="hh" style={{ textAlign: 'left' }}>Domain</div><div className="hh">Now</div><div className="hh">Target</div><div className="hh">Gap</div><div className="hh">Imp.</div>
    {domains.map(x => { const g = capGap(x); return <FragmentRow key={x.id}>
      <div className="hn" title={x.name}>{x.name}</div><div className={`hc h${x.cur || 0}`}>{x.cur || '–'}</div><div className={`hc h${x.des || 0}`}>{x.des || '–'}</div>
      <div className={`hc ${gapHeat(g)}`}>{g == null ? '–' : (g > 0 ? '+' : '') + g}</div>
      <div className="hc" style={{ background: `color-mix(in srgb,var(--adv) ${(x.imp || 0) * 16}%,#F1F4F6)`, color: x.imp >= 3 ? '#fff' : 'var(--ink-2)' }}>{x.imp || '–'}</div></FragmentRow>; })}
  </div>;
}
const FragmentRow = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export function CapabilityRadarChart({ domains }: { domains: CapDomain[] }) {
  const n = domains.length; if (n < 3) return <p className="help">Add at least three domains to draw the radar.</p>;
  const S = 340, cx = S / 2, cy = S / 2, R = 108;
  const pt = (i: number, r: number): [number, number] => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const poly = (k: 'cur' | 'des') => domains.map((x, i) => pt(i, R * (x[k] || 0) / 5).map(v => v.toFixed(1)).join(',')).join(' ');
  return <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label="Radar chart comparing current and target maturity">
    {[1, 2, 3, 4, 5].map(k => <polygon key={k} points={domains.map((_, i) => pt(i, R * k / 5).join(',')).join(' ')} fill="none" stroke={`rgba(23,43,61,${k === 5 ? .18 : .08})`} />)}
    {domains.map((x, i) => { const [ex, ey] = pt(i, R), [lx, ly] = pt(i, R + 20); const anchor = Math.abs(lx - cx) < 8 ? 'middle' : lx > cx ? 'start' : 'end';
      return <g key={x.id}><line x1={cx} y1={cy} x2={ex} y2={ey} stroke="rgba(23,43,61,.08)" />
        <text x={lx.toFixed(1)} y={(ly + 4).toFixed(1)} textAnchor={anchor} fontSize="10.5" fontFamily="Inter,sans-serif" fill="rgba(23,43,61,.7)">{(x.name || '').split(' and ')[0].split(' ')[0].slice(0, 14)}</text></g>; })}
    <polygon points={poly('des')} fill="none" stroke="#172B3D" strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="4 4" />
    <polygon points={poly('cur')} fill="rgba(35,105,94,.18)" stroke="#23695E" strokeWidth="2" />
    {domains.map((x, i) => { if (!x.cur) return null; const [px, py] = pt(i, R * x.cur / 5); return <circle key={x.id} cx={px.toFixed(1)} cy={py.toFixed(1)} r="3" fill="#23695E" />; })}
  </svg>;
}

export function CapViz({ d }: { d: Blueprint }) {
  const doms = d.caps.domains;
  if (!doms.some(x => x.cur || x.des || x.imp)) return <div className="viz"><div><Empty t="Heatmap appears as you rate" /></div><div><Empty t="Radar appears as you rate" /></div></div>;
  return <div className="viz"><div><h4>Capability heatmap</h4><CapabilityHeatmap domains={doms} /></div>
    <div><h4>Current vs target maturity</h4><CapabilityRadarChart domains={doms} /><div className="radar-legend"><span><i style={{ background: 'var(--adv)' }} />Current</span><span><i style={{ background: 'var(--ink)', opacity: .6 }} />Target (dashed)</span></div></div></div>;
}

function CultureCode({ d }: { d: Blueprint }) {
  const cs = d.values.cards.filter(c => has(c.name));
  if (!cs.length) return <Empty t="Your Culture Code will appear here" s="Complete at least one Value Card." />;
  return <div className="vcards">{cs.map(c => <article className="vcard" key={c.id}><span className="mono" style={{ color: 'var(--c)', fontSize: 10 }}>Core value</span><h4>{c.name}</h4>{has(c.def) && <p>{c.def}</p>}
    <div className="dd"><div><b style={{ color: 'var(--ok)' }}>We do</b><ul>{c.do.filter(has).length ? c.do.filter(has).map((x, i) => <li key={i}>{x}</li>) : <li>—</li>}</ul></div>
      <div><b style={{ color: 'var(--bad)' }}>We don’t</b><ul>{c.dont.filter(has).length ? c.dont.filter(has).map((x, i) => <li key={i}>{x}</li>) : <li>—</li>}</ul></div></div>
    {has(c.filter) && <div className="filter"><b className="mono" style={{ fontSize: 9.5, color: 'var(--ink-3)', display: 'block' }}>Decision filter</b>{c.filter}</div>}
    {has(c.ritual) && <p style={{ fontSize: 13 }}><b>Ritual:</b> {c.ritual}</p>}</article>)}</div>;
}
function BeliefManifesto({ d }: { d: Blueprint }) {
  let cs = d.beliefs.cards.filter(c => has(c.believe)); const st = cs.filter(c => c.star); if (st.length) cs = st;
  if (!cs.length) return <Empty t="Your Belief Manifesto will appear here" s="Add a belief and star your shortlist." />;
  return <div className="manifesto">{cs.map(c => <div className="mf" key={c.id}><div className="a"><span className="mono">We believe that</span>{c.believe.replace(/^we believe (that )?/i, '')}</div>
    <div className="b"><span className="mono">Therefore, we will</span>{c.therefore.replace(/^therefore,? we will /i, '') || '—'}</div></div>)}</div>;
}
function NorthStar({ d }: { d: Blueprint }) {
  const s = purposeStatement(d), ex = d.purpose.examples.filter(has);
  if (!has(s)) return <Empty t="Your North Star will appear here" s="Use the sentence builder to draft a purpose statement." />;
  const lead = /^We exist to/i.test(s);
  return <div className="northstar"><span className="mono" style={{ color: 'var(--c)' }}>Our North Star</span>
    <p className="q">{lead ? <><em>We exist to</em>{s.replace(/^We exist to/i, '')}</> : s}</p>
    {ex.length > 0 && <div className="three">{ex.map((x, i) => <div key={i}><b>0{i + 1} · In practice</b>{x}</div>)}</div>}</div>;
}
function AmbitionMap({ d }: { d: Blueprint }) {
  const b = d.bhag;
  if (!has(b.statement)) return <Empty t="Your Ambition Map will appear here" s="Write one measurable BHAG." />;
  const ms = b.milestones.filter(m => has(m.year) || has(m.value)); const vals = ms.map(m => num((m.value.match(/[\d,.]+/) || [''])[0]));
  const max = Math.max(...vals.filter((v): v is number => v != null), 0);
  return <div className="ambition"><div className="big"><span className="mono" style={{ opacity: .75, fontSize: 10 }}>BHAG</span><p>{b.statement}</p>
    <dl><div><dt>Success metric</dt><dd>{b.metric || '—'}</dd></div><div><dt>Target</dt><dd>{b.target || '—'}{has(b.year) ? ` by ${b.year}` : ''}</dd></div></dl></div>
    <div className="road">{ms.length ? ms.map((m, i) => <div key={i}><span className="y">{m.year || '—'}</span><span><b style={{ fontWeight: 600 }}>{m.label}</b><br /><span style={{ color: 'var(--ink-3)', fontSize: 13 }}>{m.note}</span></span>
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}><span className="v">{m.value}</span>{vals[i] != null && max > 0 && <span className="bar"><i style={{ width: `${vals[i]! / max * 100}%` }} /></span>}</span></div>)
      : <div><span /><span style={{ color: 'var(--ink-4)' }}>Add milestones to see the roadmap</span><span /></div>}</div></div>;
}
function CapabilityRoadmap({ d }: { d: Blueprint }) {
  const tops = d.caps.top.map(id => d.caps.domains.find(x => x.id === id)).filter((x): x is CapDomain => !!x);
  const prio = d.caps.domains.filter(x => capPrio(x).p).sort((a, b) => capScore(b) - capScore(a));
  return <><CapViz d={d} />
    <div className="sub-h">Prioritised gaps</div>{prio.length ? <div className="chips">{prio.map(x => <span key={x.id} className={`prio prio-${capPrio(x).p}`}><i />{x.name} · gap {capGap(x)}</span>)}</div> : <p className="help">Rate current, desired and importance to prioritise.</p>}
    <div className="sub-h">Top three capability-building initiatives</div>
    {tops.length ? <div className="promises">{tops.map((x, i) => { const v = d.caps.dev[x.id] || ({} as Partial<Blueprint['caps']['dev'][string]>);
      return <article className="pcard" key={x.id}><span className="mono">Initiative {i + 1}</span><h4>{x.name}</h4>{has(v.desired) && <p><b>Desired:</b> {v.desired}</p>}{has(v.actions) && <p>{v.actions}</p>}
        <div className="kpi"><div className="row"><span>Measure</span><b>{v.measure || '—'}</b></div><div className="row"><span>Owner</span><b>{v.owner || '—'}</b></div><div className="row"><span>By</span><b>{v.date || '—'}</b></div></div></article>; })}</div>
      : <Empty t="No top three selected yet" />}</>;
}
export function BrandPromiseCard({ p, i }: { p: Promise_; i: number }) {
  const c = num(p.current), t = num(p.target), w = c != null && t ? Math.min(100, c / t * 100) : 0, hit = c != null && t != null && c >= t;
  const pct = (v: string) => v && p.unit === '%' && !v.includes('%') ? '%' : '';
  return <article className="pcard"><span className="mono">Promise {i + 1}</span><h4>{p.title}</h4>{has(p.statement) && <p>{p.statement}</p>}
    {has(p.capability) && <p style={{ fontSize: 12.5 }}><b>Powered by:</b> {p.capability}</p>}
    <div className="kpi"><div className="row"><span>{p.kpi || 'KPI'}</span></div><div className="bar" style={{ margin: '8px 0' }}><i style={{ width: `${w}%`, background: hit ? 'var(--ok)' : 'var(--c)' }} /></div>
      <div className="row"><span>Current <b>{p.current || '—'}{pct(p.current)}</b></span><span>Target <b>{p.target || '—'}{pct(p.target)}</b></span></div></div></article>;
}
function BrandScorecard({ d }: { d: Blueprint }) {
  const ps = d.brand.promises.filter(p => has(p.title));
  if (!ps.length) return <Empty t="Your Brand Promise Scorecard will appear here" s="Create at least one promise in stage 4." />;
  return <>{has(d.brand.customer) && <p style={{ margin: '0 0 14px', color: 'var(--ink-2)', fontSize: 14.5 }}><b style={{ color: 'var(--ink)' }}>Core customer:</b> {d.brand.customer}</p>}
    <div className="promises">{ps.map((p, i) => <BrandPromiseCard key={p.id} p={p} i={i} />)}</div></>;
}
function GoalBlueprint({ d }: { d: Blueprint }) {
  const gs = d.goals.list.filter(g => has(g.title));
  if (!gs.length) return <Empty t="Your Annual Goal Blueprint will appear here" s="Add a goal and map its eight drivers." />;
  const all = allActions(d), bank = all.filter(x => x.a.sl);
  const li = (x: (typeof all)[number]) => <li key={x.a.id}><span className={`ck ${x.a.done ? 'on' : ''}`} /><span>{x.a.t} <small>· {x.dr.name}</small></span><small>{x.a.o}{has(x.a.d) ? ' · ' + x.a.d : ''}</small></li>;
  return <><div className="list-gap">{gs.map(g => { const idx = d.goals.list.indexOf(g); const acts = g.drivers.flatMap(x => x.actions).filter(a => has(a.t));
    return <div className="cardx" key={g.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,300px) 1fr', gap: 18, alignItems: 'start' }}>
      <div className="mini-harada">{[0, 1, 2, 3, -1, 4, 5, 6, 7].map(k => k < 0 ? <div key="c" className="c">{g.title}</div>
        : <div key={k}>{g.drivers[k].name}<br /><b style={{ color: 'var(--c)' }}>{g.drivers[k].actions.filter(a => has(a.t)).length}</b></div>)}</div>
      <div><span className="mono" style={{ color: 'var(--c)', fontSize: 10 }}>Goal {idx + 1}{g.link ? ' · ' + linkLabel(d, g.link) : ''}</span>
        <h4 style={{ margin: '6px 0', fontFamily: 'var(--f-display)', fontSize: 19, letterSpacing: '-.01em' }}>{g.title}</h4>
        <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink-2)' }}>{has(g.baseline) || has(g.target) ? `${g.baseline || '?'} → ${g.target || '?'} ${g.unit}` : ''}{has(g.deadline) ? ` · by ${g.deadline}` : ''}{has(g.owner) ? ` · ${g.owner}` : ''}</p>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-3)' }}>{countActs(g)} actions · {acts.filter(a => a.done).length} done · {acts.filter(a => a.sl).length} in next 90 days</p></div></div>; })}</div>
    <div className="g2" style={{ marginTop: 16, alignItems: 'start' }}>
      <div><div className="sub-h">Priority action bank · next 90 days</div>{bank.length ? <ul className="actlist">{bank.map(li)}</ul> : <Empty t="Star actions to build your bank" />}</div>
      <div><div className="sub-h">Consolidated action list</div>{all.length ? <><ul className="actlist">{all.slice(0, 40).map(li)}</ul>{all.length > 40 && <p className="help">+{all.length - 40} more</p>}</> : <Empty t="No actions yet" />}</div></div></>;
}
function OKRScoreboard({ d }: { d: Blueprint }) {
  const os = d.okrs.objectives.filter(o => has(o.statement));
  if (!os.length) return <Empty t="Your Quarterly OKR Scoreboard will appear here" s="Add an objective and its key results." />;
  return <div className="list-gap">{os.map(o => { const op = objProgress(o), g = d.goals.list.find(x => x.id === o.goal), krIds = o.krs.map(k => k.id);
    const inits = d.okrs.initiatives.filter(it => krIds.includes(it.kr)).map(it => ({ it, act: findAction(d, it.ref) })).filter(x => x.act);
    return <article className="okr" key={o.id}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div><span className="mono" style={{ color: 'var(--c)', fontSize: 10 }}>{o.quarter || 'Objective'}{g ? ' · ' + g.title : ''}</span>
        <h4 style={{ margin: '6px 0 4px', fontFamily: 'var(--f-display)', fontSize: 20, letterSpacing: '-.015em' }}>{o.statement}</h4>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-3)' }}>{o.owner || 'No owner'}{has(o.end) ? ' · ends ' + o.end : ''} · confidence {o.confidence}/10</p></div>
      <div style={{ textAlign: 'right' }}><b className="tnum" style={{ fontFamily: 'var(--f-display)', fontSize: 30, letterSpacing: '-.03em' }}>{fmtPct(op)}</b><br /><span style={{ fontSize: 12, color: 'var(--ink-3)' }}>average progress</span></div></div>
      {o.krs.filter(k => has(k.s)).map(k => { const pr = krProgress(k); return <div className="kr" key={k.id}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}><span style={{ fontWeight: 600, fontSize: 14.5 }}>{k.s}</span><KRBadge st={k.st} /></div>
        <div className="progline"><div className="bar"><i style={{ width: `${barW(pr.p)}%`, background: (pr.p ?? 0) >= 100 ? 'var(--ok)' : 'var(--c)' }} /></div><b>{fmtPct(pr.p)}</b></div>
        <p className="tnum" style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--ink-3)' }}>{k.b || '?'} → <b style={{ color: 'var(--ink)' }}>{k.c || '?'}</b> → {k.t || '?'} {k.u}{k.dir === 'down' ? ' (decreasing)' : ''} · {k.o || 'no owner'}{has(k.d) ? ' · ' + k.d : ''}</p></div>; })}
      {inits.length > 0 && <><div className="sub-h" style={{ marginTop: 16 }}>Linked initiatives</div><ul className="actlist">{inits.map(x => <li key={x.it.id}><span className={`ck ${x.it.st === 'Completed' ? 'on' : ''}`} /><span>{x.act!.a.t} <small>· {x.act!.dr.name}</small></span><KRBadge st={x.it.st} /></li>)}</ul></>}
    </article>; })}</div>;
}

export const DELIVERABLES: Record<BlockId, (p: { d: Blueprint }) => React.ReactElement> = {
  values: CultureCode, beliefs: BeliefManifesto, purpose: NorthStar, bhag: AmbitionMap,
  caps: CapabilityRoadmap, brand: BrandScorecard, goals: GoalBlueprint, okrs: OKRScoreboard
};
