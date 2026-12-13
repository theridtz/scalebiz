import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { BlockId, Blueprint, Mode } from '../types';
import { BLOCK, BLOCKS } from '../data/framework';
import { blank, clone, FACTORY, getP, limitOf, normalize, pkey, setP, uid } from './model';
import { loadRaw, saveRaw } from './io';

export type PanelKey = 'understand' | 'unpack' | 'example' | 'build' | 'deliv' | 'notes';
export type PrintTarget = null | { kind: 'blueprint' } | { kind: 'block'; id: BlockId } | { kind: 'worksheets' };
type DialogState = null | { title: string; body: string; ok: string; danger?: boolean; resolve: (v: boolean) => void };
type SaveState = { at: string | null; ok: boolean; visible: boolean };

interface AppCtx {
  s: Blueprint;
  /** Immutable update: fn receives a draft clone. */
  mutate: (fn: (d: Blueprint) => void) => void;
  set: (path: string, v: unknown) => void;
  listOp: (act: 'add' | 'del' | 'dup' | 'mv', path: string, i?: number, delta?: number) => void;
  replaceAll: (b: Blueprint) => void;
  mode: Mode; setMode: (m: Mode) => void;
  saved: SaveState;
  openBlocks: Partial<Record<BlockId, boolean>>; setBlockOpen: (id: BlockId, open: boolean) => void;
  panels: Partial<Record<BlockId, Partial<Record<PanelKey, boolean>>>>; setPanel: (id: BlockId, k: PanelKey, open: boolean) => void;
  openBlock: (id: BlockId, o?: { panel?: PanelKey; scroll?: boolean; highlight?: boolean }) => void;
  expandAll: () => void; collapseAll: () => void;
  flashId: BlockId | null;
  activeI: number; setActiveI: (i: number) => void;
  present: boolean; pIndex: number; presentStart: () => void; presentExit: () => void; presentGo: (i: number) => void;
  qRevealed: Partial<Record<BlockId, number>>; revealNextQ: (id: BlockId, total: number) => void;
  toast: (msg: string) => void; toastMsg: string; toastOn: boolean;
  confirm: (title: string, body: string, ok: string, danger?: boolean) => Promise<boolean>; dialog: DialogState; closeDialog: (v: boolean) => void;
  printTarget: PrintTarget; setPrintTarget: (t: PrintTarget) => void;
}
const Ctx = createContext<AppCtx | null>(null);
export const useApp = (): AppCtx => { const c = useContext(Ctx); if (!c) throw new Error('useApp outside provider'); return c; };

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const firstIncomplete = (s: Blueprint) => Math.max(0, BLOCKS.findIndex(b => !s.done[b.id]));

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => { const raw = loadRaw(); return raw ? normalize(raw as Record<string, unknown>) : blank(); }, []);
  const [s, setS] = useState<Blueprint>(initial);
  const [mode, setModeState] = useState<Mode>(initial.ui.mode || 'explore');
  const [saved, setSaved] = useState<SaveState>({ at: initial.meta.updated, ok: true, visible: false });
  const [openBlocks, setOpenBlocks] = useState<Partial<Record<BlockId, boolean>>>({});
  const [panels, setPanels] = useState<AppCtx['panels']>({});
  const [flashId, setFlashId] = useState<BlockId | null>(null);
  const [activeI, setActiveI] = useState(() => firstIncomplete(initial));
  const [present, setPresent] = useState(false);
  const [pIndex, setPIndex] = useState(0);
  const [qRevealed, setQRevealed] = useState<AppCtx['qRevealed']>({});
  const [toastMsg, setToastMsg] = useState(''); const [toastOn, setToastOn] = useState(false);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [printTarget, setPrintTarget] = useState<PrintTarget>(null);
  const first = useRef(true);

  /* autosave: confirmation only after a successful write */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => {
      const at = new Date().toISOString();
      const ok = saveRaw({ ...s, meta: { ...s.meta, updated: at }, ui: { ...s.ui, mode } });
      setSaved({ at: ok ? at : saved.at, ok, visible: true });
      setTimeout(() => setSaved(v => ({ ...v, visible: false })), 2200);
    }, 350);
    return () => clearTimeout(t);
  }, [s, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { document.body.dataset.mode = mode; }, [mode]);
  useEffect(() => { document.body.classList.toggle('present', present); }, [present]);

  const toastT = useRef<number>(0);
  const toast = useCallback((msg: string) => { setToastMsg(msg); setToastOn(true); clearTimeout(toastT.current); toastT.current = window.setTimeout(() => setToastOn(false), 3200); }, []);
  const mutate = useCallback((fn: (d: Blueprint) => void) => setS(prev => { const n = clone(prev); fn(n); return n; }), []);
  const set = useCallback((path: string, v: unknown) => mutate(d => {
    setP(d, path, v);
    if (path === 'purpose.statement') d.purpose.custom = true;
  }), [mutate]);

  const listOp = useCallback<AppCtx['listOp']>((act, p, i = 0, delta = 0) => {
    const cur = getP(s, p); if (!Array.isArray(cur)) return;
    if ((act === 'add' || act === 'dup') && cur.length >= limitOf(s, p)) { toast(`Limit reached for this list (${limitOf(s, p)})`); return; }
    if (act === 'del' && (p === 'goals.list' || p === 'okrs.objectives') && cur.length === 1) { toast(p === 'goals.list' ? 'Keep at least one goal' : 'Keep at least one objective'); return; }
    mutate(d => {
      const arr = getP(d, p) as unknown[];
      if (act === 'add') { const f = FACTORY[pkey(p)]; arr.push(f ? f() : ''); if (p === 'goals.list') d.goals.active = arr.length - 1; }
      if (act === 'del') {
        const [rem] = arr.splice(i, 1) as { id?: string }[];
        if (p === 'caps.domains' && rem?.id) { d.caps.top = d.caps.top.filter(t => t !== rem.id); delete d.caps.dev[rem.id]; }
        if (p === 'goals.list') d.goals.active = Math.max(0, Math.min(d.goals.active, arr.length - 1));
        if (p === 'values.groups' && rem?.id) Object.keys(d.values.assign).forEach(k => { if (d.values.assign[k] === rem.id) d.values.assign[k] = ''; });
      }
      if (act === 'dup') {
        const c = clone(arr[i]);
        const reid = (o: unknown) => { if (o && typeof o === 'object') { const r = o as Record<string, unknown>; if ('id' in r) r.id = uid(); Object.values(r).forEach(reid); } };
        reid(c); arr.splice(i + 1, 0, c);
      }
      if (act === 'mv') { const j = i + delta; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; }
    });
  }, [s, mutate, toast]);

  const setMode = useCallback((m: Mode) => setModeState(m), []);
  const setBlockOpen = useCallback((id: BlockId, open: boolean) => setOpenBlocks(o => ({ ...o, [id]: open })), []);
  const setPanel = useCallback((id: BlockId, k: PanelKey, open: boolean) => setPanels(p => ({ ...p, [id]: { understand: true, ...(p[id] || {}), [k]: open } })), []);

  const scrollTo = (id: string) => requestAnimationFrame(() => requestAnimationFrame(() =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })));

  const presentGo = useCallback((i: number) => {
    const n = Math.max(0, Math.min(BLOCKS.length, i)); setPIndex(n);
    if (n > 0) {
      const id = BLOCKS[n - 1].id;
      setOpenBlocks(o => ({ ...o, [id]: true }));
      setPanels(p => ({ ...p, [id]: { ...(p[id] || {}), understand: true, unpack: true, example: false } }));
      setActiveI(n - 1);
    }
    window.scrollTo({ top: 0 });
  }, []);

  const openBlock = useCallback<AppCtx['openBlock']>((id, o = {}) => {
    if (present) { presentGo(BLOCKS.findIndex(b => b.id === id) + 1); return; }
    setOpenBlocks(ob => ({ ...ob, [id]: true }));
    if (o.panel) setPanels(p => {
      const cur = { understand: true, ...(p[id] || {}) } as Partial<Record<PanelKey, boolean>>;
      cur[o.panel!] = true;
      if (o.panel === 'build') { cur.deliv = true; cur.understand = false; }
      return { ...p, [id]: cur };
    });
    if (o.scroll !== false) scrollTo(BLOCK[id].anchor);
    if (o.highlight !== false) { setFlashId(id); setTimeout(() => setFlashId(f => (f === id ? null : f)), 1400); }
    history.replaceState(null, '', '#' + BLOCK[id].anchor);
    setActiveI(BLOCKS.findIndex(b => b.id === id));
  }, [present, presentGo]);

  const expandAll = useCallback(() => {
    setOpenBlocks(Object.fromEntries(BLOCKS.map(b => [b.id, true])));
    setPanels(Object.fromEntries(BLOCKS.map(b => [b.id, { understand: true, unpack: true, example: true, build: true, deliv: true }])));
  }, []);
  const collapseAll = useCallback(() => setOpenBlocks({}), []);

  const presentStart = useCallback(() => { setPresent(true); presentGo(0); toast('Presentation Mode · use ← → keys, Esc to exit'); }, [presentGo, toast]);
  const presentExit = useCallback(() => { setPresent(false); window.scrollTo({ top: 0 }); }, []);
  const revealNextQ = useCallback((id: BlockId, total: number) => setQRevealed(q => ({ ...q, [id]: Math.min(total, (q[id] ?? 1) + 1) })), []);

  const confirm = useCallback((title: string, body: string, ok: string, danger?: boolean) => new Promise<boolean>(resolve => setDialog({ title, body, ok, danger, resolve })), []);
  const closeDialog = useCallback((v: boolean) => { setDialog(d => { d?.resolve(v); return null; }); }, []);

  const replaceAll = useCallback((b: Blueprint) => { setS(b); setActiveI(firstIncomplete(b)); }, []);

  /* deep link on load */
  useEffect(() => {
    const raw = location.hash.slice(1), h = raw === 'okrs' ? 'quarterly-priorities' : raw; const b = BLOCKS.find(x => x.anchor === h);
    if (b) setTimeout(() => openBlock(b.id), 300);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const value: AppCtx = {
    s, mutate, set, listOp, replaceAll, mode, setMode, saved, openBlocks, setBlockOpen, panels, setPanel, openBlock, expandAll, collapseAll, flashId,
    activeI, setActiveI, present, pIndex, presentStart, presentExit, presentGo, qRevealed, revealNextQ, toast, toastMsg, toastOn,
    confirm, dialog, closeDialog, printTarget, setPrintTarget
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
