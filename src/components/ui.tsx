import { useId, type ReactNode } from 'react';
import { ICON_PATHS } from '../data/icons';
import { useApp } from '../lib/store';
import { getP, limitOf } from '../lib/model';
import { STATUS_LABEL, type Status } from '../lib/calc';
import type { KRStatus } from '../types';

export function Icon({ name, sw = 1.8, style }: { name: string; sw?: number; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}
    dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] || '' }} />;
}

type Opt = string | [string, string];
interface FieldProps {
  path: string; label?: string; sr?: boolean; ph?: string; type?: string; ta?: boolean; rows?: number; opts?: Opt[];
  cls?: string; help?: string; value?: string | number; min?: string; max?: string;
}
/** A labelled input bound to a path in the blueprint. */
export function Field({ path, label, sr, ph, type = 'text', ta, rows = 2, opts, cls = '', help, value, min, max }: FieldProps) {
  const { s, set } = useApp(); const id = useId();
  const v = value !== undefined ? value : (getP(s, path) ?? '');
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(path, e.target.value);
  let ctl: ReactNode;
  if (ta) ctl = <textarea id={id} data-k={path} rows={rows} placeholder={ph} value={String(v)} onChange={onChange} />;
  else if (opts) ctl = <select id={id} data-k={path} value={String(v)} onChange={onChange}>{opts.map(o => { const [val, l] = Array.isArray(o) ? o : [o, o]; return <option key={val} value={val}>{l}</option>; })}</select>;
  else ctl = <input id={id} type={type} data-k={path} placeholder={ph} value={String(v)} onChange={onChange} min={min} max={max} />;
  return <div className={`field ${cls}`}>{label && <label htmlFor={id} className={sr ? 'sr-only' : undefined}>{label}</label>}{ctl}{help && <span className="help">{help}</span>}</div>;
}

/** 1–5 segmented rating; clicking the active value clears it. */
export function Seg({ path, mat }: { path: string; mat?: boolean }) {
  const { s, set } = useApp(); const v = getP(s, path) as number;
  return <div className={`seg ${mat ? 'mat' : ''}`} role="group">{[1, 2, 3, 4, 5].map(n =>
    <button key={n} data-v={n} aria-pressed={v === n} aria-label={String(n)} onClick={() => set(path, v === n ? 0 : n)}>{n}</button>)}</div>;
}

export function ListTools({ p, i, len, noDup }: { p: string; i: number; len: number; noDup?: boolean }) {
  const { listOp } = useApp();
  return <div className="tools edit-only">
    <button disabled={i === 0} aria-label="Move up" onClick={() => listOp('mv', p, i, -1)}><Icon name="up" /></button>
    <button disabled={i === len - 1} aria-label="Move down" onClick={() => listOp('mv', p, i, 1)}><Icon name="down" /></button>
    {!noDup && <button aria-label="Duplicate" onClick={() => listOp('dup', p, i)}><Icon name="copy" /></button>}
    <button aria-label="Delete" onClick={() => listOp('del', p, i)}><Icon name="trash" /></button>
  </div>;
}
export function AddButton({ p, label }: { p: string; label: string }) {
  const { s, listOp } = useApp(); const arr = getP(s, p) as unknown[]; const full = arr.length >= limitOf(s, p);
  return <button className="btn btn-sm btn-tint edit-only" disabled={full} style={full ? { opacity: .45, cursor: 'not-allowed' } : undefined} onClick={() => listOp('add', p)}><Icon name="plus" /> {label}</button>;
}
export function DelIcon({ p, i, label }: { p: string; i: number; label: string }) {
  const { listOp } = useApp();
  return <button className="icon-toggle edit-only" style={{ border: 0 }} aria-label={label} onClick={() => listOp('del', p, i)}><Icon name="trash" /></button>;
}
export function Toggle({ path, label, icon = 'star', done }: { path: string; label: string; icon?: string; done?: boolean }) {
  const { s, set } = useApp(); const on = !!getP(s, path);
  return <button className={`icon-toggle ${done ? 'done' : ''}`} aria-pressed={on} aria-label={label} title={label} onClick={() => set(path, !on)}><Icon name={icon} /></button>;
}
export const Empty = ({ t, s }: { t: string; s?: string }) => <div className="empty"><b>{t}</b>{s}</div>;
export const StatusPill = ({ st }: { st: Status }) =>
  <span className="pill-status"><i style={{ background: st === 'done' ? 'var(--ok)' : st === 'prog' ? 'var(--warn)' : '#9AA7B2' }} />{STATUS_LABEL[st]}</span>;
export const KRBadge = ({ st }: { st: KRStatus | string }) =>
  <span className={`s-badge s-${(st || 'Not Started').toLowerCase().replace(/\s/g, '')}`}><i />{st || 'Not Started'}</span>;
export const STATUSES: KRStatus[] = ['Not Started', 'On Track', 'At Risk', 'Off Track', 'Completed'];
export const Warn = ({ ok, children }: { ok: boolean; children: ReactNode }) =>
  <div className={`warnline ${ok ? 'ok' : ''}`}><Icon name={ok ? 'check' : 'info'} /> {children}</div>;
export const Stepper = ({ steps, cur, onPick }: { steps: string[]; cur: number; onPick: (n: number) => void }) =>
  <div className="stepper" role="tablist">{steps.map((t, i) => <button key={t} role="tab" aria-selected={cur === i + 1} onClick={() => onPick(i + 1)}><b>{i + 1}</b>{t}</button>)}</div>;
