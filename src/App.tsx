import { useEffect, useMemo, useState } from 'react';
import { PINK, MAHA, byId, type Station } from './data/stations';
import { LANGS, t, type Lang } from './lib/i18n';
import { makePlan, type Plan } from './lib/interchange';
import { offlineFallback } from './lib/offlineFallback';
import { layoutCards } from './lib/layoutCard';
import { LAYOUT_SOURCE_NOTE } from './data/layout';
import { firstTrainLine, isUrgent, lastTrainLines, limitsFor, rideHomeLinks } from './lib/lastTrain';

const SAVE_KEY = 'pinkline-saathi:plan';
type Tab = 'plan' | 'saved' | 'stuck';

export function isLateEvening(d = new Date()) {
  return d.getHours() > 21 || (d.getHours() === 21 && d.getMinutes() >= 30);
}

function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <button type="button" className={`toggle ${on ? 'on' : ''}`} role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span className="knob" aria-hidden />
      <span className="toggle-text">
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
    </button>
  );
}

function loadSaved(): Plan | null {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { return null; }
}
const nm = (s: Station, lang: Lang) => (lang === 'en' ? s.en : s[lang]);

function speak(text: string, lang: Lang) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS.find((l) => l.id === lang)!.speech;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function StationSelect({ label, value, onChange, lang }: { label: string; value: string; onChange: (v: string) => void; lang: Lang }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{t(lang, 'pick')}</option>
        <optgroup label={t(lang, 'pink')}>
          {PINK.map((s) => (
            <option key={s.id} value={s.id}>{nm(s, lang)}{s.open ? '' : ` — ${t(lang, 'notOpen')}`}</option>
          ))}
        </optgroup>
        <optgroup label={t(lang, 'maha')}>
          {MAHA.map((s) => <option key={s.id} value={s.id}>{nm(s, lang)}</option>)}
        </optgroup>
      </select>
    </label>
  );
}

function OfficialInfo({ plan, lang }: { plan: Plan; lang: Lang }) {
  const cards = layoutCards(plan);
  if (!cards.length) return null;
  return (
    <>
      {cards.map((c) => {
        const L = c.layout;
        const groups: { level: string; names: string[] }[] = [];
        for (const x of L.lifts) {
          const g = groups.find((y) => y.level === x.level);
          if (g) g.names.push(x.name); else groups.push({ level: x.level, names: [x.name] });
        }
        const hasToilet = L.facilities.some((f) => /toilet|washroom/i.test(f.name));
        const st = byId(c.id)!;
        return (
          <div className="warn official" key={c.id} data-testid="official-info">
            <strong>🏛 {t(lang, 'offTitle')} — {nm(st, lang)}</strong>
            <p><b>{t(lang, 'offGates')}:</b> {L.gates.map((g) => `${g.gate} ${g.landmark}`).join(' · ')}</p>
            <p><b>{c.platform ? t(lang, 'offPlatform') : t(lang, 'offPlatforms')}:</b>{' '}
              {(c.platform ? [c.platform] : L.platforms).map((p) => `${p.number} ${p.direction}`).join(' · ')}</p>
            <p><b>{t(lang, 'offLifts')}:</b> {groups.map((g) => `${g.names.join(', ')} — ${g.level}`).join('; ')}</p>
            <p><b>{t(lang, 'offFac')}:</b> {L.facilities.map((f) => `${f.name}: ${f.location}`).join('; ')}{hasToilet ? '' : `; ${t(lang, 'offNoToilet')}`}</p>
            {L.emergency && L.emergency.length > 0 && (
              <div className="emergency">
                <p><b>🆘 {t(lang, 'emTitle')}</b></p>
                <p>{L.emergency.map((e) => {
                  const label = /hospital/i.test(e.type) ? t(lang, 'emHospital')
                    : /police/i.test(e.type) ? t(lang, 'emPolice')
                    : /fire/i.test(e.type) ? t(lang, 'emFire') : e.type;
                  const dist = e.distance ? ` (${e.distance})` : '';
                  return `${label}: ${e.name}${dist}`;
                }).join(' · ')}</p>
                <p>{t(lang, 'em112')}</p>
              </div>
            )}
            <p className="small muted">{t(lang, 'offNote')} <a href={L.url} target="_blank" rel="noreferrer">{t(lang, 'offSource')}</a><span hidden> {LAYOUT_SOURCE_NOTE}</span></p>
          </div>
        );
      })}
    </>
  );
}

