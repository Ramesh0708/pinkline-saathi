// Sourced last-train and first-train times, bundled so the late-night warning works offline.
// Pink Line: Free Press Journal, 3 Nov 2026.
// Maha Metro: punemetrorail.org/time-table, w.e.f. 15 Aug 2025 (service window only; no last-train-per-station times published).
// PMPML: Times of India, 12 Feb 2025.

import { byId, INTERCHANGE_ID } from '../data/stations';
import type { Plan } from './interchange';
import type { Lang } from './i18n';
import { t } from './i18n';

export const PINK_FIRST = { h: 6, m: 0 }; // 6:00 AM from Maan and from District Court
export const PINK_LAST_TO_DC = { h: 22, m: 30 }; // Maan → District Court 10:30 PM
export const PINK_LAST_TO_MAAN = { h: 23, m: 40 }; // District Court → Maan 11:40 PM
export const MAHA_SERVICE_END = { h: 23, m: 0 }; // Purple/Aqua service until 11:00 PM
export const PINK_SOURCE = {
  name: 'Free Press Journal, 3 Nov 2026',
  url: 'https://www.freepressjournal.in/pune/excited-to-travel-on-pune-metro-line-3-connecting-hinjawadi-shivajinagar-here-are-8-things-to-know-before-you-travel',
};
export const MAHA_SOURCE = {
  name: 'punemetrorail.org/time-table, w.e.f. 15 Aug 2025',
  url: 'https://www.punemetrorail.org/time-table',
};
export const PMPML_SOURCE = {
  name: 'Times of India, 12 Feb 2025',
  url: 'https://timesofindia.indiatimes.com/',
};

export type LastStatus = { kind: 'ok' | 'soon' | 'left'; minutes?: number };

/** Clock parts in IST (Asia/Kolkata, UTC+5:30), not the device's local zone. */
export function istHM(d: Date): { h: number; m: number } {
  const ist = new Date(d.getTime() + (5 * 60 + 30) * 60_000);
  return { h: ist.getUTCHours(), m: ist.getUTCMinutes() };
}

export function lastStatus(d: Date, last: { h: number; m: number }, first = PINK_FIRST): LastStatus {
  const { h, m } = istHM(d);
  const now = h * 60 + m;
  const lastMin = last.h * 60 + last.m;
  const firstMin = first.h * 60 + first.m;
  if (now >= firstMin && now <= lastMin) {
    const minutes = lastMin - now;
    return minutes <= 90 ? { kind: 'soon', minutes } : { kind: 'ok', minutes };
  }
  return { kind: 'left' };
}

export type TrainLimit = {
  id: 'pink-dc' | 'pink-maan' | 'maha';
  last: { h: number; m: number };
  status: LastStatus;
};

export function clockLabel(hm: { h: number; m: number }, lang: Lang, ampm = true): string {
  if (!ampm) return `${String(hm.h).padStart(2, '0')}:${String(hm.m).padStart(2, '0')}`;
  const am = hm.h < 12;
  const h12 = hm.h % 12 || 12;
  const mm = String(hm.m).padStart(2, '0');
  if (lang === 'en') return `${h12}:${mm} ${am ? 'AM' : 'PM'}`;
  if (lang === 'hi') return `${h12}:${mm} ${am ? 'सुबह' : 'रात'}`;
  return `${h12}:${mm} ${am ? 'सकाळी' : 'रात्री'}`;
}

export function limitsFor(plan: Plan, now: Date): TrainLimit[] {
  const a = byId(plan.fromId), b = byId(plan.toId);
  if (!a || !b || plan.kind === 'same') return [];
  const out: TrainLimit[] = [];
  const addPink = (dir: 'dc' | 'maan') => {
    const last = dir === 'dc' ? PINK_LAST_TO_DC : PINK_LAST_TO_MAAN;
    out.push({ id: dir === 'dc' ? 'pink-dc' : 'pink-maan', last, status: lastStatus(now, last) });
  };
  const addMaha = () => out.push({ id: 'maha', last: MAHA_SERVICE_END, status: lastStatus(now, MAHA_SERVICE_END) });
  if (plan.kind === 'pink') addPink(b.index! > a.index! ? 'dc' : 'maan');
  else if (plan.kind === 'cross') {
    if (a.network === 'pink') {
      if (a.id !== INTERCHANGE_ID) addPink('dc');
      addMaha();
    } else {
      addMaha();
      if (b.network === 'pink' && b.id !== INTERCHANGE_ID) addPink('maan');
    }
  } else if (plan.kind === 'maha') addMaha();
  return out;
}

