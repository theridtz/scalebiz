import type { ReactNode } from 'react';
import type { BlockId, BlockMeta, FacilitatorNotesData, UnpackItem } from '../types';
import { BLOCK, BLOCKS, LAYER } from '../data/framework';
import { CONTENT } from '../data/content';
import { EXAMPLE_ORG } from '../data/example';
import { EX } from '../lib/model';
import { statusOf } from '../lib/calc';
import { useApp, type PanelKey } from '../lib/store';
import { inViewer } from '../lib/io';
import { Icon, StatusPill } from './ui';
import { DELIVERABLES } from './deliverables';
import { ValuesWorksheet, BeliefsWorksheet, PurposeBuilder } from './worksheets/identity';
import { BhagWorksheet, CapabilitiesWorksheet, BrandWorksheet } from './worksheets/advantage';
import { CustomerWorksheet } from './worksheets/direction';
import { GoalsWorksheet, OKRWorksheet, CriticalNumberWorksheet, KPIWorksheet } from './worksheets/execution';

const WORKSHEETS: Record<BlockId, () => React.ReactElement> = {
  values: ValuesWorksheet, beliefs: BeliefsWorksheet, purpose: PurposeBuilder, bhag: BhagWorksheet, customer: CustomerWorksheet,
  caps: CapabilitiesWorksheet, brand: BrandWorksheet, goals: GoalsWorksheet, critical: CriticalNumberWorksheet, okrs: OKRWorksheet, kpis: KPIWorksheet
};

export function ExpandablePanel({ k, title, sub, open, onToggle, cls = '', children }: { k: string; title: string; sub: string; open: boolean; onToggle: () => void; cls?: string; children: ReactNode }) {
  return <div className={`pn ${cls} ${open ? 'is-open' : ''}`}>
    <button className="pn-h" aria-expanded={open} onClick={onToggle}><span className="k">{k}</span><span className="t">{title}</span><span className="s">{sub}</span><span className="pm"><Icon name="plus" sw={2} /></span></button>
    <div className="collapse"><div><div className="pn-c">{children}</div></div></div></div>;
}

export function GuidingQuestionCard({ item: [k, q, t, list], hidden, accent }: { item: UnpackItem; hidden?: boolean; accent?: string }) {
  return <div className={`qcard ${hidden ? 'q-hidden' : ''}`} style={accent ? { borderTop: `3px solid ${accent}` } : undefined}>
    <span className="mono">{k}</span>{accent ? <p style={{ marginTop: 8 }}>{q}</p> : <h4>{q}</h4>}{t && !accent && <p>{t}</p>}
    {list && <ul>{list.map(x => <li key={x}>{x}</li>)}</ul>}</div>;
}

export function ExampleCard({ id }: { id: BlockId }) {
  const D = DELIVERABLES[id];
  return <><span className="illus"><Icon name="info" sw={2} style={{ width: 12, height: 12 }} /> Illustrative example · fictional company</span><div className="deliv"><D d={EX} /></div></>;
}

export function DeliverablePreview({ b }: { b: BlockMeta }) {
  const { s, mutate, setMode, openBlock, toast, setPrintTarget } = useApp(); const D = DELIVERABLES[b.id]; const done = !!s.done[b.id];
  return <div className="deliv"><div className="deliv-h"><div><span className="mono">Deliverable · {b.n}</span><h3>{b.deliverable}</h3></div>
    <div className="deliv-actions">
      <button className="btn btn-sm btn-ghost" onClick={() => { setMode('build'); openBlock(b.id, { panel: 'build' }); }}><Icon name="edit" /> Edit</button>
      <button className={`btn btn-sm ${done ? 'btn-tint' : 'btn-solid'}`} aria-pressed={done} onClick={() => { mutate(d => { d.done[b.id] = !done; }); toast(!done ? `${b.title} marked complete` : `${b.title} reopened`); }}><Icon name="check" /> {done ? 'Completed' : 'Mark complete'}</button>
      <button className="btn btn-sm btn-ghost" aria-label={`Print ${b.deliverable}`} onClick={() => inViewer() ? toast('Printing is blocked inside the Claude viewer. Open the deployed site to print.') : setPrintTarget({ kind: 'block', id: b.id })}><Icon name="print" /></button></div></div>
    <D d={s} /></div>;
}

export function FacilitatorNotes({ n }: { n: FacilitatorNotesData }) {
  return <div className="notes-grid"><div><h5>Learning intent</h5><p>{n.intent}</p></div><div><h5>Suggested duration</h5><p>{n.duration}</p></div>
    <div><h5>Facilitation instructions</h5><ul>{n.how.map(x => <li key={x}>{x}</li>)}</ul></div><div><h5>Discussion questions</h5><ul>{n.questions.map(x => <li key={x}>{x}</li>)}</ul></div>
    <div><h5>Common pitfalls</h5><ul>{n.pitfalls.map(x => <li key={x}>{x}</li>)}</ul></div><div><h5>Expected deliverable</h5><p>{n.expected}</p></div></div>;
}

const MATURITY = ['#B03A2E', '#C8643B', '#A86A12', '#4E9A6B', '#2F7A4E'];

