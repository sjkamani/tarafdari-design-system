import React, { useEffect, useMemo, useRef, useState } from "react";
import { competitions, formatDay, getFixtures, kickoffTime, shiftDay, tehranDay } from "./data.js";
import "./styles.css";
import {createRoot} from "react-dom/client";
import {installShell} from "./shell.js";

const statusNames = { live: "زنده", scheduled: "شروع نشده", finished: "پایان بازی", cancelled: "لغو شده" };
const persianParts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  timeZone: "Asia/Tehran", year: "numeric", month: "numeric", day: "numeric"
});
const persianLabel = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: "Asia/Tehran", month: "long", year: "numeric"
});
const numberFa = new Intl.NumberFormat("fa-IR");
function parts(day) {
  const p = persianParts.formatToParts(new Date(day + "T12:00:00Z"));
  const get = type => Number(p.find(x => x.type === type).value);
  return { year: get("year"), month: get("month"), day: get("day") };
}
function monthStart(day) { return shiftDay(day, 1 - parts(day).day); }
function monthStep(day, delta) {
  const start = monthStart(day);
  return monthStart(shiftDay(start, delta > 0 ? 32 : -1));
}
function Arrow({ direction }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={direction === "right" ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Calendar({ selected, onSelect, onClose }) {
  const [month, setMonth] = useState(() => monthStart(selected));
  const root = useRef(null);
  useEffect(() => {
    const close = e => { if (!root.current?.contains(e.target)) onClose(); };
    const escape = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, [onClose]);
  const days = [];
  for (let i = 0; i < 32; i++) {
    const day = shiftDay(month, i);
    if (i && parts(day).day === 1) break;
    days.push(day);
  }
  const offset = (new Date(month + "T12:00:00Z").getUTCDay() + 1) % 7;
  return <div ref={root} className="calendar" role="dialog" aria-label="انتخاب تاریخ شمسی">
    <div className="calendar-head">
      <button className="icon-btn" onClick={() => setMonth(monthStep(month, -1))} aria-label="ماه قبل"><Arrow direction="right" /></button>
      <strong>{persianLabel.format(new Date(month + "T12:00:00Z"))}</strong>
      <button className="icon-btn" onClick={() => setMonth(monthStep(month, 1))} aria-label="ماه بعد"><Arrow direction="left" /></button>
    </div>
    <div className="calendar-grid">
      {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((n, i) => <span className="weekday" key={i}>{n}</span>)}
      {Array.from({ length: offset }, (_, i) => <span key={"blank" + i} />)}
      {days.map(day => <button key={day} className={day === selected ? "chosen" : ""} onClick={() => onSelect(day)}>{numberFa.format(parts(day).day)}</button>)}
    </div>
  </div>;
}
function Crest({ team }) {
  return <span className="crest" aria-hidden="true" style={{ "--crest": team.color }}>
    <svg viewBox="0 0 32 36"><path d="M16 2 29 7v12c0 7-7 12-13 15C10 31 3 26 3 19V7Z" fill="var(--crest)" stroke="currentColor" strokeWidth="1.5" /><path d="M7 10 16 6l9 4" fill="none" stroke="white" strokeOpacity=".7" strokeWidth="1.5" /></svg>
    <b>{team.initial}</b>
  </span>;
}
function MatchCard({ match, competition }) {
  const scored = match.homeScore !== null && match.awayScore !== null;
  return <article className="match-card" aria-label={match.home.name + " و " + match.away.name}>
    <div className="match-meta">
      <span>{competition}</span>
      <span className={"status " + (match.status === "live" ? "is-live" : "")}>
        {statusNames[match.status]}
        {match.status === "scheduled" && <><span aria-hidden="true">•</span><time dateTime={match.kickoff}>{kickoffTime(match.kickoff)}</time></>}
      </span>
    </div>
    <div className="teams">
      <div className="team home"><bdi>{match.home.name}</bdi><Crest team={match.home} /></div>
      <div className="score" dir="ltr" aria-label={scored ? `${match.home.name} ${match.homeScore}، ${match.away.name} ${match.awayScore}` : "نتیجه مشخص نیست"}>
        {scored ? <><bdi>{numberFa.format(match.awayScore)}</bdi><span>–</span><bdi>{numberFa.format(match.homeScore)}</bdi></> : "—"}
      </div>
      <div className="team away"><Crest team={match.away} /><bdi>{match.away.name}</bdi></div>
    </div>
  </article>;
}
export default function App() {
  const today = tehranDay();
  const [day, setDay] = useState(today);
  const [onlyLive, setOnlyLive] = useState(false);
  const [calendar, setCalendar] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  useEffect(() => installShell(() => setDark(d => !d)), []);
  const [updated, setUpdated] = useState(() => new Date());
  const [loading, setLoading] = useState(false);
  const demo = new URLSearchParams(location.search).get("demo");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    const refresh = () => { if (document.visibilityState === "visible" && !demo) setUpdated(new Date()); };
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", refresh); };
  }, [demo]);
  const navigate = (nextDay, live) => {
    setCalendar(false); setLoading(true);
    setDay(nextDay); setOnlyLive(live);
    window.setTimeout(() => { setUpdated(new Date()); setLoading(false); }, 180);
  };
  const matches = useMemo(() => {
    if (demo === "empty") return [];
    const list = getFixtures(onlyLive ? today : day, today);
    return onlyLive ? list.filter(m => m.status === "live") : list;
  }, [day, today, onlyLive, demo]);
  const retry = () => { setLoading(true); window.setTimeout(() => { setUpdated(new Date()); setLoading(false); }, 300); };
  return <>
    <main className="live-main">
      <div className="live-content">
        <h1 className="section-title">نتایج زنده</h1>
        <div className="date-bar">
          <button className="icon-btn" onClick={() => navigate(shiftDay(day, -1), false)} aria-label="روز قبل"><Arrow direction="right" /></button>
          <div className="date-wrap">
            <button className="date-label" onClick={() => setCalendar(!calendar)} aria-haspopup="dialog" aria-expanded={calendar}>{formatDay(day, today)}</button>
            {calendar && <Calendar selected={day} onSelect={d => navigate(d, false)} onClose={() => setCalendar(false)} />}
          </div>
          <button className="icon-btn" onClick={() => navigate(shiftDay(day, 1), false)} aria-label="روز بعد"><Arrow direction="left" /></button>
        </div>
        <div className="filters" role="group" aria-label="فیلتر بازی‌ها">
          <button className={!onlyLive ? "active" : ""} aria-pressed={!onlyLive} onClick={() => navigate(day, false)}>همه بازی‌ها</button>
          <button className={onlyLive ? "active" : ""} aria-pressed={onlyLive} onClick={() => navigate(day, true)}>زنده</button>
        </div>
        {loading || demo === "loading" ? <div className="panel" role="status"><h2>در حال دریافت نتایج</h2><p>لطفاً کمی صبر کنید.</p></div> :
          demo === "error" ? <div className="panel" role="alert"><h2>دریافت نتایج ممکن نشد</h2><p>لطفاً دوباره تلاش کنید.</p><button className="retry" onClick={() => { history.replaceState(null, "", location.pathname); location.reload(); }}>تلاش دوباره</button></div> :
          <>
            {demo === "stale" && <div className="panel" role="status"><h2>نتایج به‌روز نیستند</h2><p>آخرین دریافت: {kickoffTime(updated.toISOString())}</p><button className="retry" onClick={() => { history.replaceState(null, "", location.pathname); retry(); }}>تلاش دوباره</button></div>}
            {!matches.length ? <div className="panel" role="status"><h2>{onlyLive ? "مسابقه زنده‌ای وجود ندارد" : "مسابقه‌ای پیدا نشد"}</h2><p>{onlyLive ? "در این لحظه هیچ مسابقه‌ای در جریان نیست." : "برای این روز مسابقه‌ای ثبت نشده است."}</p></div> :
              competitions.map(comp => {
                const group = matches.filter(m => m.competition === comp.slug);
                return group.length > 0 && <section className="competition" key={comp.slug} aria-label={comp.name}>
                  <h2 className="group-title">{comp.name}</h2>
                  <div className="match-grid">{group.map(m => <MatchCard key={m.id} match={m} competition={comp.name} />)}</div>
                </section>;
              })}
          </>}
      </div>
    </main>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
