import { PINK, byId, INTERCHANGE_ID, type Station } from '../data/stations';
import type { Lang } from './i18n';

export interface Plan {
  fromId: string;
  toId: string;
  lang: Lang;
  kind: 'same' | 'pink' | 'cross' | 'maha';
  changeAtCivilCourt: boolean;
  needsSecondQr: boolean;
  underground: boolean;
  steps: string[];
  notes: string[]; // verify-on-site notes
  needLift?: boolean;
  travellingLate?: boolean;
  savedAt?: string;
}

const nm = (s: Station, lang: Lang) => (lang === 'en' ? s.en : s[lang]);
const DC = () => byId(INTERCHANGE_ID)!;

const towardsName = (dir: 'maan' | 'dc', lang: Lang) =>
  dir === 'maan'
    ? { en: 'towards Maan (Platform 2, Up Line)', hi: 'माण की ओर (प्लेटफ़ॉर्म 2, अप लाइन)', mr: 'माणच्या दिशेने (प्लॅटफॉर्म 2, अप लाइन)' }[lang]
    : { en: 'towards District Court (Platform 1, Down Line)', hi: 'जिला न्यायालय की ओर (प्लेटफ़ॉर्म 1, डाउन लाइन)', mr: 'जिल्हा न्यायालयाच्या दिशेने (प्लॅटफॉर्म 1, डाउन लाइन)' }[lang];

function nearestOpen(s: Station, dir: 'maan' | 'dc'): Station | undefined {
  if (s.network !== 'pink' || s.open) return s;
  const i = s.index!;
  const seq = dir === 'dc' ? PINK.filter((x) => x.index! > i) : PINK.filter((x) => x.index! < i).reverse();
  return seq.find((x) => x.open);
}