export function StrategySection({ b }: { b: BlockMeta }) {
  const app = useApp(); const { s, openBlocks, setBlockOpen, panels, setPanel, flashId, openBlock, present, pIndex, qRevealed, revealNextQ, printTarget } = app;
  const L = LAYER[b.layer], C = CONTENT[b.id], i = BLOCKS.indexOf(b), prev = BLOCKS[i - 1], next = BLOCKS[i + 1];
  const open = !!openBlocks[b.id]; const pp = { understand: true, ...(panels[b.id] || {}) } as Partial<Record<PanelKey, boolean>>;
  const tog = (k: PanelKey) => () => setPanel(b.id, k, !pp[k]);
  const W = WORKSHEETS[b.id];
  const revealed = qRevealed[b.id] ?? 1; const total = C.unpack.length;
  const isCurrent = present && pIndex === i + 1;
  const printMe = printTarget?.kind === 'worksheets' || (printTarget?.kind === 'block' && printTarget.id === b.id);
  const goNext = (id: BlockId) => openBlock(id, { panel: app.mode === 'build' ? 'build' : undefined });
  const unpack = b.id === 'purpose'
    ? <div className="canvas5">{C.unpack.map((u, j) => <GuidingQuestionCard key={u[0]} item={u} hidden={present && j >= revealed} />)}</div>
    : b.id === 'caps'
      ? <><p className="prose" style={{ marginBottom: 12 }}>Eight default domains (rename, remove or add your own in the worksheet): {C.domains?.join(', ')}.</p>
        <div className="qgrid">{C.unpack.map((u, j) => <GuidingQuestionCard key={u[0]} item={[`Level ${u[0]}`, u[1]]} accent={MATURITY[j]} hidden={present && j >= revealed} />)}</div></>
      : <div className="qgrid">{C.unpack.map((u, j) => <GuidingQuestionCard key={u[0]} item={u} hidden={present && j >= revealed} />)}</div>;

  return <section className={`block ${open ? 'is-open' : ''} ${flashId === b.id ? 'flash' : ''} ${isCurrent ? 'p-current' : ''} ${printMe ? 'print-me' : ''}`} id={b.anchor} data-block={b.id} style={{ '--c': L.color } as React.CSSProperties} aria-labelledby={`h-${b.id}`}>
    <div className="bh" onClick={() => setBlockOpen(b.id, !open)}>
      <div className="bh-num" aria-hidden="true"><b>{b.n}</b><Icon name={b.id} /></div>
      <div className="bh-main"><div className="bh-meta"><span className="mono">{L.n} · {L.name}</span><StatusPill st={statusOf(b.id, s)} /></div>
        <h2 className="bh-title" id={`h-${b.id}`}><button aria-expanded={open} aria-controls={`body-${b.id}`} style={{ textAlign: 'left' }} onClick={e => { e.stopPropagation(); setBlockOpen(b.id, !open); }}>{b.title}{b.sub ? `: ${b.sub}` : ''}</button></h2>
        <p className="bh-pos">{b.pos}</p><p className="bh-q"><b>Key question:</b> {b.q}</p></div>
      <div className="bh-right"><span className="deliv-chip"><Icon name="file" sw={2} /> {b.deliverable}</span><span className="chev" aria-hidden="true"><Icon name="chevDown" sw={2} /></span></div>
    </div>
    <div className="collapse" id={`body-${b.id}`}><div><div className="bb"><div className="bb-inner">
      <ExpandablePanel k="01" title="Understand" sub="Plain-language concept" open={!!pp.understand} onToggle={tog('understand')}>
        <div className="prose" dangerouslySetInnerHTML={{ __html: C.understand }} />
        <div className="compare">{C.compare.map(([a, t]) => <div key={a}><span className="mono">{a}</span><p>{t}</p></div>)}</div>
        {C.extra && <div className="prose" dangerouslySetInnerHTML={{ __html: C.extra }} />}
        <p className="prose" style={{ marginTop: 14, fontSize: 14.5 }}><strong>How it connects:</strong> {C.connects}</p>
        <div className="connects">{C.links.map(id => <button key={id} onClick={() => goNext(id)}><i style={{ background: LAYER[BLOCK[id].layer].color }} />{BLOCK[id].n} {BLOCK[id].title}</button>)}</div>
      </ExpandablePanel>
      <ExpandablePanel k="02" title="Unpack" sub="Essential elements" open={!!pp.unpack} onToggle={tog('unpack')}>
        {unpack}{present && revealed < total && <button className="btn btn-sm btn-tint reveal-q" style={{ marginTop: 12 }} onClick={() => revealNextQ(b.id, total)}>Reveal next question</button>}
      </ExpandablePanel>
      <ExpandablePanel k="03" title="Explore an example" sub={EXAMPLE_ORG} open={!!pp.example} onToggle={tog('example')}><ExampleCard id={b.id} /></ExpandablePanel>
      <ExpandablePanel k="04" title="Build your own" sub="Interactive worksheet" open={!!pp.build} onToggle={tog('build')} cls="build-only pn-build"><W /></ExpandablePanel>
      <ExpandablePanel k="05" title="Your deliverable" sub={b.deliverable} open={!!pp.deliv} onToggle={tog('deliv')} cls="deliv-only pn-deliv"><DeliverablePreview b={b} /></ExpandablePanel>
      <ExpandablePanel k="i" title="Facilitator notes" sub="Hidden by default" open={!!pp.notes} onToggle={tog('notes')} cls="notes"><FacilitatorNotes n={C.notes} /></ExpandablePanel>
      <nav className="block-nav" aria-label="Building block navigation">
        {prev ? <button onClick={() => goNext(prev.id)}><small>← Previous block</small><span>{prev.n} {prev.title}</span></button> : <span />}
        {next ? <button onClick={() => goNext(next.id)}><small>Next block →</small><span>{next.n} {next.title}</span></button>
          : <button onClick={() => document.getElementById('blueprint')?.scrollIntoView({ behavior: 'smooth' })}><small>Next →</small><span>Your Business Blueprint</span></button>}
      </nav>
    </div></div></div></div>
  </section>;
}
