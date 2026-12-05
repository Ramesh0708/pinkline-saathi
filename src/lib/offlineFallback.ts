import type { Lang } from './i18n';
const FULL: Record<Lang, string> = {
  en: 'No signal down here. Your saved plan is still on this phone. Change at Civil Court (District Court). You need a second QR ticket for the other network. Download both tickets before you go underground. Check exit names on site — signs may only say Exit.',
  hi: 'यहाँ सिग्नल नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बदलाव सिविल कोर्ट (जिला न्यायालय) पर करें। दूसरे नेटवर्क के लिए दूसरा QR टिकट चाहिए। दोनों टिकट भूमिगत जाने से पहले डाउनलोड करें। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।',
  mr: 'इथे सिग्नल नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बदल सिव्हिल कोर्ट (जिल्हा न्यायालय) इथे करा. दुसऱ्या नेटवर्कसाठी दुसरा QR तिकीट लागेल. दोन्ही तिकीट भूमिगत जाण्याआधी डाउनलोड करा. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.',
};
const SHORT: Record<Lang, string> = {
  en: 'No signal down here. Your saved plan is still on this phone. Check exit names on site — signs may only say Exit.',
  hi: 'यहाँ सिग्नल नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।',
  mr: 'इथे सिग्नल नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.',
};
export const offlineFallback = (lang: Lang, hasChange: boolean) => (hasChange ? FULL : SHORT)[lang];
