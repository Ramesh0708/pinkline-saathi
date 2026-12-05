// Station data for PinkLine Saathi.
// Pink Line (Line 3) list and open/closed flags: punerimetro.in station list, open status per ET Infra reporting (26 Nov 2026).
// Maha Metro stations: only names that appear in sourced news reports. No line maps, timings, fares or layouts.

export type Network = 'pink' | 'maha';
export interface Station {
  id: string;
  network: Network;
  index?: number; // Pink Line order, 1 = Maan, 23 = District Court
  en: string;
  mr: string;
  hi: string;
  open: boolean;
  underground?: boolean;
  exitNote?: boolean; // signs may say only "Exit"
  aliases?: string[];
}

const p = (index: number, en: string, mr: string, open = true, extra: Partial<Station> = {}): Station => ({
  id: `PMR${index}`, network: 'pink', index, en, mr, hi: mr, open, ...extra,
});

export const PINK: Station[] = [
  p(1, 'Maan', 'माण'),
  p(2, 'Maan - MIDC Circle, Phase II', 'माण - एमआयडीसी सर्कल फेज-II'),
  p(3, 'Maan Bus Depot', 'माण बस डेपो'),
  p(4, 'Hinjawadi Phase II - Circle II', 'हिंजवडी फेज-II सर्कल-II', true, { aliases: ['hinjewadi'] }),
  p(5, 'Hinjawadi Phase II - Circle I', 'हिंजवडी फेज-II सर्कल-I', true, { aliases: ['hinjewadi'] }),
  p(6, 'Padmabhushan Chowk', 'पद्मभूषण चौक'),
  p(7, 'Shree Shiv Chhatrapati Shivaji Maharaj Chowk, Hinjawadi', 'श्री शिवछत्रपती शिवाजी महाराज चौक हिंजवडी'),
  p(8, 'Hinjawadi Phase I', 'हिंजवडी फेज-I', true, { aliases: ['hinjewadi'] }),
  p(9, 'Wakad Chowk', 'वाकड चौक'),
  p(10, 'Shree Shiv Chhatrapati Sports Complex, Mahalunge', 'श्री शिवछत्रपती क्रीडा संकुल महाळुंगे', true, { aliases: ['balewadi stadium', 'sports complex', 'mahalunge'] }),
  p(11, 'Mitcon Balewadi', 'मिटकॉन बालेवाडी'),
  p(12, 'R K Laxman Museum Balewadi', 'आर.के. लक्ष्मण संग्रहालय बालेवाडी'),
  p(13, 'Balewadi High Street', 'बालेवाडी हाय स्ट्रीट'),
  p(14, 'Balewadi Phata', 'बालेवाडी फाटा'),
  p(15, 'Baner Gaon', 'बाणेर गाव', false),
  p(16, 'Baner Pashan Link Road', 'बाणेर पाषाण जोडरस्ता', false, { aliases: ['baner pashan'] }),
  p(17, 'Aundh', 'औंध'),
  p(18, 'Sakal Nagar', 'सकाळ नगर'),
  p(19, 'Savitribai Phule Pune University', 'सावित्रीबाई फुले पुणे विद्यापीठ', true, { aliases: ['sppu', 'university', 'pune university'] }),
  p(20, 'Bhosale Nagar', 'भोसले नगर', false),
  p(21, 'Agriculture College', 'कृषी महाविद्यालय'),
  p(22, 'Shivaji Nagar (Pink Line)', 'शिवाजी नगर (पिंक लाइन)', false, { aliases: ['shivajinagar'] }),
  p(23, 'District Court / Civil Court', 'जिल्हा न्यायालय / सिव्हिल कोर्ट', true, {
    underground: true, exitNote: true, aliases: ['civil court', 'district court', 'जिल्हा न्यायालय'],
  }),
];

export const MAHA: Station[] = [
  { id: 'MM-SWARGATE', network: 'maha', en: 'Swargate', mr: 'स्वारगेट', hi: 'स्वारगेट', open: true, underground: true, exitNote: true },
  { id: 'MM-MANDAI', network: 'maha', en: 'Mandai', mr: 'मंडई', hi: 'मंडई', open: true, underground: true, exitNote: true },
  { id: 'MM-KASBAPETH', network: 'maha', en: 'Kasba Peth', mr: 'कसबा पेठ', hi: 'कसबा पेठ', open: true, underground: true, exitNote: true },
  { id: 'MM-SHIVAJINAGAR', network: 'maha', en: 'Shivajinagar (Maha Metro)', mr: 'शिवाजीनगर (महा मेट्रो)', hi: 'शिवाजीनगर (महा मेट्रो)', open: true, underground: true },
  { id: 'MM-PCMC', network: 'maha', en: 'PCMC', mr: 'पीसीएमसी', hi: 'पीसीएमसी', open: true, exitNote: true },
];

export const ALL: Station[] = [...PINK, ...MAHA];
export const INTERCHANGE_ID = 'PMR23';
export const byId = (id: string) => ALL.find((s) => s.id === id);