const L = {
  board: (st: string, dir: string) => ({
    en: `At ${st}, board the Pink Line ${dir}.`,
    hi: `${st} पर पिंक लाइन ${dir} पकड़ें।`,
    mr: `${st} इथे पिंक लाइन ${dir} पकडा.`,
  }),
  alight: (st: string) => ({ en: `Get off at ${st}.`, hi: `${st} पर उतरें।`, mr: `${st} इथे उतरा.` }),
  alightDC: {
    en: 'Stay on till District Court / Civil Court (last stop). Do NOT get off to change at Shivaji Nagar — that Line 3 interchange is not open.',
    hi: 'जिला न्यायालय / सिविल कोर्ट (आख़िरी स्टेशन) तक बैठे रहें। शिवाजी नगर पर बदलने के लिए न उतरें — वह लाइन 3 इंटरचेंज खुला नहीं है।',
    mr: 'जिल्हा न्यायालय / सिव्हिल कोर्ट (शेवटचे स्थानक) पर्यंत बसून राहा. शिवाजी नगरला बदलण्यासाठी उतरू नका — ते लाइन 3 इंटरचेंज सुरू नाही.',
  },
  exitPink: {
    en: 'Scan QR #1 (Pink Line ticket) to leave the Pink Line gates.',
    hi: 'पिंक लाइन के गेट से निकलने के लिए QR #1 (पिंक लाइन टिकट) स्कैन करें।',
    mr: 'पिंक लाइनच्या गेटमधून बाहेर पडण्यासाठी QR #1 (पिंक लाइन तिकीट) स्कॅन करा.',
  },
  enterMaha: {
    en: 'Follow signs to Maha Metro Civil Court. Scan QR #2 (Maha Metro ticket) to enter.',
    hi: 'महा मेट्रो सिविल कोर्ट के संकेतों का पालन करें। अंदर जाने के लिए QR #2 (महा मेट्रो टिकट) स्कैन करें।',
    mr: 'महा मेट्रो सिव्हिल कोर्टच्या फलकांप्रमाणे जा. आत जाण्यासाठी QR #2 (महा मेट्रो तिकीट) स्कॅन करा.',
  },
  rideMaha: (st: string) => ({
    en: `Take Maha Metro to ${st}. Check the platform signs for the right direction.`,
    hi: `महा मेट्रो से ${st} जाएँ। सही दिशा के लिए प्लेटफ़ॉर्म के बोर्ड देखें।`,
    mr: `महा मेट्रोने ${st} ला जा. योग्य दिशेसाठी प्लॅटफॉर्मवरील फलक पाहा.`,
  }),
  boardMaha: (st: string) => ({
    en: `At ${st}, scan QR #1 (Maha Metro ticket) and take Maha Metro to Civil Court. Check platform signs for direction.`,
    hi: `${st} पर QR #1 (महा मेट्रो टिकट) स्कैन करें और महा मेट्रो से सिविल कोर्ट जाएँ। दिशा के लिए प्लेटफ़ॉर्म बोर्ड देखें।`,
    mr: `${st} इथे QR #1 (महा मेट्रो तिकीट) स्कॅन करा आणि महा मेट्रोने सिव्हिल कोर्टला जा. दिशेसाठी प्लॅटफॉर्म फलक पाहा.`,
  }),
  exitMaha: {
    en: 'At Civil Court, leave Maha Metro gates, then follow signs to the Pink Line (District Court, Pune). Scan QR #2 (Pink Line ticket) to enter.',
    hi: 'सिविल कोर्ट पर महा मेट्रो गेट से निकलें, फिर पिंक लाइन (जिला न्यायालय, पुणे) के संकेतों का पालन करें। अंदर जाने के लिए QR #2 (पिंक लाइन टिकट) स्कैन करें।',
    mr: 'सिव्हिल कोर्टला महा मेट्रो गेटमधून बाहेर पडा, मग पिंक लाइन (जिल्हा न्यायालय, पुणे) च्या फलकांप्रमाणे जा. आत जाण्यासाठी QR #2 (पिंक लाइन तिकीट) स्कॅन करा.',
  },
  notOpen: (st: string, alt: string) => ({
    en: `${st} is not open yet. Nearest open stop: ${alt}. (Guidance only, not an official diversion.)`,
    hi: `${st} अभी खुला नहीं है। सबसे नज़दीकी खुला स्टेशन: ${alt}। (केवल मार्गदर्शन, आधिकारिक बदलाव नहीं।)`,
    mr: `${st} अजून सुरू नाही. जवळचे सुरू स्थानक: ${alt}. (फक्त मार्गदर्शन, अधिकृत बदल नाही.)`,
  }),
  same: { en: 'You are already there.', hi: 'आप पहले से वहीं हैं।', mr: 'तुम्ही आधीच तिथे आहात.' },
  mahaOnly: {
    en: 'This helper is for getting on and off the Pink Line. For trips only on Maha Metro, follow Maha Metro signs.',
    hi: 'यह मदद पिंक लाइन पर चढ़ने-उतरने के लिए है। केवल महा मेट्रो यात्रा के लिए महा मेट्रो के संकेत देखें।',
    mr: 'ही मदत पिंक लाइनवर चढण्या-उतरण्यासाठी आहे. फक्त महा मेट्रो प्रवासासाठी महा मेट्रोचे फलक पाहा.',
  },
  exitNote: (st: string) => ({
    en: `${st}: exit signs may say only "Exit", with no road name. Verify on site.`,
    hi: `${st}: बाहर निकलने के बोर्ड पर केवल "Exit" लिखा हो सकता है, सड़क का नाम नहीं। साइट पर जाँचें।`,
    mr: `${st}: बाहेर पडण्याच्या फलकावर फक्त "Exit" असू शकते, रस्त्याचे नाव नाही. जागेवर तपासा.`,
  }),
  sixFloors: {
    en: 'District Court: reports say the Purple–Aqua change here is six floors and lifts can be busy. Seniors: ask staff for the lift. Verify on site.',
    hi: 'जिला न्यायालय: रिपोर्ट के अनुसार यहाँ पर्पल–एक्वा बदलाव छह मंज़िल का है और लिफ़्ट व्यस्त रह सकती है। वरिष्ठ नागरिक: लिफ़्ट के लिए स्टाफ़ से पूछें। साइट पर जाँचें।',
    mr: 'जिल्हा न्यायालय: बातम्यांनुसार इथे पर्पल–ॲक्वा बदल सहा मजल्यांचा आहे आणि लिफ्ट व्यस्त असू शकते. ज्येष्ठ नागरिक: लिफ्टसाठी कर्मचाऱ्यांना विचारा. जागेवर तपासा.',
  },
  liftIntro: {
    en: 'You asked for lift-first help. At each station, follow lift signs or ask staff. This app does not list lift locations.',
    hi: 'आपने लिफ़्ट-पहले मदद मांगी है। हर स्टेशन पर लिफ़्ट के संकेत देखें या स्टाफ़ से पूछें। यह ऐप लिफ़्ट की जगह नहीं बताता।',
    mr: 'तुम्ही लिफ्ट-आधी मदत मागितली आहे. प्रत्येक स्थानकावर लिफ्टचे फलक पाहा किंवा कर्मचाऱ्यांना विचारा. हे ॲप लिफ्टची जागा सांगत नाही.',
  },
  liftSix: {
    en: 'Reports say the Purple–Aqua change at District Court is six floors. Use the lifts. Lifts are priority for seniors and persons with disability. Verify on site. This app does not list a lift location.',
    hi: 'रिपोर्ट के अनुसार जिला न्यायालय पर पर्पल–एक्वा बदलाव छह मंज़िल का है। लिफ़्ट का उपयोग करें। लिफ़्ट ज्येष्ठ नागरिकों और दिव्यांग व्यक्तियों के लिए प्राथमिकता हैं। साइट पर जाँचें। यह ऐप लिफ़्ट की जगह नहीं बताता।',
    mr: 'बातम्यांनुसार जिल्हा न्यायालयात पर्पल–ॲक्वा बदल सहा मजल्यांचा आहे. लिफ्ट वापरा. लिफ्ट ज्येष्ठ नागरिक आणि दिव्यांग व्यक्तींसाठी प्राधान्याने आहेत. जागेवर तपासा. हे ॲप लिफ्टची जागा सांगत नाही.',
  },
  dcGates: {
    en: 'District Court, Pune (Pink Line) gates listed officially: Gate 01 District Court; Gate 02 MahaMetro Head Office. Verify on site.',
    hi: 'जिला न्यायालय, पुणे (पिंक लाइन) के आधिकारिक गेट: गेट 01 जिला न्यायालय; गेट 02 महामेट्रो मुख्यालय। साइट पर जाँचें।',
    mr: 'जिल्हा न्यायालय, पुणे (पिंक लाइन) अधिकृत गेट: गेट 01 जिल्हा न्यायालय; गेट 02 महामेट्रो मुख्य कार्यालय. जागेवर तपासा.',
  },
};


