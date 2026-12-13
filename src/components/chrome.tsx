import { useEffect, useRef, useState } from 'react';
import { BLOCKS, LAYERS } from '../data/framework';
import { useApp } from '../lib/store';
import { exampleBlueprint, blank } from '../lib/model';
import { download, exportPayload, inViewer, parseImport, slug, today } from '../lib/io';
import { normalize } from '../lib/model';
import { EXAMPLE_ORG } from '../data/example';
import { Icon } from './ui';

/* ---------- shared actions (menu, export section, hero) ---------- */
export function useActions() {
  const app = useApp(); const { s, saved, toast, confirm, replaceAll, setMode, openBlock, presentStart, expandAll, collapseAll, setPrintTarget } = app;
  const exportJSON = async () => { if (await download(`${slug(s.meta.org)}-blueprint-${today()}.json`, exportPayload(s, saved.at))) toast('Blueprint exported as JSON'); else toast('Download was cancelled or blocked'); };
  const importFile = async (f?: File) => {
    if (!f) return;
    try { const bp = parseImport(await f.text()); if (!(await confirm('Import this blueprint?', `“${f.name}” will replace the blueprint stored on this browser.`, 'Import'))) return; replaceAll(normalize(bp)); setMode('build'); toast('Blueprint imported'); }
    catch { toast('That file is not a Business Building OS blueprint (.json)'); }
  };
  const loadExample = async () => {
    if (!(await confirm('Load the example blueprint?', `This replaces your current blueprint with the fictional ${EXAMPLE_ORG} example so you can see a finished OS. Export a backup first if you want to keep your work.`, 'Load example'))) return;
    const ex = exampleBlueprint(); ex.meta.fromExample = true; replaceAll(ex); setMode('build'); toast('Example loaded. Explore it, then clear it when ready.');
  };
  const clearExample = async () => {
    if (!s.meta.fromExample) { toast('No example data is loaded'); return; }
    if (await confirm('Clear the example data?', 'This removes the example and gives you a blank blueprint.', 'Clear example')) { replaceAll(blank()); setMode('build'); toast('Example cleared'); }
  };
  const reset = async () => {
    if (await confirm('Start a new blueprint?', 'Everything stored for this blueprint on this browser will be cleared. This cannot be undone unless you have exported a backup.', 'Start new', true)) { replaceAll(blank()); setMode('explore'); window.scrollTo({ top: 0 }); toast('New blueprint started'); }
  };
  const print = (t: Parameters<typeof setPrintTarget>[0]) => inViewer() ? toast('Printing is blocked inside the Claude viewer. Open the deployed site to print.') : setPrintTarget(t);
  const firstIncomplete = () => BLOCKS[Math.max(0, BLOCKS.findIndex(b => !s.done[b.id]))];
  return { exportJSON, importFile, loadExample, clearExample, reset, print, presentStart, expandAll, collapseAll,
    heroBuild: () => { setMode('build'); openBlock(firstIncomplete().id, { panel: 'build' }); },
    openImport: () => document.getElementById('importFile')?.click() };
}

/* ---------- ProgressTracker ---------- */
export function ProgressTracker() {
  const { s } = useApp(); const n = BLOCKS.filter(b => s.done[b.id]).length, L = 2 * Math.PI * 12;
  return <div className="prog" role="img" aria-label={`${n} of ${BLOCKS.length} building blocks complete`}>
    <svg className="prog-ring" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" stroke="rgba(23,43,61,.12)" />
      <circle cx="15" cy="15" r="12" stroke="#2F7A4E" strokeLinecap="round" transform="rotate(-90 15 15)" style={{ strokeDasharray: L, strokeDashoffset: L * (1 - n / BLOCKS.length), transition: 'stroke-dashoffset 600ms cubic-bezier(.23,1,.32,1)' }} /></svg>
    <span><span>{n}/{BLOCKS.length}</span> <span className="lab">complete</span></span></div>;
}

