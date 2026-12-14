import { useEffect, useRef } from 'react';
import { BLOCKS, LAYERS } from '../data/framework';
import { statusOf, filled, has, cnStatus, kpiCounts, allKPIs, RAG_LABEL } from '../lib/calc';
import { useApp } from '../lib/store';
import { download, agendaMarkdown, slug } from '../lib/io';
import type { BlockId } from '../types';
import { Icon, StatusPill } from './ui';
import { ConceptualDashboard } from './ConceptualDashboard';
import { StrategySection } from './StrategySection';
import { useActions } from './chrome';
import { CriticalNumberGauge, RagDot, fmtN } from './deliverables';
import type { CriticalNumber } from '../types';

/** Adds .seen once an element scrolls into view (entrance motion). */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); } }), { threshold: .12 });
    root.querySelectorAll('.inview').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Hero() {
  const A = useActions();
  return <section className="hero" id="hero" aria-labelledby="heroTitle"><div className="wrap hero-grid">
    <div><p className="eyebrow mono rise" style={{ '--d': '80ms' } as React.CSSProperties}>Eleven Building Blocks. One Aligned Business.</p>
      <h1 id="heroTitle"><span className="l"><span className="rise" style={{ '--d': '160ms' } as React.CSSProperties}>Build with purpose.</span></span>
        <span className="l"><span className="rise" style={{ '--d': '260ms' } as React.CSSProperties}>Scale with <span className="serif">intent.</span></span></span></h1></div>
    <div className="hero-side">
      <p className="rise" style={{ '--d': '360ms' } as React.CSSProperties}>A practical business-building framework that transforms organisational identity, strategic ambition and competitive advantage into measurable execution.</p>
      <div className="support rise" style={{ '--d': '440ms' } as React.CSSProperties}><span><i style={{ background: 'var(--id)' }} />Define who we are</span><span><i style={{ background: 'var(--dir)' }} />Decide where we go</span><span><i style={{ background: 'var(--adv)' }} />Build what we need</span><span><i style={{ background: 'var(--exe)' }} />Execute what matters</span></div>
      <div className="btn-row rise" style={{ '--d': '520ms' } as React.CSSProperties}>
        <button className="btn btn-primary" onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}>Explore the Framework <Icon name="arrow" /></button>
        <button className="btn btn-ghost" onClick={A.heroBuild}>Build My Business Blueprint</button></div></div>
  </div></section>;
}

export function DashboardSection({ current }: { current: boolean }) {
  return <section className={`dash ${current ? 'p-current' : ''}`} id="dashboard" aria-labelledby="dashTitle"><div className="wrap">
    <div className="dash-head rise" style={{ '--d': '600ms' } as React.CSSProperties}><h2 className="mono" id="dashTitle" style={{ margin: 0 }}>Business Building Dashboard · Four layers, eleven blocks</h2><span className="hint">Move across the dashboard to open each block. Click to dive in.</span></div>
    <ConceptualDashboard />
    <Scoreboard />
    <div className="dash-foot"><span>Identity anchors Direction. Direction sets the Advantage you must build. Advantage is delivered through Execution.</span><span><kbd>←</kbd> <kbd>→</kbd> to move · <kbd>Enter</kbd> to open</span></div>
  </div></section>;
}