function applyLift(plan: Plan, lang: Lang, needLift?: boolean): Plan {
  if (!needLift) return { ...plan, needLift: false };
  const steps = [...plan.steps];
  if (plan.changeAtCivilCourt) steps.unshift(L.liftSix[lang]);
  steps.unshift(L.liftIntro[lang]);
  // Avoid repeating the generic six-floors note when the stronger lift step is present.
  const notes = plan.changeAtCivilCourt
    ? plan.notes.filter((n) => n !== L.sixFloors[lang])
    : plan.notes;
  return { ...plan, steps, notes, needLift: true };
}

export type PlanOpts = { needLift?: boolean };
export function makePlan(fromId: string, toId: string, lang: Lang, opts: PlanOpts = {}): Plan | null {
  const a = byId(fromId), b = byId(toId);
  if (!a || !b) return null;
  const steps: string[] = [];
  const notes: string[] = [];
  const base = { fromId, toId, lang, changeAtCivilCourt: false, needsSecondQr: false, underground: !!(a.underground || b.underground) };
  if (a.id === b.id) return applyLift({ ...base, kind: 'same', steps: [L.same[lang]], notes }, lang, opts.needLift);

  const addExitNotes = (s: Station) => {
    if (s.exitNote) notes.push(L.exitNote(nm(s, lang))[lang]);
    if (s.id === INTERCHANGE_ID) notes.push(L.dcGates[lang]);
  };

  if (a.network === 'pink' && b.network === 'pink') {
    // Index 1 = Maan, 23 = District Court: a higher index means travelling towards District Court.
    const dir = b.index! > a.index! ? 'dc' : 'maan';
    let from = a;
    if (!a.open) {
      const alt = nearestOpen(a, dir) ?? nearestOpen(a, dir === 'dc' ? 'maan' : 'dc');
      if (alt) { steps.push(L.notOpen(nm(a, lang), nm(alt, lang))[lang]); from = alt; }
    }
    const d2 = b.index! > from.index! ? 'dc' : 'maan';
    steps.push(L.board(nm(from, lang), towardsName(d2, lang))[lang]);
    if (!b.open) {
      const alt = nearestOpen(b, d2 === 'dc' ? 'maan' : 'dc') ?? nearestOpen(b, d2);
      steps.push(L.notOpen(nm(b, lang), alt ? nm(alt, lang) : '—')[lang]);
      if (alt) steps.push(L.alight(nm(alt, lang))[lang]);
    } else if (b.id === INTERCHANGE_ID) {
      steps.push(L.alightDC[lang]);
    } else steps.push(L.alight(nm(b, lang))[lang]);
    addExitNotes(b);
    return applyLift({ ...base, kind: 'pink', steps, notes }, lang, opts.needLift);
  }

  if (a.network === 'pink' && b.network === 'maha') {
    let from = a;
    if (!a.open) {
      const alt = nearestOpen(a, 'dc');
      if (alt) { steps.push(L.notOpen(nm(a, lang), nm(alt, lang))[lang]); from = alt; }
    }
    if (from.id !== INTERCHANGE_ID) {
      steps.push(L.board(nm(from, lang), towardsName('dc', lang))[lang]);
      steps.push(L.alightDC[lang]);
    }
    steps.push(L.exitPink[lang]);
    steps.push(L.enterMaha[lang]);
    steps.push(L.rideMaha(nm(b, lang))[lang]);
    notes.push(L.sixFloors[lang]);
    addExitNotes(b);
    return applyLift({ ...base, kind: 'cross', changeAtCivilCourt: true, needsSecondQr: true, underground: true, steps, notes }, lang, opts.needLift);
  }

  if (a.network === 'maha' && b.network === 'pink') {
    steps.push(L.boardMaha(nm(a, lang))[lang]);
    steps.push(L.exitMaha[lang]);
    if (b.id !== INTERCHANGE_ID) {
      steps.push(L.board(nm(DC(), lang), towardsName('maan', lang))[lang]);
      if (!b.open) {
        const alt = nearestOpen(b, 'dc') ?? nearestOpen(b, 'maan');
        steps.push(L.notOpen(nm(b, lang), alt ? nm(alt, lang) : '—')[lang]);
        if (alt) steps.push(L.alight(nm(alt, lang))[lang]);
      } else steps.push(L.alight(nm(b, lang))[lang]);
    }
    notes.push(L.sixFloors[lang]);
    addExitNotes(DC());
    if (b.exitNote && b.id !== INTERCHANGE_ID) addExitNotes(b);
    return applyLift({ ...base, kind: 'cross', changeAtCivilCourt: true, needsSecondQr: true, underground: true, steps, notes }, lang, opts.needLift);
  }

  steps.push(L.mahaOnly[lang]);
  addExitNotes(b);
  return applyLift({ ...base, kind: 'maha', steps, notes }, lang, opts.needLift);
}
