import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { BlockMeta, LayerMeta } from '../types';
import { BLOCKS, LAYERS } from '../data/framework';
import { panelArt } from '../data/art';
import { STATUS_LABEL, statusOf, summary } from '../lib/calc';
import { useApp } from '../lib/store';
import { Icon } from './ui';

/* The image-accordion dashboard. Panels grow with flex-grow (the brief's signature motion);
   layers grow with the sum of their panels so the layer bands track the open panel. */
const OPEN_G = 5.6, LAYER_BONUS = 4.6;
const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

function Panel({ b, color, layer, open, onEnter, onFocusPanel, onActivate }: { b: BlockMeta; color: string; layer: LayerMeta; open: boolean; onEnter: () => void; onFocusPanel: () => void; onActivate: () => void }) {
  const { s, mode, openBlock } = useApp(); const st = statusOf(b.id, s); const out = summary(b.id, s);
  const go = () => openBlock(b.id, { panel: mode === 'build' ? 'build' : undefined });
  return <div className={`panel ${open ? 'is-open' : ''}`} role="button" tabIndex={0} data-i={BLOCKS.indexOf(b)} data-id={b.id}
    style={{ '--pc': color, '--g': open ? OPEN_G : 1 } as React.CSSProperties} aria-expanded={open} aria-label={`${b.n} ${b.title}: ${b.one}`}
    onPointerEnter={onEnter} onFocus={onFocusPanel} onClick={onActivate}
    onKeyDown={e => {
      const i = BLOCKS.indexOf(b), all = document.querySelectorAll<HTMLElement>('#acc .panel');
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); all[(i + 1) % all.length].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); all[(i + all.length - 1) % all.length].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    }}>
    <div className="art" dangerouslySetInnerHTML={{ __html: panelArt(b.id) }} />
    <div className="p-rail" aria-hidden="true"><span className="num">{b.n}</span><span className="vt">{b.short}</span><span className="ic"><Icon name={b.id} /></span>
      <span className="dot" style={{ background: st === 'done' ? '#7FD3A2' : st === 'prog' ? '#F2C46D' : 'rgba(255,255,255,.25)' }} /></div>
    <div className="p-body"><div className="p-top"><span className="tag">{b.n} · {layer.name}</span><span className={`status st-${st}`}><i />{STATUS_LABEL[st]}</span></div>
      <div><h3 className="p-big">{b.title}{b.sub && <><br /><span style={{ fontSize: '.5em', letterSpacing: '-.01em', opacity: .8 }}>{b.sub}</span></>}</h3>
        <p className="p-one">{b.one}</p><p className="p-more">{b.hover}</p>
        {mode === 'build' && <div className="p-out"><span className="mono">{out ? 'Your ' + b.deliverable.replace(/^Our /, '').toLowerCase() : 'Your output'}</span><span className="v">{out || 'Not started yet. Open the worksheet to begin.'}</span></div>}
        <div className="p-foot"><span className="p-deliv"><b>Deliverable</b>{b.deliverable}</span>
          <button className="p-go" tabIndex={-1} onClick={e => { e.stopPropagation(); go(); }}>Open <span><Icon name="arrow" sw={2.2} /></span></button></div></div></div>
  </div>;
}

/** One strategic layer: its band header plus its panels. */
export function StrategyLayer({ L, activeI, ...h }: { L: LayerMeta; activeI: number; onEnter: (i: number) => void; onFocusPanel: (i: number) => void; onActivate: (i: number) => void }) {
  const bs = BLOCKS.filter(b => b.layer === L.id); const hasA = bs.some(b => BLOCKS.indexOf(b) === activeI);
  return <div className={`acc-layer ${hasA ? 'has-active' : ''}`} data-layer={L.id} style={{ '--lc': L.color, '--g': bs.length + (hasA ? LAYER_BONUS : 0) } as React.CSSProperties}>
    <div className="acc-lh"><b>{L.n} {L.name}</b><span>{L.q}</span></div>
    <div className="acc-row">{bs.map(b => { const i = BLOCKS.indexOf(b); return <Panel key={b.id} b={b} color={L.color} layer={L} open={i === activeI}
      onEnter={() => h.onEnter(i)} onFocusPanel={() => h.onFocusPanel(i)} onActivate={() => h.onActivate(i)} />; })}</div></div>;
}

export function ConceptualDashboard() {
  const { activeI, setActiveI, openBlock, mode } = useApp();
  const hoverT = useRef<number>(0); const ptr = useRef(false);
  const [instant, setInstant] = useState(true);
  useLayoutEffect(() => { const t = requestAnimationFrame(() => setInstant(false)); return () => cancelAnimationFrame(t); }, []);
  useEffect(() => () => clearTimeout(hoverT.current), []);
  const onEnter = (i: number) => { if (!canHover()) return; clearTimeout(hoverT.current); hoverT.current = window.setTimeout(() => setActiveI(i), 70); };
  const onFocusPanel = (i: number) => { if (!ptr.current) setActiveI(i); };
  const onActivate = (i: number) => {
    if (!canHover() && i !== activeI) { setActiveI(i); return; } // touch: first tap opens, second navigates
    openBlock(BLOCKS[i].id, { panel: mode === 'build' ? 'build' : undefined });
  };
  return <div className="acc rise" id="acc" style={{ '--d': '680ms' } as React.CSSProperties} role="group" aria-label="Eleven building blocks"
    onPointerDown={() => { ptr.current = true; setTimeout(() => (ptr.current = false), 400); }} onPointerLeave={() => clearTimeout(hoverT.current)}
    data-instant={instant || undefined}>
    {LAYERS.map((L, li) => <FragmentLayer key={L.id} last={li === LAYERS.length - 1}>
      <StrategyLayer L={L} activeI={activeI} onEnter={onEnter} onFocusPanel={onFocusPanel} onActivate={onActivate} /></FragmentLayer>)}
  </div>;
}
const FragmentLayer = ({ children, last }: { children: React.ReactNode; last: boolean }) =>
  <>{children}{!last && <div className="acc-arrow" aria-hidden="true"><Icon name="chevRight" sw={2.2} /></div>}</>;
