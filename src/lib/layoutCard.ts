import { byId, INTERCHANGE_ID, type Station } from '../data/stations';
import { layoutFor, type StationLayout } from '../data/layout';
import type { Plan } from './interchange';
import type { Lang } from './i18n';

export interface LayoutCardInfo {
  id: string;
  layout: StationLayout;
  role: 'from' | 'to';
  platform?: { number: string; direction: string }; // platform for the rider's direction, if known
}

const platformFor = (l: StationLayout, dir: 'dc' | 'maan' | null) =>
  dir ? l.platforms.find((p) => p.direction.includes(dir === 'dc' ? 'Civil Court' : 'Maan')) : undefined;

/** Official-info cards for the Pink Line stations at the start / end of a plan (open stations with layout data only). */
export function layoutCards(plan: Plan): LayoutCardInfo[] {
  const a = byId(plan.fromId), b = byId(plan.toId);
  if (!a || !b) return [];
  const out: LayoutCardInfo[] = [];
  let boardDir: 'dc' | 'maan' | null = null; // direction of the train boarded at `from`
  let arriveDir: 'dc' | 'maan' | null = null; // direction of the train that arrives at `to`
  if (plan.kind === 'pink') { boardDir = arriveDir = b.index! > a.index! ? 'dc' : 'maan'; }
  if (plan.kind === 'cross') {
    if (a.network === 'pink' && a.id !== INTERCHANGE_ID) boardDir = 'dc';
    if (b.network === 'pink' && b.id !== INTERCHANGE_ID) arriveDir = 'maan';
  }
  const push = (s: Station | undefined, role: 'from' | 'to', dir: 'dc' | 'maan' | null) => {
    if (!s || s.network !== 'pink' || !s.open) return;
    const layout = layoutFor(s.id);
    if (layout) out.push({ id: s.id, layout, role, platform: platformFor(layout, dir) });
  };
  // Cross-operator trips pass through District Court (Pink Line side): show it too, in trip order.
  const dc = byId(INTERCHANGE_ID);
  if (plan.kind === 'cross' && a.network === 'pink') { push(a, 'from', boardDir); if (a.id !== INTERCHANGE_ID) push(dc, 'to', 'dc'); }
  else if (plan.kind === 'cross' && b.network === 'pink') { if (b.id !== INTERCHANGE_ID) push(dc, 'from', 'maan'); push(b, 'to', arriveDir); }
  else { push(a, 'from', boardDir); push(b, 'to', arriveDir); }
  return out;
}

const names = (l: StationLayout, test: (level: string) => boolean) =>
  l.lifts.filter((x) => x.name.startsWith('Lift') && test(x.level)).map((x) => x.name);
const orJoin = (n: string[], lang: Lang) => n.join({ en: ' or ', hi: ' या ', mr: ' किंवा ' }[lang]);

/** Concrete lift steps for District Court (Pink Line side), from the operator's own lift list. */
export function dcLiftStep(mode: 'exit' | 'enter', lang: Lang): string | null {
  const l = layoutFor(INTERCHANGE_ID);
  if (!l) return null;
  const pl = names(l, (v) => /to Platform/i.test(v));
  const gr = names(l, (v) => /^Unpaid.*Ground/i.test(v));
  if (!pl.length || !gr.length) return null;
  const P = orJoin(pl, lang), G = orJoin(gr, lang);
  const pLevel = l.lifts.find((x) => x.name === pl[0])!.level, gLevel = l.lifts.find((x) => x.name === gr[0])!.level;
  if (mode === 'exit') return {
    en: `District Court (Pink Line), per operator's station page: from the platform take ${P} (${pLevel}), then ${G} (${gLevel}) down to ground.`,
    hi: `जिला न्यायालय (पिंक लाइन), ऑपरेटर के स्टेशन पेज के अनुसार: प्लेटफ़ॉर्म से ${P} (${pLevel}) लें, फिर ${G} (${gLevel}) से ज़मीन तक जाएँ।`,
    mr: `जिल्हा न्यायालय (पिंक लाइन), ऑपरेटरच्या स्थानक पृष्ठानुसार: प्लॅटफॉर्मवरून ${P} (${pLevel}) घ्या, मग ${G} (${gLevel}) ने जमिनीपर्यंत जा.`,
  }[lang];
  return {
    en: `District Court (Pink Line), per operator's station page: from ground take ${G} (${gLevel}), then ${P} (${pLevel}) to the platform.`,
    hi: `जिला न्यायालय (पिंक लाइन), ऑपरेटर के स्टेशन पेज के अनुसार: ज़मीन से ${G} (${gLevel}) लें, फिर प्लेटफ़ॉर्म तक ${P} (${pLevel}) लें।`,
    mr: `जिल्हा न्यायालय (पिंक लाइन), ऑपरेटरच्या स्थानक पृष्ठानुसार: जमिनीवरून ${G} (${gLevel}) घ्या, मग प्लॅटफॉर्मपर्यंत ${P} (${pLevel}) घ्या.`,
  }[lang];
}
