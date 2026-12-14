import type { Blueprint } from '../types';

export const STORE_KEY = 'bbos:v1';

/* Local storage only: nothing syncs across devices. Swap these two functions for an API
   client to add accounts / cloud storage later. */
export function loadRaw(): unknown | null {
  try { const raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
export function saveRaw(s: Blueprint): boolean {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); return true; } catch { return false; }
}

type DownloadsNS = { save: (o: { filename: string; data: string }) => Promise<unknown> };
type ClaudeHost = { use: (name: string) => Promise<unknown> };
const host = (): ClaudeHost | null => {
  const c = (window as unknown as { claude?: ClaudeHost }).claude;
  return c && typeof c.use === 'function' ? c : null;
};
/** True when running inside the Claude artifact viewer (sandboxed: no print dialog). */
export const inViewer = () => !!host();

export async function download(name: string, text: string, type = 'application/json'): Promise<boolean> {
  const h = host();
  if (h) {
    try { const dl = (await h.use('downloads')) as DownloadsNS | null; if (dl) { await dl.save({ filename: name, data: text }); return true; } }
    catch { return false; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  return true;
}
export const slug = (s: string) => (s || 'business').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'business';
export const today = () => new Date().toLocaleDateString('en-CA');

export function exportPayload(s: Blueprint, updated: string | null) {
  return JSON.stringify({ app: 'business-building-os', version: 1, exported: new Date().toISOString(), blueprint: { ...s, meta: { ...s.meta, updated } } }, null, 2);
}
/** Accepts an export file or a raw blueprint. Throws if it is not one. */
export function parseImport(txt: string): Record<string, unknown> {
  const j = JSON.parse(txt); const bp = j.blueprint || j;
  if (!bp || typeof bp !== 'object' || !('values' in bp) || !('okrs' in bp)) throw new Error('Not a blueprint');
  return bp;
}

export const agendaMarkdown = (org: string) => `# ${org || 'Our organisation'}: Business Building OS review rhythm

## Annually · Strategic Alignment (half day)
- Revisit core values: still true? Any behaviours to add or retire?
- Re-read belief manifesto and purpose statement
- BHAG check: are milestones on track? Update the ambition map
- Core customer check: still the right avatar? Any motivation cards to re-sort?
- Set up to three annual goals and rebuild Harada maps

## Quarterly · Strategic Priorities (2–3 hours)
- Re-run the capability gap audit; update the heatmap
- Score last quarter's Critical Number and priorities; capture lessons
- Reset the quarterly Critical Number and its red / amber / green / super-green thresholds
- Set three to five priorities: owner, due date, what done looks like (key results optional)
- Link initiatives from the Harada priority action bank

## Monthly · Business Performance (60–90 min)
- Capability development cards: progress and blockers
- Full KPI scoreboard: business health, sales, operations, people and brand promise KPIs
- Annual Critical Number: still on track for the year?

## Weekly · Execution and Accountability (30 min)
- Quarterly Critical Number: this week's value and colour
- Weekly KPIs: anything red?
- Priority updates: status (On Track / At Risk / Off Track) and key result values
- Commitments from last week: done / not done
- Blockers and help needed
- Next actions and owners

## Daily · Actions and Habits (personal)
- Execute today's priority actions
- Keep Harada routines and habits

---
## Review checklist
- [ ] Blueprint exported as a JSON backup
- [ ] Critical Number has thresholds, an owner and this week's value
- [ ] Every priority has an owner, a due date and a status
- [ ] Every KPI has a target, a current value and an owner
- [ ] Status reflects time elapsed, not just effort
- [ ] Each objective links to an annual goal
- [ ] Top three capabilities have an accountable owner
- [ ] Brand promise KPIs measured this month
- [ ] Decisions and owners captured before the meeting ends
`;
