import type { ReactNode } from 'react';
import type { BlockId, LayerMeta } from '../types';
import { BLOCK, BLOCKS, LAYER } from '../data/framework';
import { allKPIs, barW, cnStatus, countActs, fmtDate, fmtPct, has, kpiCounts, kpiStatus, krProgress, objProgress, purposeStatement } from '../lib/calc';
import { useApp } from '../lib/store';
import { inViewer } from '../lib/io';
import { Field, Icon, KRBadge } from './ui';
import { REISS } from '../data/framework';
import { CapabilityHeatmap, CriticalNumberGauge, RagDot, RagPill, fmtN } from './deliverables';

function Col({ L, children }: { L: LayerMeta; children: ReactNode }) {
  return <section className="bp-col" style={{ '--lc': L.color } as React.CSSProperties}><header><span className="mono">{L.n} · {L.name}</span><h3>{L.q}</h3></header>{children}</section>;
}
function Item({ id, label, children }: { id: BlockId; label: string; children: ReactNode }) {
  const { setMode, openBlock } = useApp();
  return <div className="bp-item"><h4>{label}<button className="edit-only" aria-label={`Edit ${BLOCK[id].title}`} onClick={() => { setMode('build'); openBlock(id, { panel: 'build' }); }}><Icon name="edit" /> Edit</button></h4>{children}</div>;
}
const None = ({ t }: { t: string }) => <p className="none">{t}</p>;

