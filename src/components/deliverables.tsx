import { REISS } from '../data/framework';
import type { BlockId, Blueprint, CapDomain, CriticalNumber, KPI, Promise_ } from '../types';
import { allActions, allKPIs, barW, capGap, capPrio, capScore, cnScale, cnStatus, countActs, findAction, fmtPct, gapHeat, has, kpiCounts, kpiStatus, krProgress, linkLabel, num, objProgress, purposeStatement, RAG_LABEL } from '../lib/calc';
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
export function CustomerAvatar({ d, compact }: { d: Blueprint; compact?: boolean }) {
  const c = d.customer, highs = REISS.filter(r => c.motivations[r.id] === 'high'), lows = REISS.filter(r => c.motivations[r.id] === 'low');
  if (!has(c.name) && !has(c.role) && !highs.length) return <Empty t="Your Core Customer Avatar will appear here" s="Name the person, then sort the motivation cards." />;
  const initials = (c.name || c.role || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const rows: [string, string][] = [['Goals', c.goals], ['Pains', c.pains], ['Buying triggers', c.triggers], ['Where to find them', c.channels]];
  return <div className={`avatar ${compact ? 'compact' : ''}`}>
    <div className="av-id"><span className="av-face" aria-hidden="true">{initials}</span><div><span className="mono" style={{ color: 'var(--c)', fontSize: 10 }}>Core customer</span>
      <h4>{c.name || 'Unnamed'}</h4><p className="av-role">{c.role}</p></div></div>
    {has(c.segment) && <p className="av-seg">{c.segment}</p>}
    {has(c.quote) && <blockquote className="av-q">“{c.quote.replace(/^[“"]|[”"]$/g, '')}”</blockquote>}
    <div className="av-mot"><div><span className="sub-lbl">Runs high</span><div className="chips">{highs.length ? highs.map(r => <span key={r.id} className="mchip hi" title={r.high}>{r.name}</span>) : <span className="help">None chosen</span>}</div></div>
      <div><span className="sub-lbl">Runs low</span><div className="chips">{lows.length ? lows.map(r => <span key={r.id} className="mchip lo" title={r.low}>{r.name}</span>) : <span className="help">None chosen</span>}</div></div></div>
    {!compact && highs.length > 0 && <ul className="av-impl">{[...highs, ...lows].map(r => <li key={r.id}><b>{r.name} {c.motivations[r.id] === 'high' ? '↑' : '↓'}</b> {c.motivations[r.id] === 'high' ? r.high : r.low}</li>)}</ul>}
    {!compact && <div className="av-grid">{rows.filter(([, v]) => has(v)).map(([k, v]) => <div key={k}><span className="sub-lbl">{k}</span><p>{v}</p></div>)}</div>}
    {!compact && has(c.notUs) && <p className="av-not"><b>Not our customer:</b> {c.notUs}</p>}
  </div>;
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
/* ---------- Critical Number ---------- */
export const RagPill = ({ st }: { st: 'red' | 'amber' | 'green' | 'super' | null }) =>
  <span className={`rag-pill rag-${st ?? 'none'}`}><i />{st ? RAG_LABEL[st] : 'Not set'}</span>;
export const fmtN = (v: string) => { const n = num(v); return n == null ? v : n.toLocaleString('en-SG', { maximumFractionDigits: 2 }); };

/** Horizontal gauge: red, amber, green and super-green zones from the thresholds, with a marker for today. */
export function CriticalNumberGauge({ cn, compact }: { cn: CriticalNumber; compact?: boolean }) {
  const sc = cnScale(cn); const st = cnStatus(cn);
  if (!sc || num(cn.green) == null) return <div className="cn-band empty" aria-hidden="true" />;
  const up = cn.dir !== 'down';
  const a = sc.pos(cn.amber), g = sc.pos(cn.green)!, x = sc.pos(cn.stretch), cur = sc.pos(cn.current), base = sc.pos(cn.baseline);
  const zones: [string, number, number][] = up
    ? [['red', 0, a ?? g], ...(a != null ? [['amber', a, g] as [string, number, number]] : []), ['green', g, x ?? 100], ...(x != null ? [['super', x, 100] as [string, number, number]] : [])]
    : [...(x != null ? [['super', 0, x] as [string, number, number]] : []), ['green', x ?? 0, g], ...(a != null ? [['amber', g, a] as [string, number, number]] : []), ['red', a ?? g, 100]];
  return <div className={`cn-gauge ${compact ? 'compact' : ''}`} role="img" aria-label={`${cn.name || 'Critical number'}: ${cn.current || 'no value'}${cn.unit ? ' ' + cn.unit : ''}, target ${cn.green}, status ${st ? RAG_LABEL[st] : 'not set'}`}>
    <div className="cn-band">{zones.map(([z, from, to]) => <span key={z} className={`z-${z}`} style={{ left: `${from}%`, width: `${Math.max(0, to - from)}%` }} />)}
      {base != null && <b className="cn-base" style={{ left: `${base}%` }} title={`Baseline ${cn.baseline}`} />}
      {cur != null && <b className="cn-cur" style={{ left: `${cur}%` }} />}</div>
    {!compact && <div className="cn-ticks">{[['Amber', cn.amber, a], ['Target', cn.green, g], ['Stretch', cn.stretch, x]].filter(t => t[2] != null).map(([l, v, p]) =>
      <span key={l as string} style={{ left: `${p}%` }}><b>{fmtN(v as string)}</b>{l as string}</span>)}</div>}
  </div>;
}
export function CriticalNumberCard({ cn, label, d }: { cn: CriticalNumber; label: string; d: Blueprint }) {
  const st = cnStatus(cn);
  return <article className="cn-card"><div className="cn-head"><span className="mono">{label}{cn.period ? ` · ${cn.period}` : ''}</span><RagPill st={st} /></div>
    <h4>{cn.name || 'Not set yet'}</h4>
    <div className="cn-now"><b className="tnum">{has(cn.current) ? fmtN(cn.current) : '—'}</b><span>{cn.unit}{has(cn.green) ? ` · target ${fmtN(cn.green)}` : ''}{has(cn.baseline) ? ` · from ${fmtN(cn.baseline)}` : ''}</span></div>
    <CriticalNumberGauge cn={cn} />
    <dl className="cn-meta"><div><dt>Owner</dt><dd>{cn.owner || '—'}</dd></div><div><dt>Direction</dt><dd>{cn.dir === 'down' ? 'Lower is better' : 'Higher is better'}</dd></div>{cn.link && linkLabel(d, cn.link) && <div><dt>Linked to</dt><dd>{linkLabel(d, cn.link)}</dd></div>}</dl>
    {has(cn.why) && <p className="cn-why">{cn.why}</p>}</article>;
}
function CriticalNumberDeliverable({ d }: { d: Blueprint }) {
  const { annual, quarter } = d.critical;
  if (!has(annual.name) && !has(quarter.name)) return <Empty t="Your Critical Number will appear here" s="Choose one number for the year and one for the quarter." />;
  return <div className="cn-pair"><CriticalNumberCard cn={annual} label="This year" d={d} /><CriticalNumberCard cn={quarter} label="This quarter" d={d} /></div>;
}

/* ---------- Quarterly Priorities ---------- */
function PrioritiesScoreboard({ d }: { d: Blueprint }) {
  const os = d.okrs.objectives.filter(o => has(o.statement));
  if (!os.length) return <Empty t="Your Quarterly Priorities Scoreboard will appear here" s="Add three to five priorities with an owner and a due date." />;
  const done = os.filter(o => o.st === 'Completed').length;
  return <><div className="prio-summary"><span><b className="tnum">{os.length}</b> priorities</span><span><b className="tnum">{done}</b> completed</span><span><b className="tnum">{os.filter(o => o.st === 'At Risk' || o.st === 'Off Track').length}</b> at risk or off track</span>{has(d.critical.quarter.name) && <span className="prio-cn">Quarter’s Critical Number: <b>{d.critical.quarter.name}</b></span>}</div>
    <div className="list-gap">{os.map((o, oi) => { const op = objProgress(o), g = d.goals.list.find(x => x.id === o.goal), krIds = o.krs.map(k => k.id);
    const inits = d.okrs.initiatives.filter(it => it.kr === 'p:' + o.id || krIds.includes(it.kr)).map(it => ({ it, act: findAction(d, it.ref) })).filter(x => x.act);
    return <article className="okr" key={o.id}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ flex: 1, minWidth: 260 }}><span className="mono" style={{ color: 'var(--c)', fontSize: 10 }}>Priority {oi + 1}{o.quarter ? ' · ' + o.quarter : ''}{g ? ' · ' + g.title : ''}</span>
        <h4 style={{ margin: '6px 0 4px', fontFamily: 'var(--f-display)', fontSize: 20, letterSpacing: '-.015em' }}>{o.statement}</h4>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-3)' }}>{o.owner || 'No owner'}{has(o.end) ? ' · due ' + o.end : ''} · confidence {o.confidence}/10</p>
        {has(o.doneDef) && <p className="done-def"><b>Done looks like:</b> {o.doneDef}</p>}</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}><KRBadge st={o.st} />{o.supportsCN && <span className="cn-chip">Moves the Critical Number</span>}
        {op != null && <span style={{ fontSize: 12, color: 'var(--ink-3)' }}><b className="tnum" style={{ fontFamily: 'var(--f-display)', fontSize: 22, color: 'var(--ink)' }}>{fmtPct(op)}</b> key result progress</span>}</div></div>
      {o.krs.filter(k => has(k.s)).map(k => { const pr = krProgress(k); return <div className="kr" key={k.id}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}><span style={{ fontWeight: 600, fontSize: 14.5 }}>{k.s}</span><KRBadge st={k.st} /></div>
        <div className="progline"><div className="bar"><i style={{ width: `${barW(pr.p)}%`, background: (pr.p ?? 0) >= 100 ? 'var(--ok)' : 'var(--c)' }} /></div><b>{fmtPct(pr.p)}</b></div>
        <p className="tnum" style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--ink-3)' }}>{k.b || '?'} → <b style={{ color: 'var(--ink)' }}>{k.c || '?'}</b> → {k.t || '?'} {k.u}{k.dir === 'down' ? ' (decreasing)' : ''} · {k.o || 'no owner'}{has(k.d) ? ' · ' + k.d : ''}</p></div>; })}
      {inits.length > 0 && <><div className="sub-h" style={{ marginTop: 16 }}>Linked initiatives</div><ul className="actlist">{inits.map(x => <li key={x.it.id}><span className={`ck ${x.it.st === 'Completed' ? 'on' : ''}`} /><span>{x.act!.a.t} <small>· {x.act!.dr.name}</small></span><KRBadge st={x.it.st} /></li>)}</ul></>}
    </article>; })}</div></>;
}

