export type Lang = 'en' | 'hi' | 'mr';
export const LANGS: { id: Lang; label: string; speech: string }[] = [
  { id: 'mr', label: 'मराठी', speech: 'mr-IN' },
  { id: 'hi', label: 'हिंदी', speech: 'hi-IN' },
  { id: 'en', label: 'English', speech: 'en-IN' },
];

type Dict = Record<string, string>;
const en: Dict = {
  tagline: 'Every app tells you the route. PinkLine Saathi gets you through the change, even when the signal drops.',
  from: 'From', to: 'To', pick: 'Choose a station', go: 'Show my steps', swap: 'Swap',
  pink: 'Pink Line (Line 3)', maha: 'Maha Metro', notOpen: 'not open yet',
  tabPlan: 'Plan', tabSaved: 'Saved plan', tabStuck: "I'm stuck",
  change: 'Change at Civil Court (District Court)', noChange: 'No change needed',
  qrTitle: 'You need TWO QR tickets', qrBody: 'Pink Line and Maha Metro use separate fare systems. Scan one QR to leave the first network and a second QR to enter the other.',
  dlTitle: 'Before you go underground', dlBody: 'Download / screenshot both QR tickets now. Signal is weak or missing underground at Civil Court, Swargate, Mandai, Shivajinagar and Kasba Peth.',
  save: 'Save before you go down', saved: 'Saved on this phone ✓', savedBadge: 'This plan is on your phone — works offline',
  noSaved: 'No saved plan yet. Make a plan and tap “Save before you go down”.', clear: 'Delete saved plan',
  offline: 'Offline', online: 'Online', speak: 'Speak', send: 'Ask Saathi', stuckHint: 'Type or speak your problem, e.g. “Where do I scan the second QR?”',
  thinking: 'Thinking…', fallbackNote: 'No connection — showing offline help', listen: 'Read aloud',
  verify: 'verify on site', limits: 'Only uses station data in this app. No timings, fares or crowd numbers are invented.',
  noShivaji: 'Shivaji Nagar (Line 3) interchange is not open yet. Do not change there.',
  savedAt: 'Saved', sources: 'Sources',
};
const hi: Dict = {
  tagline: 'हर ऐप रास्ता बताता है। PinkLine Saathi आपको लाइन बदलवाता है, सिग्नल न हो तब भी।',
  from: 'कहाँ से', to: 'कहाँ तक', pick: 'स्टेशन चुनें', go: 'मेरे कदम दिखाएँ', swap: 'बदलें',
  pink: 'पिंक लाइन (लाइन 3)', maha: 'महा मेट्रो', notOpen: 'अभी खुला नहीं',
  tabPlan: 'योजना', tabSaved: 'सहेजी योजना', tabStuck: 'मैं अटक गया',
  change: 'सिविल कोर्ट (जिला न्यायालय) पर बदलें', noChange: 'लाइन बदलने की ज़रूरत नहीं',
  qrTitle: 'आपको दो QR टिकट चाहिए', qrBody: 'पिंक लाइन और महा मेट्रो के किराया सिस्टम अलग हैं। पहले नेटवर्क से निकलने के लिए एक QR और दूसरे में जाने के लिए दूसरा QR स्कैन करें।',
  dlTitle: 'भूमिगत जाने से पहले', dlBody: 'दोनों QR टिकट अभी डाउनलोड / स्क्रीनशॉट करें। सिविल कोर्ट, स्वारगेट, मंडई, शिवाजीनगर और कसबा पेठ में भूमिगत सिग्नल कमज़ोर या नहीं होता।',
  save: 'नीचे जाने से पहले सहेजें', saved: 'इस फ़ोन पर सहेजा गया ✓', savedBadge: 'यह योजना आपके फ़ोन पर है — बिना इंटरनेट चलेगी',
  noSaved: 'अभी कोई सहेजी योजना नहीं। योजना बनाएँ और “नीचे जाने से पहले सहेजें” दबाएँ।', clear: 'सहेजी योजना हटाएँ',
  offline: 'ऑफ़लाइन', online: 'ऑनलाइन', speak: 'बोलें', send: 'साथी से पूछें', stuckHint: 'अपनी समस्या लिखें या बोलें, जैसे “दूसरा QR कहाँ स्कैन करूँ?”',
  thinking: 'सोच रहा है…', fallbackNote: 'कनेक्शन नहीं — ऑफ़लाइन मदद दिखा रहे हैं', listen: 'सुनें',
  verify: 'साइट पर जाँचें', limits: 'सिर्फ़ इस ऐप के स्टेशन डेटा का उपयोग। कोई समय, किराया या भीड़ के आँकड़े नहीं गढ़े जाते।',
  noShivaji: 'शिवाजी नगर (लाइन 3) इंटरचेंज अभी खुला नहीं है। वहाँ न बदलें।',
  savedAt: 'सहेजा', sources: 'स्रोत',
};
const mr: Dict = {
  tagline: 'प्रत्येक ॲप मार्ग सांगतो. PinkLine Saathi तुम्हाला लाइन बदलायला मदत करतो, सिग्नल नसला तरी.',
  from: 'कुठून', to: 'कुठे', pick: 'स्थानक निवडा', go: 'माझ्या पायऱ्या दाखवा', swap: 'अदलाबदल',
  pink: 'पिंक लाइन (लाइन 3)', maha: 'महा मेट्रो', notOpen: 'अजून सुरू नाही',
  tabPlan: 'योजना', tabSaved: 'जतन योजना', tabStuck: 'मी अडकलो',
  change: 'सिव्हिल कोर्ट (जिल्हा न्यायालय) इथे बदला', noChange: 'लाइन बदलायची गरज नाही',
  qrTitle: 'तुम्हाला दोन QR तिकिटे लागतील', qrBody: 'पिंक लाइन आणि महा मेट्रोची भाडे प्रणाली वेगळी आहे. पहिल्या नेटवर्कमधून बाहेर पडताना एक QR आणि दुसऱ्यात जाताना दुसरा QR स्कॅन करा.',
  dlTitle: 'भूमिगत जाण्याआधी', dlBody: 'दोन्ही QR तिकिटे आत्ताच डाउनलोड / स्क्रीनशॉट करा. सिव्हिल कोर्ट, स्वारगेट, मंडई, शिवाजीनगर आणि कसबा पेठ इथे भूमिगत सिग्नल कमी किंवा नसतो.',
  save: 'खाली जाण्याआधी जतन करा', saved: 'या फोनवर जतन केले ✓', savedBadge: 'ही योजना तुमच्या फोनवर आहे — इंटरनेटशिवाय चालेल',
  noSaved: 'अजून जतन केलेली योजना नाही. योजना बनवा आणि “खाली जाण्याआधी जतन करा” दाबा.', clear: 'जतन योजना काढा',
  offline: 'ऑफलाइन', online: 'ऑनलाइन', speak: 'बोला', send: 'साथीला विचारा', stuckHint: 'तुमची अडचण लिहा किंवा बोला, उदा. “दुसरा QR कुठे स्कॅन करायचा?”',
  thinking: 'विचार करत आहे…', fallbackNote: 'कनेक्शन नाही — ऑफलाइन मदत दाखवत आहोत', listen: 'ऐका',
  verify: 'जागेवर तपासा', limits: 'फक्त या ॲपमधील स्थानक माहिती वापरतो. वेळा, भाडे किंवा गर्दीचे आकडे बनवले जात नाहीत.',
  noShivaji: 'शिवाजी नगर (लाइन 3) इंटरचेंज अजून सुरू नाही. तिथे बदलू नका.',
  savedAt: 'जतन', sources: 'स्रोत',
};
export const DICTS: Record<Lang, Dict> = { en, hi, mr };
export const t = (lang: Lang, key: string) => DICTS[lang][key] ?? en[key] ?? key;