export function BusinessBlueprint() {
  const { s: d, mutate, saved, setPrintTarget, toast, printTarget } = useApp();
  const vals = d.values.cards.filter(c => has(c.name));
  let bel = d.beliefs.cards.filter(x => has(x.believe)); if (bel.some(x => x.star)) bel = bel.filter(x => x.star);
  const ms = d.bhag.milestones.filter(m => has(m.year) || has(m.value));
  const tops = d.caps.top.map(id => d.caps.domains.find(x => x.id === id)).filter(Boolean) as typeof d.caps.domains;
  const proms = d.brand.promises.filter(p => has(p.title)), goals = d.goals.list.filter(g => has(g.title)), objs = d.okrs.objectives.filter(o => has(o.statement));
  const n = BLOCKS.filter(b => d.done[b.id]).length;
  const view = printTarget?.kind === 'blueprint' ? 'expanded' : d.ui.bpView;
  const ps = purposeStatement(d);
  return <section className="sec" id="blueprint" aria-labelledby="bpTitle">
    <div className="wrap bp" id="bp" data-view={view}>
      <div className="sec-head"><h2 id="bpTitle">Your business <br />blueprint.</h2><p>Your answers, assembled into one living page. Every item links back to its worksheet. Use the compact view for the executive summary and the expanded view for detail.</p></div>
      <div className="bp-meta">
        <Field path="meta.org" label="Organisation name" ph="Your organisation" /><Field path="meta.period" label="Strategic period" ph="e.g. FY2027" />
        <div className="bp-stat"><small>Completion</small><b>{n} of {BLOCKS.length} blocks</b></div><div className="bp-stat"><small>Last updated</small><b>{fmtDate(saved.at)}</b></div></div>
      <div className="toolbar"><div className="segv" role="group" aria-label="Blueprint view">{(['compact', 'expanded'] as const).map(v =>
        <button key={v} aria-pressed={d.ui.bpView === v} onClick={() => mutate(x => { x.ui.bpView = v; })}>{v === 'compact' ? 'Compact executive view' : 'Expanded detail view'}</button>)}</div>
        <div className="left"><button className="btn btn-sm btn-ghost" onClick={() => inViewer() ? toast('Printing is blocked inside the Claude viewer. Open the deployed site to print.') : setPrintTarget({ kind: 'blueprint' })}><Icon name="print" />Print A3 blueprint</button></div></div>
      <div className="bp-grid">
        <Col L={LAYER.identity}>
          <Item id="values" label="Core values">{vals.length ? <><div className="val-pills">{vals.map(c => <span key={c.id}>{c.name}</span>)}</div>
            <div className="bp-detail" style={{ marginTop: 8 }}><ul>{vals.map(c => <li key={c.id}><b>{c.name}:</b> {c.def}</li>)}</ul></div></> : <None t="No values yet" />}</Item>
          <Item id="beliefs" label="Belief statements">{bel.length ? <ul>{bel.map(c => <li key={c.id}>{c.believe}<span className="bp-detail" style={{ color: 'var(--ink-3)' }}>→ {c.therefore}</span></li>)}</ul> : <None t="No beliefs yet" />}</Item>
          <Item id="purpose" label="Purpose">{has(ps) ? <p style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: 16 }}>{ps}</p> : <None t="No purpose statement yet" />}</Item>
        </Col>
        <Col L={LAYER.direction}>
          <Item id="bhag" label="BHAG">{has(d.bhag.statement) ? <><p style={{ fontFamily: 'var(--f-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-.01em' }}>{d.bhag.statement}</p>
            <p style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-3)' }}>{d.bhag.metric}{has(d.bhag.year) ? ` · target year ${d.bhag.year}` : ''}</p></> : <None t="No BHAG yet" />}</Item>
          <Item id="bhag" label="Milestones">{ms.length ? <ul>{ms.map(m => <li key={m.label}><b>{m.year}</b> · {m.value}<span className="bp-detail" style={{ color: 'var(--ink-3)' }}>{m.note}</span></li>)}</ul> : <None t="No milestones yet" />}</Item>
          <Item id="customer" label="Core customer">{has(d.customer.name) || has(d.customer.role) ? <><p style={{ fontWeight: 600 }}>{d.customer.name}{has(d.customer.role) ? <span style={{ fontWeight: 400, color: 'var(--ink-3)' }}> · {d.customer.role}</span> : null}</p>
            {Object.values(d.customer.motivations).includes('high') && <div className="val-pills" style={{ marginTop: 6 }}>{REISS.filter(r => d.customer.motivations[r.id] === 'high').map(r => <span key={r.id}>{r.name}</span>)}</div>}
            {has(d.customer.quote) && <p className="bp-detail" style={{ marginTop: 6, fontSize: 13, color: 'var(--ink-3)', fontStyle: 'italic' }}>“{d.customer.quote}”</p>}</> : <None t="No core customer yet" />}</Item>
        </Col>
        <Col L={LAYER.advantage}>
          <Item id="caps" label="Capability priorities">{tops.length ? <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5 }}>{tops.map(x => <li key={x.id}><b>{x.name}</b> <span style={{ color: 'var(--ink-3)' }}>{x.cur || '?'}→{x.des || '?'}</span></li>)}</ol> : <None t="No top three yet" />}
            {d.caps.domains.some(x => x.cur) && <div className="bp-detail" style={{ marginTop: 10 }}><CapabilityHeatmap domains={d.caps.domains} compact /></div>}</Item>
          <Item id="brand" label="Brand promises & KPIs">{proms.length ? <ul>{proms.map(p => <li key={p.id}><b>{p.title}</b><br /><span style={{ color: 'var(--ink-3)' }}>{p.kpi}{has(p.current) || has(p.target) ? `: ${p.current || '?'} → ${p.target || '?'}${p.unit === '%' ? '%' : ''}` : ''}</span></li>)}</ul> : <None t="No promises yet" />}</Item>
        </Col>
        <Col L={LAYER.execution}>
          <Item id="goals" label="Annual goals">{goals.length ? <ul className="bp-goals">{goals.map(g => <li key={g.id}><b>{g.title}</b>{has(g.owner) && <span style={{ color: 'var(--ink-3)' }}> · {g.owner}</span>}
            <span className="bp-detail" style={{ color: 'var(--ink-3)' }}>{countActs(g)} actions across 8 drivers · {g.drivers.flatMap(x => x.actions).filter(a => a.done && has(a.t)).length} done</span></li>)}</ul> : <None t="No annual goals yet" />}</Item>
          <Item id="critical" label="Critical number">{has(d.critical.annual.name) || has(d.critical.quarter.name) ? ([['Year', d.critical.annual], ['Quarter', d.critical.quarter]] as const).filter(([, cn]) => has(cn.name)).map(([l, cn]) =>
            <div key={l} className="bp-cn"><div className="row"><span><small className="mono">{l}</small> {cn.name}</span><RagPill st={cnStatus(cn)} /></div>
              <p className="tnum" style={{ fontSize: 13, color: 'var(--ink-3)', margin: '2px 0 6px' }}><b style={{ color: 'var(--ink)', fontSize: 16 }}>{cn.current ? fmtN(cn.current) : '—'}</b> / {cn.green ? fmtN(cn.green) : '—'} {cn.unit}</p><CriticalNumberGauge cn={cn} compact /></div>)
            : <None t="No critical number yet" />}</Item>
          <Item id="okrs" label="Quarterly priorities">{objs.length ? <ul className="bp-prio">{objs.map(o => <li key={o.id}><span><b>{o.statement}</b><span style={{ color: 'var(--ink-3)' }}> · {o.owner || 'no owner'}{has(o.end) ? ' · ' + o.end : ''}</span>
            {o.krs.some(k => has(k.s)) && <span className="bp-detail" style={{ color: 'var(--ink-3)', fontSize: 12 }}>{fmtPct(objProgress(o))} key result progress</span>}</span><KRBadge st={o.st} />
            {o.krs.filter(k => has(k.s)).map(k => { const p = krProgress(k).p; return <div className="bp-kr bp-detail" key={k.id}><div className="row"><span>{k.s}</span><b className="tnum">{fmtPct(p)}</b></div>
              <div className="bar"><i style={{ width: `${barW(p)}%`, background: 'var(--lc)' }} /></div></div>; })}</li>)}</ul>
            : <None t="No priorities yet" />}</Item>
          <Item id="kpis" label="KPIs">{allKPIs(d).some(k => has(k.current)) ? (() => { const c = kpiCounts(d); return <>
            <p className="bp-kpi-sum"><span><RagDot st="green" />{c.green}</span><span><RagDot st="amber" />{c.amber}</span><span><RagDot st="red" />{c.red}</span></p>
            <ul className="bp-detail bp-kpis">{allKPIs(d).filter(k => has(k.current)).map(k => <li key={k.id}><RagDot st={kpiStatus(k)} /> {k.name} <span className="tnum" style={{ color: 'var(--ink-3)' }}>{k.current}/{k.target} {k.unit}</span></li>)}</ul></>; })()
            : <None t="No KPI values yet" />}</Item>
        </Col>
      </div>
    </div></section>;
}
