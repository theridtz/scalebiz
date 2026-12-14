/* Blueprint data model. Plain JSON so it can later sit behind auth, cloud storage,
   multiple organisations or collaborative editing without reshaping. The same shape is
   exported/imported by both the single-file build and this React build. */

export type BlockId = 'values' | 'beliefs' | 'purpose' | 'bhag' | 'customer' | 'caps' | 'brand' | 'goals' | 'critical' | 'okrs' | 'kpis';
export type LayerId = 'identity' | 'direction' | 'advantage' | 'execution';
export type Mode = 'explore' | 'build';
export type Priority = 'High' | 'Medium' | 'Low';
export type KRStatus = 'Not Started' | 'On Track' | 'At Risk' | 'Off Track' | 'Completed';
export type Direction = 'up' | 'down';

export interface ValueCardData { id: string; name: string; def: string; do: string[]; dont: string[]; filter: string; ritual: string }
export interface Moment { id: string; moment: string; behaviours: string[] }
export interface ValueGroup { id: string; name: string }
export interface Belief { id: string; cat: string; believe: string; therefore: string; star: boolean }
export interface Milestone { label: string; year: string; value: string; note: string }
export interface CapDomain { id: string; name: string; cur: number; des: number; imp: number; ev: string; ovr: '' | Priority }
export interface CapDev { challenge: string; desired: string; actions: string; resources: string; measure: string; owner: string; date: string }
export interface Promise_ { id: string; title: string; need: string; statement: string; deliver: string; capability: string; proof: string; kpi: string; unit: string; current: string; target: string }
export interface Action { id: string; t: string; o: string; d: string; p: Priority; done: boolean; sl: boolean }
export interface Driver { id: string; name: string; actions: Action[]; habits: string; resources: string; support: string; owner: string; deadline: string; priority: Priority }
export interface Goal { id: string; title: string; desc: string; alignment: string; link: string; baseline: string; target: string; unit: string; deadline: string; significance: string; owner: string; sel: number; drivers: Driver[] }
export interface KeyResult { id: string; s: string; b: string; c: string; t: string; u: string; dir: Direction; o: string; d: string; st: KRStatus }
/** A quarterly priority. Key results are optional and measure it (the OKR method). */
export interface Objective { id: string; statement: string; doneDef: string; goal: string; quarter: string; owner: string; start: string; end: string; confidence: number; st: KRStatus; supportsCN: boolean; krs: KeyResult[] }
export interface Initiative { id: string; ref: string; kr: string; st: KRStatus }
export interface HealthMetric { id: string; name: string; b: string; c: string; t: string; f: string; o: string }
export type RAG = 'red' | 'amber' | 'green' | 'super';
/** The one number that defines success for the period, with red/amber/green/super-green thresholds. */
export interface CriticalNumber { name: string; unit: string; dir: Direction; baseline: string; current: string; amber: string; green: string; stretch: string; owner: string; why: string; link: string; period: string }
export type KPISource = 'Business Health' | 'Capabilities' | 'Operations' | 'Sales & Marketing' | 'People' | 'Other';
export interface KPI { id: string; name: string; source: KPISource | string; owner: string; f: string; dir: Direction; target: string; current: string; unit: string; ovr: '' | 'red' | 'amber' | 'green' }

export type ReissLevel = 'high' | 'low';
export interface CoreCustomer { name: string; role: string; segment: string; context: string; goals: string; pains: string; motivations: Record<string, ReissLevel>; whyMotivated: string; triggers: string; channels: string; quote: string; notUs: string }

export interface Blueprint {
  v: 1;
  meta: { org: string; period: string; updated: string | null; fromExample: boolean };
  done: Partial<Record<BlockId, boolean>>;
  values: { stage: number; moments: Moment[]; groups: ValueGroup[]; assign: Record<string, string>; cards: ValueCardData[] };
  beliefs: { cards: Belief[] };
  purpose: { who: string; problem: string; contribution: string; impact: string; significance: string; s_contribution: string; s_people: string; s_transformation: string; statement: string; custom: boolean; checks: Record<string, boolean>; examples: string[] };
  bhag: { prompts: Record<'accomplished' | 'known' | 'serving' | 'impact' | 'evidence', string>; statement: string; metric: string; target: string; year: string; milestones: Milestone[] };
  customer: CoreCustomer;
  caps: { domains: CapDomain[]; top: string[]; dev: Record<string, CapDev> };
  brand: { stage: number; customer: string; needs: string; frustrations: string; outcomes: string; differentiation: string; promises: Promise_[] };
  goals: { active: number; expanded: boolean; list: Goal[] };
  critical: { annual: CriticalNumber; quarter: CriticalNumber };
  okrs: { objectives: Objective[]; initiatives: Initiative[] };
  kpis: { list: KPI[] };
  ui: { bpView: 'compact' | 'expanded'; healthOpen: boolean; mode?: Mode };
}

export interface LayerMeta { id: LayerId; n: string; name: string; q: string; color: string; anchor: string; desc: string }
export interface BlockMeta { id: BlockId; anchor: string; n: string; layer: LayerId; title: string; short: string; sub?: string; one: string; pos: string; q: string; deliverable: string; hover: string }
export interface FacilitatorNotesData { intent: string; duration: string; how: string[]; questions: string[]; pitfalls: string[]; expected: string }
/** [label, question, text, optional bullet list] */
export type UnpackItem = [string, string, string?, string[]?];
export interface BlockContent {
  understand: string; compare: [string, string][]; extra?: string; connects: string; links: BlockId[];
  unpack: UnpackItem[]; notes: FacilitatorNotesData; domains?: string[]; drivers?: string[]; canvas?: boolean;
}