/* ---------- KPIs ---------- */
export const RagDot = ({ st }: { st: 'red' | 'amber' | 'green' | null }) => <i className={`rag-dot rag-${st ?? 'none'}`} aria-label={st ? RAG_LABEL[st] : 'No status'} role="img" />;
export function KPIScoreboard({ d, compact }: { d: Blueprint; compact?: boolean }) {
  const ks = allKPIs(d); const c = kpiCounts(d);
  if (!ks.some(k => has(k.current) || has(k.target))) return <Empty t="Your KPI Scoreboard will appear here" s="Give each KPI a target and a current value." />;
  const row = (k: KPI) => { const st = kpiStatus(k); return <tr key={k.id}><td><span className="kpi-name"><RagDot st={st} />{k.name}</span></td>{!compact && <td><span className="src-tag">{k.source}</span></td>}<td>{k.owner || '—'}</td>{!compact && <td>{k.f}</td>}
    <td className="tnum num-cell"><b>{has(k.current) ? fmtN(k.current) : '—'}</b> <span>/ {has(k.target) ? fmtN(k.target) : '—'} {k.unit}</span></td><td className="dir-cell">{k.dir === 'down' ? '↓ lower is better' : '↑ higher is better'}</td></tr>; };
  return <><div className="prio-summary"><span><RagDot st="green" /><b className="tnum">{c.green}</b> green</span><span><RagDot st="amber" /><b className="tnum">{c.amber}</b> amber</span><span><RagDot st="red" /><b className="tnum">{c.red}</b> red</span>{c.none > 0 && <span style={{ color: 'var(--ink-3)' }}>{c.none} without values</span>}</div>
    <div className="tbl-wrap"><table className="tbl kpi-tbl" style={{ minWidth: compact ? 0 : 720 }}><thead><tr><th>KPI</th>{!compact && <th>Source</th>}<th>Owner</th>{!compact && <th>Frequency</th>}<th>Current / target</th><th>Direction</th></tr></thead><tbody>{ks.map(row)}</tbody></table></div></>;
}

export const DELIVERABLES: Record<BlockId, (p: { d: Blueprint }) => React.ReactElement> = {
  values: CultureCode, beliefs: BeliefManifesto, purpose: NorthStar, bhag: AmbitionMap, customer: CustomerAvatar,
  caps: CapabilityRoadmap, brand: BrandScorecard, goals: GoalBlueprint, critical: CriticalNumberDeliverable, okrs: PrioritiesScoreboard, kpis: KPIScoreboard
};