/** Scoreboard strip under the dashboard: the numbers the Execution layer produces, read in five seconds. */
function ScoreCN({ cn, label }: { cn: CriticalNumber; label: string }) {
  const st = cnStatus(cn);
  return <div className="sb-cell sb-cn"><div className="sb-top"><span className="mono">{label}</span>{st && <span className={`rag-pill rag-${st}`}><i />{RAG_LABEL[st]}</span>}</div>
    <p className="sb-name">{cn.name}</p><p className="sb-val tnum"><b>{cn.current ? fmtN(cn.current) : '—'}</b><span> / {cn.green ? fmtN(cn.green) : '—'} {cn.unit}</span></p><CriticalNumberGauge cn={cn} compact /></div>;
}
export function Scoreboard() {
  const { s, openBlock, mode } = useApp(); const go = (id: BlockId) => openBlock(id, { panel: mode === 'build' ? 'build' : undefined });
  const { annual, quarter } = s.critical; const pr = s.okrs.objectives.filter(o => has(o.statement)); const kc = kpiCounts(s); const nk = allKPIs(s).filter(k => has(k.current)).length;
  if (!has(annual.name) && !has(quarter.name) && !pr.length && !nk) return <div className="scoreboard sb-empty rise" style={{ '--d': '760ms' } as React.CSSProperties}>
    <span className="mono">Scoreboard</span><p>Your Critical Number, quarterly priorities and KPI lights will show here as you build.</p>
    <button className="btn btn-sm btn-ghost" onClick={() => go('critical')}>Set your Critical Number <Icon name="arrow" /></button></div>;
  const cnt = (st: string) => pr.filter(o => o.st === st).length;
  return <div className="scoreboard rise" style={{ '--d': '760ms' } as React.CSSProperties} aria-label="Scoreboard">
    <button className="sb-cell-btn" onClick={() => go('critical')} aria-label="Open Critical Number">{has(annual.name) ? <ScoreCN cn={annual} label="Critical Number · year" /> : <div className="sb-cell"><span className="mono">Critical Number · year</span><p className="sb-none">Not set</p></div>}</button>
    <button className="sb-cell-btn" onClick={() => go('critical')} aria-label="Open quarterly Critical Number">{has(quarter.name) ? <ScoreCN cn={quarter} label="Critical Number · quarter" /> : <div className="sb-cell"><span className="mono">Critical Number · quarter</span><p className="sb-none">Not set</p></div>}</button>
    <button className="sb-cell-btn" onClick={() => go('okrs')} aria-label="Open Quarterly Priorities"><div className="sb-cell"><div className="sb-top"><span className="mono">Quarterly priorities</span></div>
      <p className="sb-val tnum"><b>{pr.length}</b><span> set · {cnt('Completed')} done</span></p>
      <div className="sb-prio">{pr.map(o => <i key={o.id} className={`p-${(o.st || 'Not Started').toLowerCase().replace(/\s/g, '')}`} title={`${o.statement} · ${o.st}`} />)}</div>
      <p className="sb-sub">{cnt('On Track')} on track · {cnt('At Risk') + cnt('Off Track')} at risk</p></div></button>
    <button className="sb-cell-btn" onClick={() => go('kpis')} aria-label="Open KPI Scoreboard"><div className="sb-cell"><div className="sb-top"><span className="mono">KPIs</span></div>
      <p className="sb-val tnum"><b>{nk}</b><span> tracked</span></p>
      <div className="sb-lights"><span><RagDot st="green" />{kc.green}</span><span><RagDot st="amber" />{kc.amber}</span><span><RagDot st="red" />{kc.red}</span></div></div></button>
  </div>;
}

export function LayersExplainer() {
  const { openBlock, mode } = useApp(); const ref = useInView<HTMLElement>();
  return <section className="sec" id="layers" aria-labelledby="layersTitle" style={{ paddingTop: 'clamp(24px,4vw,48px)' }} ref={ref}><div className="wrap">
    <div className="sec-head inview"><h2 id="layersTitle">Four strategic layers.<br /><span className="serif" style={{ color: 'var(--ink-3)' }}>One logic.</span></h2><p>Each layer answers one question and feeds the next. Work top to bottom the first time; review bottom to top every quarter.</p></div>
    <div className="layers">{LAYERS.map(L => <article className="layer-card inview" key={L.id} style={{ '--lc': L.color } as React.CSSProperties}><span className="mono">Layer {L.n} · {L.name}</span><h3>{L.q}</h3><p>{L.desc}</p>
      <ul>{BLOCKS.filter(b => b.layer === L.id).map(b => <li key={b.id}><button onClick={() => openBlock(b.id, { panel: mode === 'build' ? 'build' : undefined })}><span><em>{b.n}</em>{b.title}</span><Icon name="arrow" /></button></li>)}</ul></article>)}</div>
    <p className="layer-flow"><b>Who we are</b> → <b>Where we are going</b> → <b>How we win</b> → <b>How we make it happen</b></p>
  </div></section>;
}

export function BlocksSection({ current }: { current: boolean }) {
  const A = useActions(); const ref = useInView<HTMLElement>();
  return <section className={`sec blocks-intro ${current ? 'p-current' : ''}`} id="blocks" aria-labelledby="blocksTitle" ref={ref}><div className="wrap">
    <div className="sec-head inview"><h2 id="blocksTitle">The eleven<br />building blocks.</h2><p>Each block opens into five panels: Understand, Unpack and an Example in Explore Mode, plus a Build worksheet and your Deliverable in Build Mode.</p></div>
    <div className="toolbar"><div className="left"><button className="btn btn-sm btn-ghost" onClick={A.expandAll}><Icon name="expand" />Expand all</button><button className="btn btn-sm btn-ghost" onClick={A.collapseAll}><Icon name="collapse" />Collapse all</button></div>
      <div className="left"><button className="btn btn-sm btn-ghost" onClick={A.presentStart}><Icon name="play" />Presentation Mode</button></div></div>
    <div id="blocksList">{LAYERS.map(L => <div key={L.id}>
      <div className="layer-divider" id={L.anchor} style={{ '--lc': L.color } as React.CSSProperties}><b>{L.n} · {L.name}</b><span>{L.q}</span></div>
      {BLOCKS.filter(b => b.layer === L.id).map(b => <StrategySection key={b.id} b={b} />)}</div>)}</div>
  </div></section>;
}