export function isUrgent(limits: TrainLimit[]): boolean {
  return limits.some((l) => l.status.kind === 'soon' || l.status.kind === 'left');
}

function statusText(s: LastStatus, lang: Lang): string {
  if (s.kind === 'soon') {
    const n = s.minutes ?? 0;
    return {
      en: `About ${n} minutes left.`,
      hi: `लगभग ${n} मिनट बचे हैं।`,
      mr: `सुमारे ${n} मिनिटे शिल्लक.`,
    }[lang];
  }
  if (s.kind === 'left') return {
    en: 'Last train has left.',
    hi: 'आख़िरी ट्रेन जा चुकी है।',
    mr: 'शेवटची ट्रेन निघून गेली आहे.',
  }[lang];
  return '';
}

function lineText(lim: TrainLimit, lang: Lang): string {
  const time = clockLabel(lim.last, lang);
  const check = t(lang, 'lastCheck');
  const head = {
    'pink-dc': {
      en: `Pink Line last train towards District Court: ${time}`,
      hi: `पिंक लाइन की आख़िरी ट्रेन जिला न्यायालय की ओर: ${time}`,
      mr: `पिंक लाइनची शेवटची ट्रेन जिल्हा न्यायालयाकडे: ${time}`,
    },
    'pink-maan': {
      en: `Pink Line last train towards Maan: ${time}`,
      hi: `पिंक लाइन की आख़िरी ट्रेन माण की ओर: ${time}`,
      mr: `पिंक लाइनची शेवटची ट्रेन माणकडे: ${time}`,
    },
    maha: {
      en: `Maha Metro (Purple/Aqua) service until ${time}`,
      hi: `महा मेट्रो (पर्पल/एक्वा) सेवा ${time} तक`,
      mr: `महा मेट्रो (पर्पल/ॲक्वा) सेवा ${time} पर्यंत`,
    },
  }[lim.id][lang];
  const st = statusText(lim.status, lang);
  return st ? `${head} — ${st} (${check})` : `${head} (${check})`;
}

export function lastTrainLines(plan: Plan, lang: Lang, now: Date): string[] {
  return limitsFor(plan, now).map((l) => lineText(l, lang));
}

export function firstTrainLine(lang: Lang): string {
  const t6 = clockLabel(PINK_FIRST, lang);
  return {
    en: `Pink Line first trains: ${t6} from Maan and from District Court.`,
    hi: `पिंक लाइन की पहली ट्रेन: माण और जिला न्यायालय से ${t6}।`,
    mr: `पिंक लाइनच्या पहिल्या ट्रेना: माण आणि जिल्हा न्यायालयातून ${t6}.`,
  }[lang];
}

export function destMapsOrigin(plan: Plan): string | null {
  const b = byId(plan.toId);
  if (!b || plan.kind === 'same') return null;
  const name = b.network === 'pink' ? (b.en.replace(' / Civil Court', '').replace(' (Pink Line)', '')) : b.en;
  return `${name} Metro Station, Pune`;
}

export function rideHomeLinks(plan: Plan): { transit: string; driving: string; uber: string } | null {
  const origin = destMapsOrigin(plan);
  if (!origin) return null;
  const q = encodeURIComponent(origin);
  return {
    transit: `https://www.google.com/maps/dir/?api=1&origin=${q}&travelmode=transit`,
    driving: `https://www.google.com/maps/dir/?api=1&origin=${q}&travelmode=driving`,
    uber: 'https://m.uber.com/ul/?action=setPickup&pickup=my_location',
  };
}