function PlanCard({ plan, lang, onSave, saved, needLift, onNeedLift, travellingLate, onTravellingLate, showLate, now }: {
  plan: Plan; lang: Lang; onSave?: () => void; saved?: boolean;
  needLift: boolean; onNeedLift: (v: boolean) => void;
  travellingLate: boolean; onTravellingLate: (v: boolean) => void;
  showLate: boolean; now: Date;
}) {
  const a = byId(plan.fromId)!, b = byId(plan.toId)!;
  const trainLines = lastTrainLines(plan, lang, now);
  const showLast = trainLines.length > 0;
  const showLastMile = showLate || isUrgent(limitsFor(plan, now));
  const rides = (showLastMile && showLast) ? rideHomeLinks(plan) : null;
  const speakAll = () => speak([
    plan.changeAtCivilCourt ? t(lang, 'change') : '',
    plan.needsSecondQr ? t(lang, 'qrTitle') : '',
    ...plan.steps,
    plan.kind !== 'same' ? `${t(lang, 'exitTitle')}. ${t(lang, 'exitToilet')} ${t(lang, 'exitRoad')}` : '',
    ...trainLines,
    showLastMile ? `${t(lang, 'lateTitle')}. ${t(lang, 'lateBody')}` : '',
  ].filter(Boolean).join('. '), lang);
  return (
    <section className="card result" aria-live="polite">
      <div className="route">
        <span className={`dot ${a.network}`} />{nm(a, lang)}
        <span className="arrow">→</span>
        <span className={`dot ${b.network}`} />{nm(b, lang)}
      </div>
      <div className={`banner ${plan.changeAtCivilCourt ? 'change' : 'nochange'}`}>
        {plan.changeAtCivilCourt ? `🔁 ${t(lang, 'change')}` : `✅ ${t(lang, 'noChange')}`}
      </div>
      {plan.needsSecondQr && (
        <div className="warn qr">
          <strong>🎫🎫 {t(lang, 'qrTitle')}</strong>
          <p>{t(lang, 'qrBody')}</p>
        </div>
      )}
      {(plan.needsSecondQr || plan.underground) && (
        <div className="warn dl">
          <strong>📶✖ {t(lang, 'dlTitle')}</strong>
          <p>{t(lang, 'dlBody')}</p>
        </div>
      )}
      {showLast && (
        <div className="warn late" data-testid="last-train">
          <strong>🌙 {showLastMile ? t(lang, 'lateTitle') : t(lang, 'lastTitle')}</strong>
          {trainLines.map((line, i) => <p key={i}>{line}</p>)}
          {showLastMile && <p>{firstTrainLine(lang)}</p>}
          {showLastMile && <p>{t(lang, 'lateBody')}</p>}
          <p className="small muted">{t(lang, 'lastSources')}:{' '}
            <a href="https://www.freepressjournal.in/pune/excited-to-travel-on-pune-metro-line-3-connecting-hinjawadi-shivajinagar-here-are-8-things-to-know-before-you-travel" target="_blank" rel="noreferrer">Free Press Journal, 3 Nov 2026</a>
            {' · '}
            <a href="https://www.punemetrorail.org/time-table" target="_blank" rel="noreferrer">punemetrorail.org/time-table</a>
            {showLastMile ? ' · Times of India, 12 Feb 2025' : ''}
          </p>
          {rides && (
            <div className="ride-home">
              <p><b>🚕 {t(lang, 'rideTitle')}</b></p>
              <p className="ride-links">
                <a href={rides.transit} target="_blank" rel="noreferrer">{t(lang, 'rideTransit')}</a>
                {' · '}
                <a href={rides.driving} target="_blank" rel="noreferrer">{t(lang, 'rideDrive')}</a>
                {' · '}
                <a href={rides.uber} target="_blank" rel="noreferrer">{t(lang, 'rideUber')}</a>
              </p>
              <p className="small muted">{t(lang, 'rideNote')}</p>
            </div>
          )}
        </div>
      )}
      <div className="toggles">
        <Toggle on={needLift} onChange={onNeedLift} label={`♿ ${t(lang, 'liftToggle')}`} hint={t(lang, 'liftHint')} />
        <Toggle on={travellingLate} onChange={onTravellingLate} label={`🌙 ${t(lang, 'lateToggle')}`} hint={t(lang, 'lateHint')} />
      </div>
      <ol className="steps">
        {plan.steps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
      {(plan.kind === 'cross' || plan.kind === 'pink') && <p className="small muted">⚠ {t(lang, 'noShivaji')}</p>}
      {plan.kind !== 'same' && (
        <div className="warn exit">
          <strong>🚪 {t(lang, 'exitTitle')}</strong>
          <p>{t(lang, 'exitToilet')}</p>
          <p>{t(lang, 'exitRoad')}</p>
        </div>
      )}
      <OfficialInfo plan={plan} lang={lang} />
      {plan.notes.length > 0 && (
        <div className="notes">
          {plan.notes.map((n, i) => <p key={i}><span className="tag">{t(lang, 'verify')}</span> {n}</p>)}
        </div>
      )}
      <div className="row">
        <button className="btn ghost" onClick={speakAll}>🔊 {t(lang, 'listen')}</button>
        {onSave && (
          <button className={`btn primary ${saved ? 'done' : ''}`} onClick={onSave}>
            {saved ? t(lang, 'saved') : `⬇ ${t(lang, 'save')}`}
          </button>
        )}
      </div>
    </section>
  );
}

function Stuck({ lang, saved, needLift, travellingLate }: { lang: Lang; saved: Plan | null; needLift: boolean; travellingLate: boolean }) {
  const [q, setQ] = useState('');
  const [ans, setAns] = useState<{ text: string; warning?: string; fallback?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  const listen = () => {
    if (!SR) return;
    const r = new SR();
    r.lang = LANGS.find((l) => l.id === lang)!.speech;
    r.interimResults = false;
    r.onresult = (e: any) => setQ(e.results[0][0].transcript);
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    setListening(true);
    r.start();
  };

  const ask = async () => {
    if (!q.trim()) return;
    setBusy(true); setAns(null);
    const fb = () => setAns({ text: offlineFallback(lang, saved?.changeAtCivilCourt ?? true), fallback: true });
    if (!navigator.onLine) { fb(); setBusy(false); return; }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 11000);
      const res = await fetch('/api/guide', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ text: q, lang, needLift, travellingLate, plan: saved ? { fromId: saved.fromId, toId: saved.toId } : null }),
      });
      clearTimeout(timer);
      const j = await res.json();
      if (j && j.spokenReply) {
        setAns({ text: j.spokenReply, warning: j.warning, fallback: !!j.fallback });
        speak(j.spokenReply, lang);
      } else fb();
    } catch { fb(); }
    setBusy(false);
  };

  return (
    <section className="card">
      <p className="muted">{t(lang, 'stuckHint')}</p>
      <textarea value={q} onChange={(e) => setQ(e.target.value)} rows={3} placeholder="…" />
      <div className="row">
        {SR && <button className={`btn ghost ${listening ? 'live' : ''}`} onClick={listen}>🎤 {t(lang, 'speak')}</button>}
        <button className="btn primary" onClick={ask} disabled={busy}>{busy ? t(lang, 'thinking') : t(lang, 'send')}</button>
      </div>
      {ans && (
        <div className="answer">
          {ans.fallback && <p className="tag off">{t(lang, 'fallbackNote')}</p>}
          <p>{ans.text}</p>
          {ans.warning && <p className="warn-inline">⚠ {ans.warning}</p>}
          <button className="btn ghost" onClick={() => speak(ans.text, lang)}>🔊 {t(lang, 'listen')}</button>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('pls:lang') as Lang) || 'mr');
  const [tab, setTab] = useState<Tab>(() => (loadSaved() && !navigator.onLine ? 'saved' : 'plan'));
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [shown, setShown] = useState<{ from: string; to: string } | null>(null);
  const [saved, setSaved] = useState<Plan | null>(loadSaved);
  const [online, setOnline] = useState(navigator.onLine);
  const [needLift, setNeedLift] = useState(false);
  const [travellingLate, setTravellingLate] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const showLate = travellingLate || isLateEvening(now);

  useEffect(() => { localStorage.setItem('pls:lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    addEventListener('online', on); addEventListener('offline', off);
    return () => { removeEventListener('online', on); removeEventListener('offline', off); };
  }, []);

  const plan = useMemo(() => (shown ? makePlan(shown.from, shown.to, lang, { needLift }) : null), [shown, lang, needLift]);
  // Saved plan re-rendered in current language from stored station ids (works offline: pure local logic).
  const savedView = useMemo(() => (saved ? makePlan(saved.fromId, saved.toId, lang, { needLift }) : null), [saved, lang, needLift]);
  const isSaved = !!(plan && saved && saved.fromId === plan.fromId && saved.toId === plan.toId && !!saved.needLift === needLift);

  const save = () => {
    if (!plan) return;
    const p = { ...plan, needLift, travellingLate, savedAt: new Date().toISOString() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(p));
    setSaved(p);
  };

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <span className="logo">🚇</span>
          <div>
            <h1>PinkLine Saathi</h1>
            <p className="sub">पिंक लाइन साथी · Pune Metro Line 3</p>
          </div>
          <span className={`net ${online ? 'on' : 'off'}`}>{online ? t(lang, 'online') : t(lang, 'offline')}</span>
        </div>
        <div className="langs" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l.id} className={lang === l.id ? 'active' : ''} onClick={() => setLang(l.id)}>{l.label}</button>
          ))}
        </div>
      </header>

      <nav className="tabs">
        {(['plan', 'saved', 'stuck'] as Tab[]).map((k) => (
          <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>
            {k === 'plan' ? '🧭 ' : k === 'saved' ? '💾 ' : '🆘 '}{t(lang, k === 'plan' ? 'tabPlan' : k === 'saved' ? 'tabSaved' : 'tabStuck')}
            {k === 'saved' && saved ? ' •' : ''}
          </button>
        ))}
      </nav>

      <main>
        {tab === 'plan' && (
          <>
            <p className="tagline">{t(lang, 'tagline')}</p>
            <p className="story">{t(lang, 'story')}</p>
            <section className="card">
              <StationSelect label={t(lang, 'from')} value={from} onChange={setFrom} lang={lang} />
              <button className="swap" onClick={() => { setFrom(to); setTo(from); }} aria-label={t(lang, 'swap')}>⇅</button>
              <StationSelect label={t(lang, 'to')} value={to} onChange={setTo} lang={lang} />
              <div className="toggles">
                <Toggle on={needLift} onChange={setNeedLift} label={`♿ ${t(lang, 'liftToggle')}`} hint={t(lang, 'liftHint')} />
                <Toggle on={travellingLate} onChange={setTravellingLate} label={`🌙 ${t(lang, 'lateToggle')}`} hint={t(lang, 'lateHint')} />
              </div>
              <button className="btn primary big" disabled={!from || !to} onClick={() => setShown({ from, to })}>{t(lang, 'go')}</button>
            </section>
            {plan && <PlanCard plan={plan} lang={lang} onSave={save} saved={isSaved} needLift={needLift} onNeedLift={setNeedLift} travellingLate={travellingLate} onTravellingLate={setTravellingLate} showLate={showLate} now={now} />}
          </>
        )}
        {tab === 'saved' && (
          savedView ? (
            <>
              <div className="badge-offline">📱 {t(lang, 'savedBadge')}</div>
              <PlanCard plan={savedView} lang={lang} needLift={needLift} onNeedLift={setNeedLift} travellingLate={travellingLate} onTravellingLate={setTravellingLate} showLate={showLate} now={now} />
              <p className="small muted">{t(lang, 'savedAt')}: {saved?.savedAt ? new Date(saved.savedAt).toLocaleString('en-IN') : ''}</p>
              <button className="btn ghost" onClick={() => { localStorage.removeItem(SAVE_KEY); setSaved(null); }}>🗑 {t(lang, 'clear')}</button>
            </>
          ) : <section className="card"><p>{t(lang, 'noSaved')}</p></section>
        )}
        {tab === 'stuck' && <Stuck lang={lang} saved={saved} needLift={needLift} travellingLate={travellingLate} />}
      </main>

      <footer>
        <p>{t(lang, 'limits')}</p>
        <p>Built at Build with Gemini: Pune Metro Edition (GDG Pune) · Gemini API · Cloud Run · <a href="https://github.com/Ramesh0708/pinkline-saathi">GitHub</a></p>
      </footer>
    </div>
  );
}
