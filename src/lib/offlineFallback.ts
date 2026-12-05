import type { Lang } from './i18n';

const EXTRA: Record<Lang, string> = {
  en: ' Toilets are inside the paid area only — use them before you tap out. If you need a lift, follow lift signs or ask staff; official lift numbers for Pink Line stations are in the plan card. Reported: the Maha Metro Civil Court platform is about 33 m (108 ft) deep, "three floors down", and the Pink Line link is a ~150 m foot overbridge; lifts are priority for seniors and persons with disability. If it is late, reports say PMPML buses generally ran until about 10:30 PM and autos can be scarce near 11 PM — this is not a timetable; plan your ride home before going underground.',
  hi: ' शौचालय केवल टिकट क्षेत्र के अंदर हैं — गेट से निकलने से पहले इस्तेमाल करें। लिफ़्ट चाहिए तो संकेतों का पालन करें या स्टाफ़ से पूछें; पिंक लाइन स्टेशनों के आधिकारिक लिफ़्ट नंबर प्लान कार्ड में हैं। रिपोर्ट के अनुसार महा मेट्रो सिविल कोर्ट का प्लेटफ़ॉर्म लगभग 33 मीटर (108 फ़ीट) गहरा है, "तीन मंज़िल नीचे", और पिंक लाइन से जुड़ाव लगभग 150 मीटर का पैदल ओवरब्रिज है; लिफ़्ट ज्येष्ठ नागरिकों और दिव्यांग व्यक्तियों के लिए प्राथमिकता हैं। रात हो तो रिपोर्ट के अनुसार पीएमपीएमएल बसें आमतौर पर लगभग 10:30 तक चलती थीं और 11 बजे के आसपास ऑटो कम मिल सकते हैं — यह समय-सारणी नहीं है; भूमिगत जाने से पहले घर की सवारी पक्की करें।',
  mr: ' स्वच्छतागृहे फक्त तिकीट क्षेत्रात आत आहेत — गेटमधून बाहेर पडण्याआधी वापरा. लिफ्ट हवी असल्यास फलक पाहा किंवा कर्मचाऱ्यांना विचारा; पिंक लाइन स्थानकांचे अधिकृत लिफ्ट क्रमांक प्लॅन कार्डमध्ये आहेत. बातम्यांनुसार महा मेट्रो सिव्हिल कोर्टचा प्लॅटफॉर्म सुमारे 33 मीटर (108 फूट) खोल आहे, "तीन मजले खाली", आणि पिंक लाइनशी जोडणी सुमारे 150 मीटरचा पादचारी पूल आहे; लिफ्ट ज्येष्ठ नागरिक आणि दिव्यांग व्यक्तींसाठी प्राधान्याने आहेत. रात्र झाली तर बातम्यांनुसार पीएमपीएमएल बस साधारणतः 10:30 पर्यंत चालत होत्या आणि 11 वाजता ऑटो कमी मिळू शकतात — ही वेळापत्रक नाही; भूमिगत जाण्याआधी घरी जाण्याची सवारी ठरवा.',
};

const FULL: Record<Lang, string> = {
  en: 'No signal down here. Your saved plan is still on this phone. Change at Civil Court (District Court). You need a second QR ticket for the other network. Download both tickets before you go underground. Check exit names on site — signs may only say Exit.' + EXTRA.en,
  hi: 'यहाँ सिग्नल नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बदलाव सिविल कोर्ट (जिला न्यायालय) पर करें। दूसरे नेटवर्क के लिए दूसरा QR टिकट चाहिए। दोनों टिकट भूमिगत जाने से पहले डाउनलोड करें। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।' + EXTRA.hi,
  mr: 'इथे सिग्नल नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बदल सिव्हिल कोर्ट (जिल्हा न्यायालय) इथे करा. दुसऱ्या नेटवर्कसाठी दुसरा QR तिकीट लागेल. दोन्ही तिकीट भूमिगत जाण्याआधी डाउनलोड करा. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.' + EXTRA.mr,
};
const SHORT: Record<Lang, string> = {
  en: 'No signal down here. Your saved plan is still on this phone. Check exit names on site — signs may only say Exit.' + EXTRA.en,
  hi: 'यहाँ सिग्नल नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।' + EXTRA.hi,
  mr: 'इथे सिग्नल नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.' + EXTRA.mr,
};
export const offlineFallback = (lang: Lang, hasChange: boolean) => (hasChange ? FULL : SHORT)[lang];