/* ---------- Nav ---------- */
const NAV = [['#dashboard', 'Dashboard', ''], ...LAYERS.map(L => ['#' + L.anchor, L.name, L.color]), ['#blueprint', 'My Blueprint', '']] as [string, string, string][];
export function Nav() {
  const { mode, setMode, saved, toast } = useApp(); const A = useActions();
  const [menu, setMenu] = useState(false); const [scrolled, setScrolled] = useState(false); const [active, setActive] = useState('#dashboard');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0; setScrolled(scrollY > 8);
      const y = innerHeight * .42; let cur: string | null = null;
      const els = [document.getElementById('dashboard'), ...document.querySelectorAll<HTMLElement>('.block'), document.getElementById('blueprint')];
      for (const el of els) { if (!el) continue; const r = el.getBoundingClientRect(); if (r.top <= y && r.bottom > y) {
        cur = el.id === 'dashboard' ? '#dashboard' : el.id === 'blueprint' ? '#blueprint' : '#' + (LAYERS.find(L => L.id === BLOCKS.find(b => b.id === el.dataset.block)?.layer)?.anchor ?? ''); break; } }
      setActive(cur ?? '');
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', on, { passive: true }); update();
    const close = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('#menu,#menuBtn')) setMenu(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    addEventListener('click', close); addEventListener('keydown', esc);
    return () => { removeEventListener('scroll', on); removeEventListener('click', close); removeEventListener('keydown', esc); };
  }, []);
  const act = (fn: () => void) => () => { setMenu(false); fn(); };
  return <header className={`nav ${scrolled ? 'scrolled' : ''}`} id="top"><div className="wrap">
    <a className="brand" href="#dashboard" aria-label="Business Building OS, back to dashboard"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span className="brand-word">Business Building <span>OS</span></span></a>
    <nav className="nav-links" aria-label="Primary">{NAV.map(([h, l, c]) => <a key={h} href={h} className={active === h ? 'active' : ''} aria-current={active === h ? 'true' : undefined} style={c ? { '--lc': c } as React.CSSProperties : undefined}>{l}</a>)}</nav>
    <div className="nav-right">
      <span className={`save-state ${saved.visible ? 'show' : ''} ${saved.ok ? '' : 'err'}`} role="status" aria-live="polite"><i /><span>{saved.ok ? 'Saved on this browser' : 'Not saved: browser storage unavailable'}</span></span>
      <ProgressTracker />
      <div className="mode" data-mode={mode} role="group" aria-label="Mode"><span className="thumb" aria-hidden="true" />
        <button aria-pressed={mode === 'explore'} onClick={() => setMode('explore')}>Explore</button>
        <button aria-pressed={mode === 'build'} onClick={() => { setMode('build'); toast('Build Mode: worksheets are now open in every block'); }}>Build</button></div>
      <button className="icon-btn" id="menuBtn" aria-haspopup="true" aria-expanded={menu} aria-controls="menu" aria-label="Open tools menu" onClick={() => setMenu(m => !m)}><Icon name="menu" /></button>
    </div></div>
    <div className={`menu ${menu ? 'open' : ''}`} id="menu" role="menu">
      <span className="mono mobile-only">Navigate</span>
      {NAV.map(([h, l]) => <a key={h} className="mi mobile-only" href={h} role="menuitem" onClick={() => setMenu(false)}><Icon name={h === '#dashboard' ? 'grid' : h === '#blueprint' ? 'file' : h === '#identity' ? 'values' : h === '#direction' ? 'bhag' : h === '#advantage' ? 'caps' : 'okrs'} />{l}</a>)}
      <hr className="mobile-only" />
      <span className="mono">Facilitate</span>
      <button role="menuitem" onClick={act(A.presentStart)}><Icon name="play" />Presentation Mode</button>
      <button role="menuitem" onClick={act(A.expandAll)}><Icon name="expand" />Expand all blocks</button>
      <button role="menuitem" onClick={act(A.collapseAll)}><Icon name="collapse" />Collapse all blocks</button><hr />
      <span className="mono">Example data</span>
      <button role="menuitem" onClick={act(A.loadExample)}><Icon name="eye" />Load example blueprint</button>
      <button role="menuitem" onClick={act(A.clearExample)}><Icon name="x" />Clear example data</button><hr />
      <span className="mono">Your blueprint</span>
      <button role="menuitem" onClick={act(A.exportJSON)}><Icon name="download" />Export JSON backup</button>
      <button role="menuitem" onClick={act(A.openImport)}><Icon name="upload" />Import JSON blueprint</button>
      <button role="menuitem" onClick={act(() => A.print({ kind: 'blueprint' }))}><Icon name="print" />Print blueprint (A3)</button>
      <button role="menuitem" onClick={act(A.reset)}><Icon name="refresh" />Start a new blueprint</button>
    </div>
    <input type="file" id="importFile" accept="application/json,.json" hidden onChange={e => { A.importFile(e.target.files?.[0]); e.target.value = ''; }} />
  </header>;
}

/* ---------- Toast + ConfirmDialog + PresentBar ---------- */
export function Toast() { const { toastMsg, toastOn } = useApp(); return <div className={`toast ${toastOn ? 'show' : ''}`} role="status" aria-live="polite">{toastMsg}</div>; }
export function ConfirmDialog() {
  const { dialog, closeDialog } = useApp(); const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (!d) return; if (dialog && !d.open) d.showModal(); if (!dialog && d.open) d.close(); }, [dialog]);
  return <dialog ref={ref} aria-labelledby="dlgT" onCancel={e => { e.preventDefault(); closeDialog(false); }}><div className="dlg-body"><h3 id="dlgT">{dialog?.title}</h3><p>{dialog?.body}</p>
    <div className="btn-row"><button className="btn btn-ghost" onClick={() => closeDialog(false)}>Cancel</button><button className={`btn ${dialog?.danger ? 'btn-danger' : 'btn-primary'}`} id="dlgOk" onClick={() => closeDialog(true)}>{dialog?.ok}</button></div></div></dialog>;
}
export function PresentBar() {
  const { present, pIndex, presentGo, presentExit, panels, setPanel } = useApp();
  useEffect(() => {
    if (!present) return;
    const k = (e: KeyboardEvent) => { if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); presentGo(pIndex + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); presentGo(pIndex - 1); } if (e.key === 'Escape') presentExit(); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [present, pIndex, presentGo, presentExit]);
  const b = BLOCKS[pIndex - 1];
  return <div className="present-bar" role="toolbar" aria-label="Presentation controls">
    <button disabled={pIndex === 0} aria-label="Previous" onClick={() => presentGo(pIndex - 1)}><Icon name="chevLeft" /></button>
    <span className="where">{b ? `${b.n} · ${b.title}` : 'Dashboard'}</span>
    <button disabled={pIndex === BLOCKS.length} aria-label="Next" onClick={() => presentGo(pIndex + 1)}><Icon name="chevRight" /></button>
    {b && <button onClick={() => { const open = !panels[b.id]?.example; setPanel(b.id, 'example', open); }}><Icon name="eye" />Example</button>}
    <button onClick={() => presentGo(0)}><Icon name="grid" />Dashboard</button>
    <button onClick={presentExit}><Icon name="x" />Exit</button></div>;
}