const RHYTHM: [string, string, string, string[], number][] = [
  ['Annually', 'Strategic Alignment', 'Review core values, beliefs, purpose, BHAG, core customer and annual goals.', ['--id', '--id', '--id', '--dir', '--dir', '--exe'], 1],
  ['Quarterly', 'Strategic Priorities', 'Review capability gaps, reset the quarterly Critical Number and set three to five priorities.', ['--adv', '--exe', '--exe'], 4],
  ['Monthly', 'Business Performance', 'Review capability development and the full KPI scoreboard, including brand promise KPIs.', ['--adv', '--exe'], 12],
  ['Weekly', 'Execution & Accountability', 'Read the scoreboard: Critical Number, weekly KPIs, priority status, blockers and next actions.', ['--exe'], 52],
  ['Daily', 'Actions & Habits', 'Execute priority actions and Harada routines.', ['--exe'], 0]
];
export function ReviewRhythm() {
  const { s, toast } = useApp(); const ref = useInView<HTMLElement>();
  return <section className="sec" id="rhythm" aria-labelledby="rhythmTitle" ref={ref}><div className="wrap">
    <div className="sec-head inview"><h2 id="rhythmTitle">Make it a rhythm,<br /><span className="serif" style={{ color: 'var(--ink-3)' }}>not a retreat.</span></h2><p>The blueprint only works if you return to it. Here is the operating cadence for using the OS after the workshop.</p></div>
    <div className="rhythm">{RHYTHM.map(([f, h, p, dots, ticks]) => <article className="rh inview" key={f}><span className="freq">{f}</span><h3>{h}</h3><p>{p}</p>
      <div className="dots">{dots.map((c, i) => <i key={i} style={{ background: `var(${c})` }} />)}</div>
      {ticks ? <div className="ticks" style={ticks > 12 ? { gap: 1 } : undefined}>{Array.from({ length: ticks }, (_, i) => <i key={i} className="on" />)}</div>
        : <div className="ticks" style={{ height: 4, borderRadius: 2, background: 'repeating-linear-gradient(90deg,var(--ink) 0 1px,transparent 1px 3px)' }} />}</article>)}</div>
    <div className="btn-row" style={{ marginTop: 18 }}><button className="btn btn-primary" onClick={async () => { if (await download(`${slug(s.meta.org)}-review-agenda.md`, agendaMarkdown(s.meta.org), 'text/markdown')) toast('Meeting agenda and checklist downloaded'); }}><Icon name="download" />Download meeting agenda &amp; review checklist</button></div>
  </div></section>;
}

export function ExportControls() {
  const { s } = useApp(); const A = useActions(); const ref = useInView<HTMLElement>();
  const items: [BlockId | 'blueprint', string][] = [...BLOCKS.map(b => [b.id, b.deliverable.replace(/^Our /, '')] as [BlockId, string]), ['blueprint', 'Consolidated One-Page Business Blueprint (A3)']];
  return <section className="sec" id="export" aria-labelledby="exportTitle" ref={ref}><div className="wrap">
    <div className="sec-head inview"><h2 id="exportTitle">Export &amp; next actions.</h2><p>Print any deliverable as a PDF, back up your work, or pick up where you left off on this browser.</p></div>
    <div className="exp-grid">
      <div className="exp-card"><h3>Your twelve deliverables</h3><p>Each prints on its own page. The consolidated blueprint prints as a single A3 landscape sheet.</p>
        <ol className="dlist">{items.map(([id, label]) => { const st = id === 'blueprint' ? (BLOCKS.every(b => s.done[b.id]) ? 'done' : BLOCKS.some(b => filled(b.id, s)) ? 'prog' : 'none') : statusOf(id, s);
          return <li key={id}><span>{label}</span><StatusPill st={st} /><button aria-label={`Print ${label}`} onClick={() => A.print(id === 'blueprint' ? { kind: 'blueprint' } : { kind: 'block', id })}><Icon name="print" /> Print / PDF</button></li>; })}</ol>
        <div className="btn-row" style={{ marginTop: 16 }}><button className="btn btn-sm btn-ghost" onClick={() => A.print({ kind: 'worksheets' })}><Icon name="print" />Print all worksheets</button></div></div>
      <div className="exp-card"><h3>Save, share, restart</h3><p>Your work saves automatically to this browser. Export a backup to move it to another device or share it with your team.</p>
        <div className="btn-col">
          <button className="btn btn-primary" onClick={A.exportJSON}><Icon name="download" />Export blueprint (.json)</button>
          <button className="btn btn-ghost" onClick={A.openImport}><Icon name="upload" />Import a blueprint (.json)</button>
          <button className="btn btn-ghost" onClick={() => A.print({ kind: 'blueprint' })}><Icon name="print" />Print / save A3 blueprint as PDF</button>
          <button className="btn btn-ghost" onClick={A.loadExample}><Icon name="eye" />Load the example blueprint</button>
          <button className="btn btn-ghost" onClick={A.clearExample} disabled={!s.meta.fromExample}><Icon name="x" />Clear example data</button>
          <button className="btn btn-danger" onClick={A.reset}><Icon name="refresh" />Start a new blueprint</button></div>
        <p className="note-local"><Icon name="lock" />Stored only in this browser’s local storage. It does not sync across devices or browsers, and clearing browser data removes it. Export regularly.</p></div>
    </div></div></section>;
}
