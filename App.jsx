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

// Design previews: /?page=home and /?page=news. Static editorial snapshot.
const editorialCSS = `

.td-nav{flex-wrap:wrap;gap:6px 15px;line-height:2}
.td-nav a{white-space:nowrap}
.td-nav a[aria-current]{border-bottom:2px solid currentColor}
.td-preview .td-row{display:flex;align-items:center;gap:14px;padding:14px 0;border-top:1px solid var(--line);font-size:15px;overflow-wrap:anywhere}
.td-preview .td-row img{width:32%;max-width:180px;flex:none;border-radius:9px}
.td-row small{display:block;color:var(--accent);margin-top:5px}
.td-preview input,.td-preview button{font:inherit;border:1px solid var(--line);border-radius:12px;padding:8px 14px;background:var(--paper);color:var(--ink);margin:8px 0;box-sizing:border-box}
.td-preview input{width:100%;display:block}
.td-preview button{cursor:pointer;margin-inline-end:6px;font-size:14px}
.td-preview button[aria-pressed=true],.td-preview button:hover{background:#c05800;color:white}
.td-auth{max-width:420px;margin:30px auto}
.td-auth label{display:block;margin-top:16px}
@media(max-width:480px){.td-preview .td-row{font-size:13px;gap:9px}.td-preview .td-row img{aspect-ratio:1}.td-nav{font-size:13px}}

.td-preview{--paper:#fff;--line:#e4e6eb;--ink:#202532;--accent:#1162bc;color:var(--ink);max-width:1160px;margin:auto;padding:16px 14px 96px;line-height:1.9}
.dark .td-preview{--paper:#20252d;--line:#39414e;--ink:#f3f5fa;--accent:#83baff}
.td-preview a{color:inherit;text-decoration:none}
.td-preview a:hover,.td-preview [aria-current=page]{color:var(--accent)}
.td-nav{display:flex;gap:20px;align-items:center;font-size:14px;font-weight:700;margin-bottom:14px}
.td-columns{display:grid;grid-template-columns:minmax(0,2fr) minmax(270px,1fr);gap:16px;align-items:start}
.td-card{background:var(--paper);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.td-preview img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:var(--line)}
.td-preview h1{font-size:clamp(20px,2vw,28px);font-weight:900;line-height:1.65;margin:12px 0}
.td-preview h2{font-size:18px;font-weight:800;margin:16px 0 8px}
.td-pad{padding:16px}
.td-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.td-grid strong{display:block;padding:12px;font-size:14px}
.td-list>a{display:block;border-top:1px solid var(--line);padding:11px 0;font-size:14px}
.td-preview .td-list h2{margin-top:0}
.td-copy{font-size:16px;line-height:2.2}
.td-copy p,.td-copy blockquote{margin:16px 0}
.td-copy blockquote{border-inline-start:4px solid var(--accent);padding:10px 16px;background:color-mix(in srgb,var(--accent) 7%,transparent)}
.td-meta{font-size:13px;opacity:.78}
@media(max-width:767px){.td-columns{grid-template-columns:100%}.td-preview{padding-inline:10px}.td-grid strong{padding:9px;font-size:13px}.td-nav{gap:14px}}
@media(max-width:359px){.td-grid{grid-template-columns:100%}}

#root>.td-nav{max-width:1224px;margin:12px auto;padding:16px;background:var(--surface);justify-content:center}
#root>.td-nav a{color:var(--text)}
.section-title{line-height:24px;font-weight:700}
.live-main:not([data-page=live]){padding:0}
.live-main .td-preview{max-width:1240px;padding:20px 8px 40px;--paper:var(--surface);--line:var(--border);--ink:var(--text);--accent:#ff8300}
.td-columns>*{min-width:0}
.td-feature{position:relative;overflow:hidden;border-radius:12px;background:#252931;color:white}
.td-feature a img{height:500px;object-fit:cover;background:transparent}
.td-feature a h1{position:absolute;bottom:0;right:0;left:0;padding:16px;margin:0;font:700 18px/28px IRANSansX,sans-serif;background:#000a;color:white}
.td-feature>div{position:absolute;top:10px;left:12px;display:flex;direction:rtl}
.td-feature>div button{margin:0;padding:6px;border:0;background:none}
.td-feature>div button:before{content:"";display:block;width:8px;height:8px;border-radius:8px;background:#fff;box-shadow:0 0 4px #0006}
.td-feature>div button[aria-pressed=true]:before{background:#ff8300}
[data-page=news] .td-preview{padding-top:24px}
[data-page=news] .td-columns{grid-template-columns:minmax(0,812px) minmax(260px,1fr)}
[data-page=news] article{border:0}
[data-page=news] article img{margin:26px 0 20px;border-radius:10px}
[data-page=news] article h1{font-size:20px;line-height:28px;font-weight:700;margin:0}
[data-page=news] .td-copy{padding-top:0}
.td-preview.topic,[data-page=archive] .td-preview{padding-top:12px}
.topic .td-columns,[data-page=archive] .td-columns{display:block}
.topic aside,[data-page=archive] aside{display:none}
.topic section.td-card,[data-page=archive] section.td-card{padding:0;border:0;background:none}
.crumb{height:42px;font-size:14px}
.topic h1{font-size:36px;font-weight:700;line-height:40px;margin:0 0 8px}
.topic section>p{font-size:13px;height:41px}
.topic section>button{margin:0 0 10px 8px;padding:3px 14px;line-height:26px}
.topic .td-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.topic .td-row{background:var(--paper);border:1px solid var(--line);border-radius:14px;overflow:hidden;padding:16px;align-items:start}
.topic .td-row img{width:160px;height:96px}
.topic .td-row:first-child{grid-column:1/-1;padding:0;align-items:center;font-size:22px}
.topic .td-row:first-child span{padding:24px}
.topic .td-row:first-child img{width:384px;max-width:100%;height:288px;border-radius:0}
.td-row small{color:var(--muted);font-size:12px}
[data-page=archive] .td-preview{padding:20px 16px}
[data-page=archive] h1{font-size:16px;font-weight:400;line-height:24px;margin:0 0 12px}
[data-page=archive] .td-items{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 8px;background:var(--surface);padding:4px 16px;border-radius:12px}
[data-page=archive] .td-row{padding:12px 0;border:none;align-items:start;gap:8px;font-size:14px;line-height:20px}
[data-page=archive] .td-row strong{font-weight:400}
[data-page=archive] .td-row img{width:144px;height:96px}
.td-cover{display:flex;flex-wrap:wrap;gap:18px;align-items:end;min-height:220px;padding:18px;background:linear-gradient(155deg,#303e54,#19222e);color:white;border-radius:12px}
.td-cover strong{width:100%;font-size:24px}
[data-page=music] .td-row img{width:140px;height:100px}
[data-page=users] section>h1{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
[data-page=users] .td-row{flex-direction:column-reverse;align-items:start;font-size:18px}
[data-page=users] .td-row img{width:100%;max-width:none;aspect-ratio:16/9}
@media(max-width:767px){
 .td-preview .td-columns{display:block}
 .td-columns aside{margin-top:16px}
 [data-page=home] .td-preview{padding-inline:12px}
 .td-feature a h1{font-size:16px;line-height:24px}
 [data-page=news] .td-preview{padding-top:53px}
 .topic h1{font-size:24px;line-height:32px}
 .topic section>button{margin-bottom:20px}
 .topic .td-items,[data-page=archive] .td-items{grid-template-columns:1fr}
 .topic .td-row img{width:112px;height:80px}
 .topic .td-row:first-child{display:block;font-size:18px}
 .topic .td-row:first-child img{width:100%;height:208px}
 .topic .td-row:first-child span{display:block;padding:18px}
 [data-page=archive] .td-preview{padding-inline:16px}
 [data-page=archive] .td-items{padding-inline:8px}
 [data-page=music] .td-row{display:block}
 [data-page=music] .td-row img{width:100%;height:208px;max-width:none}
 [data-page=music] section{padding:8px}
 [data-page=users] .td-preview{padding-top:10px}
}

.td-stats{display:grid;gap:14px;margin:18px 0;padding:16px;background:var(--page);border-radius:12px}
.td-cover{min-height:278px;gap:14px;font-size:14px}
.td-cover strong{font-size:16px}
[data-page=music] h1{font-size:18px;line-height:24px}
[data-page=profile] h1{font-size:16px}
[data-page=users] aside img{border-radius:8px}
[data-page=users] aside h2{margin:0;font-size:16px}
@media(min-width:1000px){
 [data-page=users] .td-columns{grid-template-columns:1fr 300px}
 [data-page=music] .td-cover{min-height:232px}
}
@media(min-width:768px) and (max-width:970px){
 .topic .td-row img{width:112px;height:80px}
 .topic .td-row:first-child img{width:42%}
}
@media(max-width:767px){
 .td-cover{min-height:292px}
 [data-page=users] aside{display:none}
}

[data-page=auth].live-main{min-height:0}
[data-page=auth] .td-preview{padding:72px 8px 96px}
.access{text-align:center;font-size:14px;line-height:24px}
.access .td-auth{max-width:400px;margin:0 auto 20px;background:var(--surface);border-radius:16px;padding:20px 32px 32px;box-shadow:0 12px 32px #1a140d24}
.access-mark{display:flex;align-items:flex-end;justify-content:center;gap:4px;height:58px}
.access .td-auth h1{font-size:20px;line-height:32px;font-weight:700;margin:24px 0 8px}
.access .td-auth label{display:block;text-align:right;font-size:14px;font-weight:500;line-height:22px;margin-top:24px}
.access-field{display:flex;align-items:center;gap:8px;margin-top:8px;padding:0 12px;height:40px;border:1px solid var(--border);border-radius:12px}
.access-field input{padding:0;margin:0;min-width:0;flex:1;background:none;border:none}
.access .td-auth button{display:block;width:100%;height:48px;color:white;background:#c05800;border:0;margin:24px 0;font-weight:500}
.access .terms{font-size:12px;line-height:18px;color:var(--muted)}
@media(max-width:767px){[data-page=auth] .td-preview{padding-top:72px}}

.kit-top,.kit-type,.kit-links{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.kit-top h1{font-size:21px}
.kit-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:12px}
.kit-grid h2{margin-top:0;font-size:16px}
.kit-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;font-size:13px}
.kit-colors i{display:block;height:50px;border:1px solid var(--border);border-radius:8px}
.kit code{display:block;font:12px monospace;color:var(--muted)}
.kit-type{padding:5px 0}
.kit button:disabled{opacity:.5;pointer-events:none}
.kit .icon-btn{display:grid;place-items:center;padding:0;width:40px;height:40px}
.kit-links{font-size:13px;margin-top:16px}
.kit .match-card{--accent:#b65d00}
.dark .kit .match-card{--accent:#ff9b38}
.td-preview.topic .td-items{display:block}
.topic .td-row:not(:first-child){border:0;border-bottom:1px solid var(--line);border-radius:0;font-size:16px;line-height:24px;min-height:129px}
.topic .td-row:nth-child(2){margin-top:16px;border-radius:12px 12px 0 0}
.topic .td-row:first-child{font-size:20px;line-height:28px;gap:0}
.topic .td-row small{margin-top:14px;line-height:20px}
[data-page=news] .td-copy p{font-size:15px;line-height:30px}
[data-page=news] .td-copy p:first-child{font-size:16px;line-height:24px}
[data-page=news] .td-copy h2{font-size:28px;line-height:2;font-weight:700}
[data-page=news] .td-copy blockquote{font-size:16px;line-height:32px}
[data-page=archive] .td-row{line-height:20px}
[data-page=home] .td-grid{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory}
[data-page=home] .td-grid a{flex:0 0 145px;scroll-snap-align:start}
[data-page=home] .td-grid strong{font-size:12px;line-height:20px;padding:8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.live-main .member{padding-top:12px}
.member-banner{height:256px;background:linear-gradient(120deg,#323b4c,#1c2330);border-radius:8px}
.member-bar{display:flex;align-items:center;gap:18px;height:56px;font-size:14px}
.member-bar h1{font-size:16px;margin:0}
.member-bar button{padding:4px 10px}
.member-bar [aria-current]{color:var(--accent);border-bottom:2px solid}
.member-grid{display:grid;grid-template-columns:303px minmax(0,1fr);gap:12px;margin-top:12px;align-items:start}
.member h3,.member summary{font-size:16px;font-weight:700;padding:12px 16px;line-height:32px;cursor:pointer}
.member aside>*{margin-bottom:12px}
.member dl{display:grid;grid-template-columns:auto auto;gap:10px;padding:20px 16px;font-size:14px;line-height:24px}
.member dd{text-align:left}
.member .td-list a{padding:12px 16px;display:block;font-size:14px;border-top:1px solid var(--line)}
.member .td-row{padding:8px 16px;align-items:start;font-size:14px}
.member .td-row img{width:140px;height:100px;border-radius:8px}
.member .td-row span{padding-top:8px}
@media(max-width:767px){
 .kit-grid,.member-grid{display:block}
 .kit-grid section{margin-bottom:12px}
 .kit code{font-size:10px}
 .member-bar{gap:10px;overflow:auto;white-space:nowrap}
 .member-bar button{font-size:12px}
 .member .td-row img{width:100%;height:208px}
 .member .td-row{padding:8px}
 .member .td-row span{display:block}
 .topic .td-row:not(:first-child){font-size:14px;min-height:112px}
 .topic .td-row:first-child{font-size:18px}
 [data-page=news] .td-copy h2{font-size:21px;line-height:1.75}
}

[data-page=users] .td-columns>section{padding:0;border:none;background:none}
.user-card{padding:12px 16px;margin-bottom:16px}
.user-card>div{display:flex;align-items:center;gap:14px;font-size:14px}
.user-card button{padding:3px 8px}
.user-card strong{display:block;font-size:18px;line-height:28px;margin:12px 0}
.user-card img{border-radius:8px;aspect-ratio:4/3}
@media(min-width:1000px){[data-page=users] .td-columns{grid-template-columns: minmax(0,576px) 300px;justify-content:center}}
@media(max-width:767px){
 [data-page=music] .member-grid{display:flex;flex-direction:column-reverse;align-items:stretch}
 [data-page=music] .member-grid>section{margin-top:24px}
 [data-page=profile] .member-grid{margin-top:116px}
 [data-page=home] .td-grid{display:none}
 .topic .td-row:first-child{font-size:20px;line-height:28px}
 .topic .td-row:not(:first-child){font-size:16px;line-height:24px}
}
.chip-line{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;max-width:100%;padding-block:2px}
.td-preview .chip-line button{flex:none;padding:7px 12px;line-height:20px;border-radius:99px;margin:0 0 4px;font-weight:500}
.td-preview .chip-line button[aria-pressed=false]:not(:hover){background:var(--page);border-color:transparent}
@media(max-width:767px){.topic .chip-line{margin-bottom:10px}}

.front-layout{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.front-layout>*{min-width:0}
.front-layout>section:first-child{grid-column:span 2;min-height:656px;padding:4px}
[data-page=home] .td-preview{padding:16px 8px}
[data-page=home] .td-grid{margin-top:8px}
[data-page=home] .td-grid img{height:74px}
[data-page=home] .td-grid strong{line-height:20px;padding:4px;-webkit-line-clamp:2}
.stream{background:var(--surface);border-radius:3px;overflow:hidden;min-width:0;display:flex;flex-direction:column}
.stream>h2{display:flex;align-items:center;justify-content:space-between;margin:0;padding:0 8px;color:white;background:#505f79;min-height:48px;font-size:16px;font-weight:400}
.dark .stream>h2{background:#12161e}
.stream select{font:inherit;font-size:13px;border:1px solid #ffffff88;border-radius:6px;padding:3px 8px;max-width:48%}
.stream option{background:var(--surface);color:var(--text)}
.stream-body{height:536px;overflow:auto;scrollbar-width:thin;padding-inline:8px;flex:auto}
.stream-body>a{display:block;font-size:14px;line-height:22px;border-bottom:1px solid var(--border);padding:9px 0}
.stream-foot{text-align:center;font-size:14px;padding:10px;height:48px}
.stream-body>a:hover,.stream-foot:hover,.tagline a:hover{color:var(--accent)}
.ad-space{display:grid;place-items:center;min-height:200px;background:var(--surface);border:1px dashed var(--border);font-size:12px;color:var(--muted)}
.ad-space.tall{min-height:632px}
.ad-space.inline-ad{min-height:527px}
.ad-space.web{min-height:320px}
.news-side{display:grid;gap:16px}
.news-side>.stream:not(:last-child),.front-layout>.stream:last-child{min-height:641px}
[data-page=news] .td-columns{gap:12px;grid-template-columns:minmax(0,812px) minmax(260px,400px)}
[data-page=news] article.td-card{border-radius:0}
.tagline{margin:12px 0;background:var(--surface);padding:12px 16px;min-height:92px;font-size:14px}
.tagline>div{display:flex;gap:8px;overflow:auto;white-space:nowrap;margin-top:6px}
.tagline a{padding:4px 12px;border-radius:16px;background:var(--page)}
.discussion{margin-top:48px;scroll-margin-top:80px}
.discussion form,.comment{padding:16px}
.discussion textarea{width:100%;min-height:96px;border:1px solid var(--border);border-radius:10px;background:var(--page);padding:12px;resize:vertical}
.discussion form div,.comment header{display:flex;align-items:center;justify-content:space-between;font-size:14px}
.discussion form button{background:#c05800;color:white;margin:0}
.discussion button:disabled{opacity:.55;cursor:default}
.comment{border-top:1px solid var(--border);min-height:150px;overflow-wrap:anywhere}
.comment p{font-size:15px;margin-block:12px;white-space:pre-wrap}
.comment button{border:0;font-size:13px;color:var(--muted);padding:0;margin:0}
@media(max-width:767px){
.front-layout{display:flex;flex-direction:column}
.front-layout>section:first-child{min-height:536px}
.front-layout>.stream:nth-child(2){min-height:641px}
.stream-body{flex:none}
.stream-foot{margin-top:auto}
.news-side{margin-top:16px}
.ad-space.inline-ad{display:none}
.tagline{min-height:88px;padding:10px}
.comment{min-height:168px}
}

.byline,.author-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;line-height:20px;color:var(--muted)}
.byline{margin:8px 0 16px}
.author-row{height:40px}
.news-lead{padding:16px;border:2px dashed #aeaeae;margin-top:24px;font-size:16px;line-height:24px;text-align:justify}
.ad-space.in-story{height:90px;min-height:0;margin:16px 0 8px}
[data-page=news] .td-copy>:is(p,p:first-child,h2,blockquote){margin:0}
[data-page=news] .td-copy>p:first-child{font-size:15px;line-height:30px}
[data-page=news] .td-copy>blockquote{padding:32px 32px 24px;border-right:10px solid #d0d0d0;background:#f7f7f7;line-height:32px}
.dark [data-page=news] .td-copy>blockquote{background:var(--page);border-color:var(--border)}
[data-page=news] .td-copy{padding-bottom:32px}
.news-side .ad-space.web{min-height:1109px}
@media(max-width:767px){
 .byline{font-size:12px}
 .comment{min-height:175px}
 .news-side .ad-space.web{min-height:300px}
}
[data-page=news] .td-copy{padding-bottom:16px}
[data-page=news] .td-copy:after{content:"";display:block;margin:32px 0;border-top:1px solid var(--border)}
[data-page=news] .td-copy h2{font-size:28px;line-height:56px}
@media(max-width:767px){
 .byline{font-size:13px;line-height:20px;gap:12px}
 .byline time{width:100%;order:3}
 .author-row{height:80px;flex-direction:column;align-items:start;justify-content:space-around}
 .in-story{display:none}
 .discussion{margin-top:60px}
}
`;


const sections = {home:"خانه",news:"صفحه خبر",live:"نتایج زنده",archive:"آرشیو اخبار",team:"بارسلونا",player:"لامین یامال",users:"کاربران",profile:"پروفایل",video:"ویدئو",music:"موسیقی",search:"جست‌وجو",auth:"ورود",gallery:"گالری اجزا"};
// Public samples captured Dec 15, 2026. Media and full posts open on Tarafdari.
const feeds = {
  "archive": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/0212f128-5ff9-4092-9aa7-fc823d141c19.webp",
      "title": "جرارد لوپز از اغراق بازیکنان رئال مادرید در برخوردها انتقاد کرد",
      "url": "https://www.tarafdari.com/node/2737936"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9596cc1e-2ad1-43f4-9d56-104512817cb2.webp",
      "title": "گری نویل: پرونده مالی منچسترسیتی حتماً روی بازیکنان اثر گذاشته است",
      "url": "https://www.tarafdari.com/node/2737935"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9ed4327b-ea01-488e-8ded-601e68aff705.webp",
      "title": "زائر امری در پی فتح جام بین‌قاره‌ای با پاری‌سن‌ژرمن: می‌خواهیم به تاریخ‌سازی ادامه دهیم",
      "url": "https://www.tarafdari.com/node/2737934"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/2bbf3630-75b4-4f29-864b-f6edc51a4a2e.webp",
      "title": "بن‌بست مالکیت، مالاگا را با احتمال انحلال دوباره روبه‌رو کرده است",
      "url": "https://www.tarafdari.com/node/2737933"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/efbe02dd-905a-491a-ac2f-7fc9aa7855b1.webp",
      "title": "فناوری تغییر رنگ برای کاربردهای ورزشی وارد مرحله تجاری‌سازی شد",
      "url": "https://www.tarafdari.com/node/2737932"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/600f4c78-3bbf-4811-8c3f-350364faa3ca.webp",
      "title": "جایگاه اسپالتی در یوونتوس پس از شکست مقابل مونزا دوباره زیر سوال رفت",
      "url": "https://www.tarafdari.com/node/2737931"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/f6544658-7d05-43d1-b325-234ab455f4e1.webp",
      "title": "اگر برونو فرناندز جدا شود، می‌خواهد با جام برود",
      "url": "https://www.tarafdari.com/node/2737930"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/267d3d30-412f-4885-ab94-2537e8917e03.webp",
      "title": "لئوتا پس از امتناع الگری از مصاحبه: احترام باید متقابل باشد",
      "url": "https://www.tarafdari.com/node/2737929"
    }
  ],
  "team": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/09/23/eae6a395-8c2e-4ce8-bfad-1474d1cfbb7f.webp",
      "title": "عبور بارسلونا از مرز یک میلیارد یورو؛ چرا این باشگاه همچنان زیان‌ده است؟",
      "url": "https://www.tarafdari.com/node/2728361",
      "meta": "واحد غیر مرکزی خبر · 3 ماه پیش · ۲٬۱۵۶ بازدید · ۲۶ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/09/23/7b9280e2-1cda-4e5c-91c8-6a46c8f61503.webp",
      "title": "یامال: سه قهرمانی پیاپی اروپا و شش توپ طلا می‌خواهم؛ نمی‌خواهم از مسی و پله بهتر شوم",
      "url": "https://www.tarafdari.com/node/2728330",
      "meta": "امیررضا حجت‌پور · 3 ماه پیش · ۲٬۶۱۳ بازدید · ۳۴ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/12/4b800c2f-cbe7-4976-93cd-33bb13f861d7.webp",
      "title": "برترین گل‌های سوپرکاپ اروپا با هنرنمایی لیونل مسی، کریستیانو رونالدو، فرانک ریبری و مارکو آسنسیو",
      "url": "https://www.tarafdari.com/node/2723707",
      "meta": "مصطفی وسیع سری · 4 ماه پیش · ۱٬۴۴۵ بازدید · ۲ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/3fadf86c-5ebe-4d94-afe3-6abe95f4dc4d.webp",
      "title": "با درخشش مسی، رونالدینیو و یامال؛ برترین گل‌های تاریخ بارسلونا در لیگ قهرمانان اروپا به انتخاب وبسایت یوفا",
      "url": "https://www.tarafdari.com/node/2722843",
      "meta": "مصطفی وسیع سری · 4 ماه پیش · ۱٬۶۴۸ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/5f955308-50dc-43f5-8b86-911c6c5394bc.webp",
      "title": "شرط تورس برای ماندن/ فران تورس: بارسلونا باید نشان دهد که عاشق من است!",
      "url": "https://www.tarafdari.com/node/2722748",
      "meta": "مجتبی لامع · 4 ماه پیش · ۱٬۵۳۱ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/10c4f057-d196-44db-a87d-3a355d1ed9ee.webp",
      "title": "تیری آنری: بارسلونا، موناکو یا آرسنال؟ تیم اول، دوم و سوم من آرسنال است!",
      "url": "https://www.tarafdari.com/node/2722749",
      "meta": "مجتبی لامع · 4 ماه پیش · ۱٬۹۳۱ بازدید · ۲ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/02/7c265161-c61c-4e66-ac40-fecf75353717.webp",
      "title": "مسی: خدا به من استعداد داده اما برای هدفم فداکاری‌های زیادی کردم!",
      "url": "https://www.tarafdari.com/node/2722636",
      "meta": "مجتبی لامع · 4 ماه پیش · ۲٬۱۲۸ بازدید · ۴ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/07/29/3a2733cd-e8fe-4025-bb71-ba8f35615b09.webp",
      "title": "تاتنهام علاقه‌ای به ژول کونده ندارد",
      "url": "https://www.tarafdari.com/node/2722115",
      "meta": "AliAghaAhmadi · 4 ماه پیش · ۱٬۵۸۱ بازدید · ۱ دیدگاه"
    }
  ],
  "player": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9028f858-80d2-4215-a498-8db02ca500a5.webp",
      "title": "مندس: یامال، کریستیانو رونالدوی نسل جدید است",
      "url": "https://www.tarafdari.com/node/2737905",
      "meta": "مصطفی پرتو · 12 ساعت پیش · ۴۳۳ بازدید · ۸ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/53d0a451-b2e5-4b96-95ec-11a76b38a17d.webp",
      "title": "مندس: لامین یامال تنها به یک دلیل برنده توپ طلا نشد",
      "url": "https://www.tarafdari.com/node/2737894",
      "meta": "مصطفی پرتو · 12 ساعت پیش · ۲۷۷ بازدید · ۱ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/60068599-6a0b-46cd-a2b1-602e72c611b4.webp",
      "title": "لاپورتا: بارسلونا پیشنهاد ۲۵۰ میلیون یورویی پاری‌ سن‌ ژرمن برای یامال را رد کرد",
      "url": "https://www.tarafdari.com/node/2737842",
      "meta": "مصطفی پرتو · 16 ساعت پیش · ۴۷۵ بازدید · ۱۴ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/13/eb9ec9f2-e112-4019-9636-b41b311dd8f4.webp",
      "title": "یامال: در جام جهانی بدنم در شرایطی نبود که بتوانم با صد درصد توان بازی کنم",
      "url": "https://www.tarafdari.com/node/2737582",
      "meta": "امین یزدان‌پناه · 2 روز پیش · ۲۷۳ بازدید · ۲ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/12/3c3ad6a7-c1bb-42d2-b2b2-9d1ee773a3c4.webp",
      "title": "کانتونا: یامال می‌تواند بهترین بازیکن تاریخ فوتبال شود",
      "url": "https://www.tarafdari.com/node/2737400",
      "meta": "مصطفی پرتو · 3 روز پیش · ۵۰۷ بازدید · ۴۱ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/09/30c72c21-6b88-4b59-a1d2-676f8f09b17e.webp",
      "title": "فیگو: یامال و دیومانده می‌توانند جای مسی و رونالدو را بگیرند",
      "url": "https://www.tarafdari.com/node/2737004",
      "meta": "یگانه نظری · 6 روز پیش · ۴۳۳ بازدید · ۹ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/09/f9b3559f-0627-4a33-ae2f-14cec6a3376d.webp",
      "title": "سلاح جادویی فلیک؛ دوناروما چگونه جای خالی یامال را برای بارسلونا پر کرد؟",
      "url": "https://www.tarafdari.com/node/2736889",
      "meta": "مصطفی پرتو · 6 روز پیش · ۶۹۱ بازدید · ۱۸ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/08/c54a3848-4d5a-430f-b96d-bf60f478075e.webp",
      "title": "مربی بدنساز اسپانیایی: آسیب بعدی یامال رباط صلیبی خواهد بود؛ او را بفروشید!",
      "url": "https://www.tarafdari.com/node/2736765",
      "meta": "یگانه نظری · 7 روز پیش · ۲٬۴۱۶ بازدید · ۲۶ دیدگاه"
    }
  ],
  "video": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/10/f90b852e-142a-46e6-b645-540f0ad4a7b5.webp",
      "title": "گابریل ماگالاش سخت‌ترین رقیب خود در لیگ برتر را مشخص کرد",
      "url": "https://www.tarafdari.com/node/2737058",
      "meta": "یگانه نظری · 6 روز پیش · ۲۴۳ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/11/07/9d309546-aecf-40e8-b1a3-b4ce302424e9.webp",
      "title": "لواندوفسکی: بعد از بارسلونا نمی‌توانستم خودم را در هیچ تیم دیگری در اروپا تصور کنم",
      "url": "https://www.tarafdari.com/node/2732416",
      "meta": "یگانه نظری · یک ماه پیش · ۷۱۹ بازدید · ۶ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/b892b4e1-a5f1-43a5-8765-5f9858b55ffc.webp",
      "title": "کل کل دیومانده و گولر پس از پایان دیدار مقابل لایپزیش رسانه‌ای شد!",
      "url": "https://www.tarafdari.com/node/2731253",
      "meta": "مجتبی لامع · 2 ماه پیش · ۱٬۴۴۷ بازدید · ۲ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/24109189-6670-434b-9a52-c8a13005c226.webp",
      "title": "خلاصه بازی بورنموث 3-0 میلان (لیگ اروپا)",
      "url": "https://www.tarafdari.com/node/2731231",
      "meta": "مجتبی لامع · 2 ماه پیش · ۲۷۲ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/dbaa9873-535f-4579-b4ee-791c6b5fcc3a.webp",
      "title": "خلاصه بازی یوونتوس 2-2 رن (لیگ اروپا)",
      "url": "https://www.tarafdari.com/node/2731221",
      "meta": "مجتبی لامع · 2 ماه پیش · ۲۸۱ بازدید · ۱ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/63994d02-f9fc-4ddf-8a8e-8371d2bd7a25.webp",
      "title": "خلاصه بازی تراکتور 3-0 صنعت نفت آبادان (لیگ برتر ایران)",
      "url": "https://www.tarafdari.com/node/2731216",
      "meta": "امیرحسین کاظمی · 2 ماه پیش · ۱۶۴ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/5786de72-b1ec-43a7-a04a-be8209e22027.webp",
      "title": "خلاصه بازی بایرن مونیخ 2-2 آرسنال (لیگ قهرمانان اروپا)",
      "url": "https://www.tarafdari.com/node/2731137",
      "meta": "مجتبی لامع · 2 ماه پیش · ۵۴۳ بازدید · ۰ دیدگاه"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/07a38535-a06d-47ff-8f96-bf83e346a902.webp",
      "title": "خلاصه بازی اینتر 1-0 شاختار دونتسک (لیگ قهرمانان اروپا)",
      "url": "https://www.tarafdari.com/node/2731139",
      "meta": "امیرحسین کاظمی · 2 ماه پیش · ۱۷۱ بازدید · ۰ دیدگاه"
    }
  ],
  "users": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/0a0a1d1c-0d14-4899-8ca0-d301534d8fa8.webp",
      "title": "دانلود آهنگ آرین هاشمی به نام چهل سالگی",
      "url": "https://www.tarafdari.com/node/2737927"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9899cf20-c33a-48fe-a2cd-3c96a0274c57.webp",
      "title": "دانلود آهنگ زهیر علیزاده به نام بمب",
      "url": "https://www.tarafdari.com/node/2737920"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/39876ea3-2da8-449a-954a-6e57d1683f49.webp",
      "title": "تا به حال با قوطی نوشابه فوتبال بازی کرده‌اید؟",
      "url": "https://www.tarafdari.com/node/2737909"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/c5c54910-d162-4b19-b009-ad2e6d260a0e.webp",
      "title": "ای بابا پس کی اوکی میشه طرفداری😣",
      "url": "https://www.tarafdari.com/node/2737890"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/29223271-7301-446b-83c3-4188ea30a3b4.webp",
      "title": "دانلود آهنگ جدید کوروش و آیسم به نام ستاره با بهترین کیفیت ۳۲۰",
      "url": "https://www.tarafdari.com/node/2737885"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/6c134a30-b563-49df-8721-7ad0af0e9847.webp",
      "title": "دانلود آهنگ جدید سپهر خلسه و بهزاد لیتو به نام دلخوری با بهترین کیفیت ۳۲۰",
      "url": "https://www.tarafdari.com/node/2737882"
    }
  ],
  "music": [
    {
      "url": "https://www.tarafdari.com/node/2737927",
      "title": "دانلود آهنگ آرین هاشمی به نام چهل سالگی",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/0a0a1d1c-0d14-4899-8ca0-d301534d8fa8.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737920",
      "title": "دانلود آهنگ زهیر علیزاده به نام بمب",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9899cf20-c33a-48fe-a2cd-3c96a0274c57.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737846",
      "title": "دانلود آهنگ فرزاد شادکام به نام چشمات",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/76202f9f-d88c-4222-b6cc-3bd854ad0bfb.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737844",
      "title": "دانلود آهنگ محمود عاشورزاده به نام دلواپسی",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/25211158-e28e-485f-a2ed-89a38b4ec8ff.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737838",
      "title": "دانلود آهنگ سعید رهنمافر به نام صبوری",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/2e3676c0-cee6-42a1-9a03-451c3c747ab8.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737831",
      "title": "دانلود آهنگ مهدی شمس به نام زندگی",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/23bf30bd-08cc-4234-a988-6b8253fb6c6a.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737797",
      "title": "دانلود آهنگ امیر دلان به نام شب آرزوها",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/db4f9404-23a2-453b-89b8-86b9383e44e7.webp"
    },
    {
      "url": "https://www.tarafdari.com/node/2737792",
      "title": "دانلود آهنگ بنیامین بهادری به نام من دیوونه",
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/ee6552a8-9d52-450c-925e-83bf3c6b0350.webp"
    }
  ]
};

const normalize = s=>s.toLowerCase().replaceAll("ي","ی").replaceAll("ك","ک").replace(/[\s‌]+/g,"");
function AccessPreview(){
  const [done,setDone]=useState(false);
  return <div className="access">
    <section className="td-auth">
      <div className="access-mark" aria-label="طرفداری" role="img"><svg xmlns="http://www.w3.org/2000/svg" width="100" height="57" fill="none" overflow="visible" preserveAspectRatio="none"  viewBox="0 0 82.418 46.812" aria-hidden="true"><path fill="#E87200" d="M71.083 9.776c5.738 2.833 11.335 6.298 11.335 6.298l-6.55 9.633c-3.076-1.047-6.264-1.437-9.331-1.424z"></path><path fill="#FF8300" d="M67.298 21.951c-9.831.037-18.447 4.118-18.447 4.118L52.57 0s5.03 1.238 13.503 4.388a63 63 0 0 1 5.877 2.6z"></path><path fill="currentColor" d="M20.933 37.052H18.91a.21.21 0 0 0-.207.178l-1.377 9.331a.2.2 0 0 0 .05.167.21.21 0 0 0 .16.072h2.022a.21.21 0 0 0 .208-.18l1.373-9.33a.206.206 0 0 0-.12-.219.2.2 0 0 0-.087-.019M26.178 30.76h-2.04a.21.21 0 0 0-.207.18l-1.84 12.522a.2.2 0 0 0 .048.167.21.21 0 0 0 .16.072h1.993a.21.21 0 0 0 .208-.178l1.886-12.518a.206.206 0 0 0-.118-.226.2.2 0 0 0-.09-.018M45.074 34.193a5.48 5.48 0 0 0-3.91 1.185 5.4 5.4 0 0 0-1.976 3.548c-.089.578-.3 1.65-.373 2.161a.21.21 0 0 1-.207.178l-3.387.009a.21.21 0 0 1-.177-.095.2.2 0 0 1-.014-.2c1.893-3.973-1.006-7.877-4.8-7.868h-.735a.21.21 0 0 0-.206.171l-.351 2.038a.14.14 0 0 0 .078.152.2.2 0 0 0 .06.014l1.2.013c2.74 0 4.129 3.232 1.628 5.61a.6.6 0 0 1-.424.173h-1.032l-3.546.01a.208.208 0 0 0-.208.178l-.34 1.979a.207.207 0 0 0 .208.237l3.862-.01h2.272l16.44-.013a.235.235 0 0 0 .232-.198s.584-3.7.546-3.748c.074-2.832-1.967-5.27-4.84-5.524m-3.323 4.795c.293-1.407 1.63-2.539 3.112-2.408 1.592.142 2.882 1.5 2.669 3.07-.048.353-.258 1.407-.258 1.407a.207.207 0 0 1-.208.182l-5.463.016a.21.21 0 0 1-.209-.237c.1-.65.363-2.008.357-2.03M44.194 33.158h1.944a.23.23 0 0 0 .224-.183l.387-1.939a.225.225 0 0 0-.127-.248.2.2 0 0 0-.097-.022h-1.946a.226.226 0 0 0-.223.183l-.387 1.94a.22.22 0 0 0 .049.186.23.23 0 0 0 .175.083M70.735 40.005a.2.2 0 0 0 0-.09l-.019-.09a5 5 0 0 0-.21-1.047v-.01c-.13-.557-.706-2.616-2.61-3.788-1.504-.924-3.39-1.059-5.607-.4-.773.23-1.783.748-2.723 1.29a.21.21 0 0 1-.314-.216l.852-4.613a.23.23 0 0 0-.05-.195.24.24 0 0 0-.182-.086h-2.015a.24.24 0 0 0-.232.191l-1.772 10.183a.21.21 0 0 1-.208.173h-1.44a.211.211 0 0 1-.202-.151.2.2 0 0 1-.005-.09l.592-3.758a.2.2 0 0 0-.005-.089.2.2 0 0 0-.043-.078.22.22 0 0 0-.16-.073h-2.038a.209.209 0 0 0-.209.178l-1.403 9.327a.216.216 0 0 0 .05.167.21.21 0 0 0 .159.072h1.972a.21.21 0 0 0 .208-.176l.468-2.76a.21.21 0 0 1 .207-.172h16.628a.21.21 0 0 0 .208-.183l.107-1.315a15 15 0 0 0-.005-2.201m-12.12-.599a.2.2 0 0 1 .03-.073.2.2 0 0 1 .056-.055c1.104-.738 3.173-2.073 4.278-2.402 1.516-.452 2.736-.407 3.624.128.943.569 1.343 1.589 1.486 2.06.01.038.042.157.083.338l.103.512q.105.584.143 1.175a.2.2 0 0 1-.014.084.211.211 0 0 1-.198.137h-9.69a.21.21 0 0 1-.162-.076.22.22 0 0 1-.045-.172zM11.694 46.812l-7.515-.016a4.5 4.5 0 0 1-2.343-.633 3.8 3.8 0 0 1-1.497-1.68 3.77 3.77 0 0 1-.28-2.225l.893-4.99a.255.255 0 0 1 .258-.202l2.043.015a.25.25 0 0 1 .243.174q.016.052.009.105l-.956 5.193a1.45 1.45 0 0 0 .516 1.355c.318.26.72.4 1.134.392l7.458.017c.816 0 1.548-.41 1.765-1.144.239-.797-.215-1.586-1.004-1.93l-2.552-1.166c-1.471-.64-2.193-2.108-1.799-3.582.387-1.4 1.719-2.356 3.24-2.352l5.03.01a.25.25 0 0 1 .195.08.25.25 0 0 1 .063.199l-.336 2.017a.256.256 0 0 1-.258.202l-4.667-.01c-.298 0-.587.075-.714.327a.677.677 0 0 0 .36.928l2.451 1.07c1.916.833 3.012 2.813 2.51 4.732-.468 1.819-2.225 3.118-4.248 3.114"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="53" height="9" fill="none" overflow="visible" preserveAspectRatio="none"  viewBox="0 0 43.983 7.229"><g fill="currentColor"><path d="M1.93 7.229q-.256 0-.492-.058a1.85 1.85 0 0 1-.822-.439A1.74 1.74 0 0 1 .1 5.908 2.476 2.476 0 0 1 0 5.188q0-.177.018-.36a3.2 3.2 0 0 1 .203-.847 6 6 0 0 1 .235-.543l.815.385a5 5 0 0 0-.18.41 3 3 0 0 0-.117.35 2.3 2.3 0 0 0-.08.608q0 .205.044.382.046.18.138.324l-.004-.004q.138.195.366.317.231.122.492.122h.167q.38 0 .62-.079a.9.9 0 0 0 .376-.223.73.73 0 0 0 .184-.35q.051-.204.051-.456V.046h.891v3.81q0 .111.05.201a.56.56 0 0 0 .327.252.7.7 0 0 0 .213.032h.192v.897H4.81q-.126 0-.213-.01a.65.65 0 0 1-.268-.084 1 1 0 0 1-.109-.086v.166q0 1.998-2.122 2.005z"></path><path d="M6.933 2.063a1.42 1.42 0 0 1 1.054.447q.185.198.282.453.098.256.098.526 0 .151-.018.266a1.182 1.182 0 0 1-.148.392q-.056.087-.127.188l.14.007h.696v.897h-.26a8 8 0 0 1-1.38-.12 4 4 0 0 1-.37-.086q-.33.094-.739.152a7 7 0 0 1-.934.054h-.38v-.897h.38q.098 0 .156.004h.203l.126-.011a1.8 1.8 0 0 1-.231-.4 1.2 1.2 0 0 1-.08-.446q0-.285.12-.544t.325-.453a1.6 1.6 0 0 1 1.087-.429m-.677 1.433q0 .256.18.436.181.18.471.291.138-.053.254-.122a1 1 0 0 0 .2-.155.66.66 0 0 0 .184-.457.4.4 0 0 0-.044-.18.643.643 0 0 0-.315-.299.6.6 0 0 0-.253-.05.8.8 0 0 0-.286.046.6.6 0 0 0-.214.12.5.5 0 0 0-.134.168.5.5 0 0 0-.043.202m1.343-2.265L6.991.62 7.59 0l.624.62zm-1.517.004L5.473.623l.598-.62.623.62z"></path><path d="M12.65 4.342v.897h-.536q-.308 0-.561-.083a1.1 1.1 0 0 1-.427-.245 1.3 1.3 0 0 1-.482.248q-.276.08-.63.08H8.76v-.897h1.253q.22 0 .351-.04a.5.5 0 0 0 .2-.104.27.27 0 0 0 .086-.137q.022-.076.022-.147V2.747h.898v1.141q0 .163.072.256.073.09.163.137a.6.6 0 0 0 .185.054q.09.007.123.007zm-1.228-2.524-.608-.612.601-.62.623.62zm-1.517.004-.608-.612.597-.62.623.62z"></path><path d="M12.5 4.342h.468q.213 0 .344-.036a.5.5 0 0 0 .206-.105.35.35 0 0 0 .102-.173 1 1 0 0 0 .025-.23V2.75h.902v1.03q0 .291.141.425.142.133.445.137a1 1 0 0 0 .13-.022.4.4 0 0 0 .28-.234.65.65 0 0 0 .054-.288V2.75h.898v1.03q0 .296.141.428.142.134.46.134a.6.6 0 0 0 .17-.025.4.4 0 0 0 .156-.09.5.5 0 0 0 .113-.166.7.7 0 0 0 .05-.249V2.75h.902v1.066q.008.278.17.403.163.123.5.123h.355v.896h-.355q-.373 0-.648-.079a1.2 1.2 0 0 1-.475-.266q-.185.168-.434.259a1.5 1.5 0 0 1-.504.086q-.34 0-.597-.083a1.2 1.2 0 0 1-.453-.266q-.188.165-.424.256-.231.09-.47.093h-.026q-.325 0-.58-.086a1.4 1.4 0 0 1-.441-.249q-.424.336-1.137.335H12.5z"></path><path d="M22.06 4.558a1 1 0 0 0 .1-.011.3.3 0 0 0 .146-.08.5.5 0 0 0 .126-.197q.058-.138.058-.382 0-.093-.036-.238a.88.88 0 0 0-.348-.522.6.6 0 0 0-.358-.1.43.43 0 0 0-.308.11 1 1 0 0 0-.203.278q-.08.165-.137.36a3 3 0 0 1-.12.35q.135.075.282.154.152.075.297.137.146.062.272.101.13.04.228.04m-.312-2.424q.38 0 .663.14.285.14.47.379.189.234.28.544.093.309.093.648 0 .375-.065.637a1.5 1.5 0 0 1-.174.436.9.9 0 0 1-.242.27 1 1 0 0 1-.272.147 1 1 0 0 1-.26.062q-.128.014-.218.014a1.6 1.6 0 0 1-.344-.036 2 2 0 0 1-.333-.097 4 4 0 0 1-.348-.152l-.395-.208a1 1 0 0 1-.35.248 1.2 1.2 0 0 1-.435.072h-.446l-.007-.896h.453a.2.2 0 0 0 .137-.047.4.4 0 0 0 .109-.13q.051-.086.09-.205.044-.123.087-.27a7 7 0 0 1 .174-.533q.102-.278.268-.504.17-.227.427-.37.258-.15.638-.149M30.748 5.239h-.1q-.284 0-.544-.054a2 2 0 0 1-.482-.155 1.6 1.6 0 0 1-.395-.274 1.4 1.4 0 0 1-.278-.392 1 1 0 0 1-.225.238 1.4 1.4 0 0 1-.293.169 1.8 1.8 0 0 1-.33.104 2 2 0 0 1-.326.033q-.29 0-.55-.101a1.4 1.4 0 0 1-.453-.285 1.4 1.4 0 0 1-.311-.453 1.5 1.5 0 0 1-.113-.601q0-.39.149-.685a1.7 1.7 0 0 1 .395-.514q.246-.224.565-.378.321-.159.666-.274l-.087-.346.884-.205.659 2.55a.86.86 0 0 0 .188.377q.13.14.282.22.157.075.316.104.162.025.282.025h.101zm-2.23-1.79a.7.7 0 0 0 .01-.24 1 1 0 0 0-.028-.18 3 3 0 0 0-.07-.25l-.086-.298q-.58.184-.88.418a.7.7 0 0 0-.297.572.48.48 0 0 0 .213.41.6.6 0 0 0 .218.098.6.6 0 0 0 .235.014q.271-.04.453-.158a.57.57 0 0 0 .232-.386"></path><path d="m32.699 2.214.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087h-.963v-.897h.988q.044 0 .123-.01a.457.457 0 0 0 .308-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.051-.262 9 9 0 0 0-.141-.63zM31.34.767l.652-.655.666.662-.66.655zM35.575 5.238q-.398 0-.684-.05a1.8 1.8 0 0 1-.482-.14.9.9 0 0 1-.315-.246 1.1 1.1 0 0 1-.177-.345 2 2 0 0 1-.084-.447 8 8 0 0 1-.018-.554V.046h.902v3.41q0 .288.018.46.023.174.105.27a.46.46 0 0 0 .257.127q.175.028.478.028z"></path><path d="M38.237 5.231q-.663 0-1.05-.342-.2.184-.442.267a1.5 1.5 0 0 1-.5.082h-.815v-.896h.815a1 1 0 0 0 .123-.014.4.4 0 0 0 .163-.069.5.5 0 0 0 .145-.165.64.64 0 0 0 .061-.306V2.75h.902v1.022q0 .295.137.432.142.133.46.133.044 0 .124-.014a.485.485 0 0 0 .308-.245.65.65 0 0 0 .061-.306V2.751h.898v1.022q0 .295.141.436.146.137.468.137a.487.487 0 0 0 .29-.097.5.5 0 0 0 .137-.173.66.66 0 0 0 .058-.303 3.038 3.038 0 0 0-.047-.425 5 5 0 0 0-.044-.252 11 11 0 0 0-.137-.601l.85-.277.03.115.05.223a7 7 0 0 1 .123.623q.03.162.047.32.02.156.019.274 0 .368-.123.645-.12.273-.316.457-.195.18-.441.27-.247.09-.496.093-.674 0-1.065-.352-.2.182-.442.266-.24.08-.492.08M43.983 5.019a2.6 2.6 0 0 1-.185.892 2 2 0 0 1-.45.677q-.285.282-.69.432-.407.152-.917.152h-.45v-.897h.45q.348 0 .601-.072a.96.96 0 0 0 .417-.23.96.96 0 0 0 .242-.414q.08-.252.08-.616V2.75h.902z"></path></g></svg></div>
      <h1>ورود | ثبت‌نام</h1>
      <p>{done?"پیش‌نمایش کد تأیید · پیامی ارسال نشده":"سلام! لطفاً شماره موبایل یا ایمیل خود را وارد کنید."}</p>
      <label>{done?"کد تأیید نمونه":"شماره موبایل یا ایمیل"}
        <span className="access-field">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></svg>
          <input readOnly dir="ltr" value={done?"۱۲۳۴۵":""} title="نمونه نمایشی، بدون ارسال اطلاعات"/>
        </span>
      </label>
      <button type="button" onClick={()=>setDone(!done)}>{done?"بازگشت":"ادامه"}</button>
      <p className="terms">ورود یا ثبت‌نام شما به منزله‌ی پذیرش قوانین و مقررات و حریم خصوصی طرفداری است.</p>
    </section>
    <p>با عضویت می‌توانید پست بگذارید، نظر بدهید و در شبکه‌ی اجتماعی طرفداری فعالیت کنید.</p>
  </div>
}

function usePreviewLinks(page) {
  useEffect(()=>{
    document.title=(sections[page]||sections.live)+" | طرفداری";
    const links={"/":"home","/live":"live","/user-post":"users","/static/page/taxonomy/1201":"team","/static/page/taxonomy/1141":"video","/user/996948":"profile","/user/996948/music":"music"};
    const root=document.getElementById("root");
    const header=root.previousElementSibling, bottom=root.nextElementSibling.nextElementSibling;
    const target=a=>a.textContent.trim()==="لامین یامال"?"player":links[a.pathname];
    for(const a of bottom.querySelectorAll("a")){
      const current=target(a)===(page||"live");
      if(current)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
      a.style.color=current?"#ff8300":"var(--text)";
    }
    function route(event){
      const a=event.target.closest("a"), b=event.target.closest("button");
      const next=b?.textContent.trim()==="آرشیو اخبار"?"archive":a&&target(a);
      if(!next||event.ctrlKey||event.metaKey)return;
      event.preventDefault();event.stopPropagation();
      location.search="?page="+next;
    }
    const nodes=[header,bottom];
    nodes.forEach(n=>n.addEventListener("click",route,true));
    return ()=>nodes.forEach(n=>n.removeEventListener("click",route,true));
  },[page]);
}
function imageFallback({currentTarget:img}){
  img.onerror=null;
  img.src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  img.alt="";
  img.style.background="linear-gradient(145deg,#293443,#14202d)";
  img.style.border="none";
}
function Feature(){
  const [index,setIndex]=useState(0);
  const item=headlines[index];
  return <div className="td-feature">
    <a href={index===0?"?page=news":item.url}>
      <img onError={imageFallback} src={item.image} alt=""/><h1>{item.title}</h1>
    </a>
    <div>{headlines.map((s,i)=><button key={s.url} aria-label={s.title} aria-pressed={i===index} onClick={()=>setIndex(i)}/>)}</div>
  </div>
}

function ContentRow({s,page}){
  const local=s.url===headlines[0].url;
  return <a className="td-row" href={local?"?page=news":s.url}>
    {s.image?<img onError={imageFallback} src={s.image} loading="lazy" alt=""/>:<span aria-hidden="true">♫</span>}
    <span><strong>{s.title}</strong><small>{s.meta || (local?"مطالعه خبر":page==="video"?"▶ تماشا در طرفداری":s.title.includes("آهنگ")?"♫ شنیدن در طرفداری":"مشاهده در طرفداری")}</small></span>
  </a>;
}
function FilterChips({options,value,onChange}){
  return options.map(f=><button type="button" key={f} aria-pressed={value===f} onClick={()=>onChange(f)}>{f}</button>);
}
function SearchField({value,onChange}){
  return <input type="search" aria-label="جست‌وجو در مطالب" placeholder="جست‌وجو در مطالب…" value={value} onChange={e=>onChange(e.target.value)}/>;
}
function Gallery({dark,toggle}){
  const [query,setQuery]=useState("");
  const [kind,setKind]=useState("خبر");
  const [follow,setFollow]=useState(false);
  const [pos,setPos]=useState(0);
  const matches=getFixtures(tehranDay(),tehranDay()).slice(0,3);
  const results=(kind==="خبر"?headlines:kind==="ویدیو"?feeds.video:feeds.music).filter(s=>normalize(s.title).includes(normalize(query)));
  const colors=[["صفحه","page"],["کارت","surface"],["متن","text"],["متن فرعی","muted"],["مرز","border"],["تأکید","accent"]];
  return <div dir="rtl" className="td-preview kit">
    <div className="kit-top"><h1 className="section-title">گالری اجزای طرفداری</h1>
      <button onClick={toggle} aria-pressed={dark}>حالت تاریک</button></div>
    <div className="kit-grid">
      <section className="td-card td-pad"><h2>رنگ‌های رابط</h2>
        <div className="kit-colors">{colors.map(([name,key])=><div key={key}><i style={{background:"var(--"+key+")"}}/>{name}<code dir="ltr">--{key}</code></div>)}</div>
      </section>
      <section className="td-card td-pad"><h2>تایپوگرافی · IRANSansX</h2>
        {[[20,900],[18,800],[16,700],[14,500],[12,400]].map(([size,weight])=><div className="kit-type" key={size}><span style={{fontWeight:weight,fontSize:size}}>اخبار فوتبال ایران</span><code dir="ltr">{size}px / {weight}</code></div>)}
      </section>
      <section className="td-card td-pad"><h2>فیلتر، جست‌وجو و کارت محتوا</h2>
        <FilterChips options={["خبر","ویدیو","موسیقی"]} value={kind} onChange={setKind}/>
        <SearchField value={query} onChange={setQuery}/>
        <div aria-live="polite">{results.length?results.slice(0,2).map(s=><ContentRow key={s.url} s={s} page={kind==="ویدیو"?"video":"news"}/>):<p>مطلبی پیدا نشد</p>}</div>
      </section>
      <section className="td-card td-pad"><h2>دکمه، آیکون و کارت بازی</h2>
        <button aria-pressed={follow} onClick={()=>setFollow(!follow)}>{follow?"دنبال می‌کنید":"دنبال کردن"}</button>
        <button disabled>غیرفعال</button>
        <div className="kit-top"><button className="icon-btn" aria-label="بازی قبلی" onClick={()=>setPos((pos+2)%3)}><Arrow direction="right"/></button>
          <span>وضعیت بازی</span>
          <button className="icon-btn" aria-label="بازی بعدی" onClick={()=>setPos((pos+1)%3)}><Arrow direction="left"/></button></div>
        <MatchCard match={matches[pos]} competition={competitions.find(c=>c.slug===matches[pos].competition).name}/>
        <div className="kit-links"><a href="?page=auth">فرم ورود</a><a href="?demo=empty">وضعیت خالی</a><a href="?demo=error">خطا</a><a href="?demo=loading">بارگذاری</a></div>
      </section>
    </div>
  </div>
}

function MemberPage({profile}){
 const [follow,setFollow]=useState(false);
 const [more,setMore]=useState(false);
 return <div dir="rtl" className="td-preview member">
   <div className="member-banner" style={{backgroundImage:"url(https://www.tarafdari.com/images/avatar/avatar-default-square.jpg),linear-gradient(120deg,#323b4c,#1c2330)",backgroundSize:"cover",backgroundPosition:"center"}}/>
   <div className="member-bar"><h1>trackbaz</h1>
     <button aria-pressed={follow} onClick={()=>setFollow(!follow)}>{follow?"دنبال می‌کنید":"دنبال کردن"}</button>
     <a aria-current={profile?"page":undefined} href="?page=profile">پروفایل</a>
     <a aria-current={!profile?"page":undefined} href="?page=music">موزیک</a>
     <a href="#recent">آخرین مطالب</a>
   </div>
   <div className="member-grid">
     <aside>
       <section className="td-card"><h3>عملکرد در طرفداری</h3>
         <dl><dt>امتیاز</dt><dd>۱۱٬۱۵۰</dd><dt>عضویت از</dt><dd>۱۶ روز قبل</dd><dt>آخرین حضور</dt><dd>۱۴ روز قبل</dd><dt>مجموع بازدید از مطالب</dt><dd>۵٬۱۲۱</dd></dl>
       </section>
       {["دنبال‌کنندگان","دنبال‌شده‌ها"].map(t=><details key={t} className="td-card"><summary>{t} · ۰</summary><p className="td-pad">فهرست خالی است</p></details>)}
       <section id="recent" className="td-card td-list"><h3>آخرین مطالب</h3>{feeds.music.map(s=><a key={s.url} href={s.url}>{s.title}</a>)}</section>
     </aside>
     {!profile&&<section className="td-card">{feeds.music.slice(0,more?8:5).map(s=><ContentRow key={s.url} s={s} page="music"/>)}{!more&&<button onClick={()=>setMore(true)}>نمایش بیشتر</button>}</section>}
   </div>
 </div>
}
function UserPost({s}){
 const [follow,setFollow]=useState(false);
 const music=feeds.music.some(m=>m.url===s.url);
 return <article className="td-card user-card"><div>{music?<a href="?page=profile">trackbaz</a>:<span>مطالب کاربران</span>}<button aria-pressed={follow} onClick={()=>setFollow(!follow)}>{follow?"دنبال می‌کنید":"دنبال کردن"}</button></div><a href={s.url}><strong>{s.title}</strong><img alt="" src={s.image} onError={imageFallback}/></a></article>
}
function Browse({page}){
  const [term,setTerm]=useState("");
  const [limit,setLimit]=useState(5);
  const [kind,setKind]=useState("همه");

  const profile=page==="profile";
  if(profile||page==="music")return <MemberPage profile={profile}/>;
  const category=["team","player","video"].includes(page);
  const list=page==="search"?library:feeds[page]||[];
  const items=list.filter(s=>normalize(s.title).includes(normalize(term)) &&
    (kind==="همه" || (page==="player"?kind==="خبر":true) && (kind==="ویدیو"?feeds.video.some(v=>v.url===s.url):kind==="موسیقی"?s.title.includes("آهنگ"):!s.title.includes("آهنگ")&&!feeds.video.some(v=>v.url===s.url))));
  const filters=page==="search"?["همه","مطالب","ویدیو","موسیقی"]:page==="player"?["همه","خبر","ویدیو","عکس","موسیقی کاربری","ویدیو کاربری","عکس کاربری","مقاله کاربری","سوال کاربری"]:[];
  return <div dir="rtl" className={"td-preview "+(category?"topic":"")}>
    
    {page==="auth"?<AccessPreview/>:<div className="td-columns">
      <section className="td-card td-pad">
        {category&&<div className="crumb"><a href="?page=home">صفحه اصلی</a> / {sections[page]}</div>}
        <h1>{page==="archive"?"اخبار ورزشی":sections[page]}</h1>
        {page==="video"&&<p>دسته‌بندی</p>}
        {page==="team"&&<p>دسته‌بندی · <a href="?page=player">لامین یامال</a></p>}
        {page==="player"&&<p>برچسب · <a href="?page=team">بارسلونا</a></p>}


        {page==="search"&&<SearchField value={term} onChange={v=>{setTerm(v);setLimit(5)}}/>}
        {filters.length>0&&<div className="chip-line"><FilterChips options={filters} value={kind} onChange={v=>{setKind(v);setLimit(5)}}/></div>}
        {(page==="search"||!items.length)&&<div aria-live="polite" className="td-meta">{items.length?items.length.toLocaleString("fa-IR")+" مطلب":"مطلبی در این نمونه پیدا نشد"}</div>}
<div className="td-items">{items.slice(0,limit).map(s=>page==="users"?<UserPost key={s.url} s={s}/>:<ContentRow key={s.url} s={s} page={page}/>)}</div>
        {limit<items.length&&<button onClick={()=>setLimit(n=>n+5)}>نمایش بیشتر</button>}
      </section>
      <aside className="td-card td-pad td-list"><h2>{page==="video"?"اخبار ورزشی":"آخرین ویدیوها"}</h2>
        {page==="users"&&<a href={feeds.video[0].url}><img onError={imageFallback} src={feeds.video[0].image} alt=""/>{feeds.video[0].title}</a>}
        {(page==="video"?feeds.archive:page==="users"?feeds.video.slice(1):feeds.video).slice(0,4).map(s=><a key={s.url} href={s.url}>{s.title}</a>)}
        <a href={page==="video"?"?page=archive":"?page=video"}>مشاهده همه</a>
      </aside>
    </div>}
  </div>
}

function PreviewNav({page}) {
  return <nav className="td-nav" aria-label="صفحات نمونه">
    {Object.entries(sections).map(([id,label]) =>
      <a key={id} href={id === "live" ? location.pathname : "?page="+id}
        aria-current={page === id ? "page" : undefined}>{label}</a>)}
  </nav>;
}

const newsPanels=[["آخرین اخبار",[[2737936,"جرارد لوپز از اغراق بازیکنان رئال مادرید در برخوردها انتقاد کرد"],[2737935,"گری نویل: پرونده مالی منچسترسیتی حتماً روی بازیکنان اثر گذاشته است"],[2737934,"زائر امری در پی فتح جام بین‌قاره‌ای با پاری‌سن‌ژرمن: می‌خواهیم به تاریخ‌سازی ادامه دهیم"],[2737933,"بن‌بست مالکیت، مالاگا را با احتمال انحلال دوباره روبه‌رو کرده است"],[2737932,"فناوری تغییر رنگ برای کاربردهای ورزشی وارد مرحله تجاری‌سازی شد"],[2737931,"جایگاه اسپالتی در یوونتوس پس از شکست مقابل مونزا دوباره زیر سوال رفت"],[2737930,"اگر برونو فرناندز جدا شود، می‌خواهد با جام برود"],[2737929,"لئوتا پس از امتناع الگری از مصاحبه: احترام باید متقابل باشد"],[2737928,"۱۲ راننده ناامیدکننده فرمول یک ۲۰۲۶؛ پیاستری بزرگ‌ترین ناکام فصل"],[2737926,"ایران نایب‌قهرمان جام جهانی تکواندو شد"],[2737925,"داماش گیلان سرمربیگری پژمان جمشیدی را تکذیب کرد"],[2737924,"اسپالتی از بازی کم‌سرعت یوونتوس پس از باخت به مونزا انتقاد کرد"],[2737923,"جرارد از اشلوت خواست درباره دوران حضورش در لیورپول سکوت کند"],[2737922,"سولانکه پس از شکست تاتنهام مقابل هال: امشب، شب ما نبود"],[2737921,"ماتئوس: بایرن در میان تیم‌های آلمانی بیش از همه در خطر حذف از لیگ قهرمانان است"],[2737919,"محمد صلاح به انگلیس می‌رود"],[2737918,"فروش بلیت جام جهانی فوتبال زنان در برزیل از یک میلیون گذشت"],[2737917,"یوونتوس خواهان جذب اوستروولده؛ فنرباحچه منتظر پیشنهاد رسمی"],[2737916,"دزربی: به هال سیتی هدیه کریسمس دادیم!"],[2737915,"جیسون کاندی ماسک چهره مت اوهارا را برای جشن گل هال سیتی فرستاد"],[2737914,"درخواست مک‌کنی از یوونتوس پس از شکست مقابل مونزا: مسئولیت‌پذیر باشید"],[2737913,"AFC قهرمانی چهاردهم فوتسال ایران را از مهم‌ترین رویدادهای آسیا در ۲۰۲۶ دانست"],[2737912,"معرفی بهترین سایت های خرید اقساطی موبایل"],[2737906,"مواجهه جورجینا رودریگز با منتقد کریستیانو رونالدو در برنامه تلویزیونی"],[2737883,"پاسخ تند تباس به مورینیو: بارسلونا فوق‌العاده است، بقیه فقط حرف می‌زنند"]]],["اخبار خارجی",[[2737936,"جرارد لوپز از اغراق بازیکنان رئال مادرید در برخوردها انتقاد کرد"],[2737935,"گری نویل: پرونده مالی منچسترسیتی حتماً روی بازیکنان اثر گذاشته است"],[2737934,"زائر امری در پی فتح جام بین‌قاره‌ای با پاری‌سن‌ژرمن: می‌خواهیم به تاریخ‌سازی ادامه دهیم"],[2737933,"بن‌بست مالکیت، مالاگا را با احتمال انحلال دوباره روبه‌رو کرده است"],[2737932,"فناوری تغییر رنگ برای کاربردهای ورزشی وارد مرحله تجاری‌سازی شد"],[2737931,"جایگاه اسپالتی در یوونتوس پس از شکست مقابل مونزا دوباره زیر سوال رفت"],[2737930,"اگر برونو فرناندز جدا شود، می‌خواهد با جام برود"],[2737929,"لئوتا پس از امتناع الگری از مصاحبه: احترام باید متقابل باشد"],[2737928,"۱۲ راننده ناامیدکننده فرمول یک ۲۰۲۶؛ پیاستری بزرگ‌ترین ناکام فصل"],[2737924,"اسپالتی از بازی کم‌سرعت یوونتوس پس از باخت به مونزا انتقاد کرد"],[2737923,"جرارد از اشلوت خواست درباره دوران حضورش در لیورپول سکوت کند"],[2737921,"ماتئوس: بایرن در میان تیم‌های آلمانی بیش از همه در خطر حذف از لیگ قهرمانان است"],[2737919,"محمد صلاح به انگلیس می‌رود"],[2737918,"فروش بلیت جام جهانی فوتبال زنان در برزیل از یک میلیون گذشت"],[2737917,"یوونتوس خواهان جذب اوستروولده؛ فنرباحچه منتظر پیشنهاد رسمی"],[2737915,"جیسون کاندی ماسک چهره مت اوهارا را برای جشن گل هال سیتی فرستاد"],[2737906,"مواجهه جورجینا رودریگز با منتقد کریستیانو رونالدو در برنامه تلویزیونی"],[2737883,"پاسخ تند تباس به مورینیو: بارسلونا فوق‌العاده است، بقیه فقط حرف می‌زنند"],[2737881,"کری‌خوانی عجیب برای بارسلونا؛ حذف‌تان می‌کنیم!"],[2737880,"واکنش متفاوت وینیسیوس و امباپه به تصمیم غیرمنتظره ژوزه مورینیو"],[2737905,"مندس: یامال، کریستیانو رونالدوی نسل جدید است"],[2737904,"اورا: بازیکنان فعلی یونایتد حتی لیاقت ندارند کفش‌های نسل ما را تمیز کنند"],[2737903,"لاپورتا: بارسلونا باشگاهی محبوب است؛ این بازیکنان نماد هویت واقعی ما هستند"],[2737907,"یوونتوس ۱-۲ مونزا؛ بانوی پیر روحیه پیروزی را گم کرده است"],[2737908,"هال سیتی ۲-۰ تاتنهام؛ خروس‌های خسته شکار جدید ببرهای تازه‌نفس شدند"]]],["اخبار ایران",[[2737926,"ایران نایب‌قهرمان جام جهانی تکواندو شد"],[2737925,"داماش گیلان سرمربیگری پژمان جمشیدی را تکذیب کرد"],[2737913,"AFC قهرمانی چهاردهم فوتسال ایران را از مهم‌ترین رویدادهای آسیا در ۲۰۲۶ دانست"],[2737899,"حکم جنجال‌های فجر و تراکتور اعلام‌ شد"],[2737873,"اولین انتصاب اسبقیان در کمیته ملی پارالمپیک"],[2737872,"تغییر در باشگاه استقلال؛ زرندی جانشین واعظی شد"],[2737861,"جلسه مثبت استقلال و آلومینیوم؛ انتقال خلیفه و گودرزی هنوز قطعی نیست"],[2737860,"رحمتی: برد مقابل نفت گوارای بازیکنانم باشد"],[2737859,"پورموسوی: باید بپذیریم کیفیت برخی از بازیکنان ما در حد لیگ برتر نیست"],[2737829,"رنکینگ جهانی تنیس روی میز؛ نوشاد عالمیان صدرنشین ایرانی‌ها"],[2737826,"یک برد و یک باخت دختر اسنوکر باز ایران در مسابقات جهانی"],[2737825,"تاج پاداش نگرفت که بخواهد برگرداند؛ فدراسیون یک نهاد مستقل غیردولتی است"],[2737824,"لیگ برتر والیبال زنان | چهارمین برد استقلال تهران و شکست سپاهان"],[2737823,"واکنش باشگاه سپاهان به لیست مازاد نویدکیا"],[2737822,"اگر کشتی فرنگی را از المپیک حذف کنند حتی کشتی آزاد هم لطمه می‌خورد"],[2737818,"چالش‌های ساخت مستند از تیم ملی در جام جهانی"],[2737816,"واکنش فدراسیون فوتبال به نامه وزارت ورزش؛ اعلام زمان رسیدگی به پرونده پاداش‌های جام جهانی"],[2737815,"علی دادگر رئیس کمیته تخصصی فدراسیون جهانی تیراندازی شد"],[2737799,"۳ دلیل سپاهان برای نخواستن میزبانی دربی تهران"],[2737798,"کامبک گل‌گهر مقابل نفت در دیدار معوقه هفته یازدهم"],[2737779,"جهانبخش: از آن دسته بازیکنانی هستم که مرتب از سرمربی درخواست فرصت می‌کنند"],[2737766,"سپاهان همچنان خواهان جذب مدافع پرسپولیس"],[2737765,"محرومیت ۲ تا ۴ ساله سه ورزشکار به‌دلیل دوپینگ"],[2737758,"قاضی و رئیس تشک کشتی استقلال و بانک شهر دو ماه محروم شدند"],[2737754,"نوازی: استقلال اگر این روند را ادامه بدهد، بدون شک شانس اول قهرمانی است"]]],["منهای فوتبال",[[2737751,"احتمال حذف کشتی فرنگی از المپیک ۲۰۳۲"],[2736702,"بررسی روند قیمت طلا در آبان 1405؛ از اوج 26 میلیونی تا اصلاح 12 درصدی"],[2735623,"میزبان مرحله فینال لیگ برتر کشتی آزاد و فرنگی مشخص شد"],[2735617,"رنگرز: کشتی‌گیری که مسابقات کرواسی را از دست بدهد، از انتخابی تیم کنار گذاشته می‌شود"],[2735575,"دیدار آنتونی جاشوا با پدر ارلینگ هالند در آستانه مبارزه با فیوری"],[2735574,"میزبان فینال لیگ برتر کشتی امروز مشخص می‌شود"],[2735569,"انقلاب در تقویم والیبال جهان؛ جام باشگاه‌ها دو ساله می‌شود؟"],[2735553,"جوان‌گرایی سیاست اصلی ماست؛ تا پایان فصل با همین نفرات بازی می کنیم"],[2735550,"دیدار احساسی نادال و فدرر؛ پیام ویژه ماتادور به رقیب قدیمی"],[2735404,"حسن یزدانی قصد حضور در لیگ کشتی هند را ندارد"],[2735355,"دو ایستگاه سخت پایانی برای بسکتبال ایران در مسیر جام جهانی"],[2735282,"حسن یزدانی گران‌ترین کشتی‌گیر خارجی مزایده لیگ هند شد"],[2735209,"ماهاراشترا، برنده مزایده روی حسن یزدانی؛ کاپیتان ایران به لیگ هند رفت"],[2735177,"عطایی درباره تیم ملی والیبال ایران: با آقای پیاتزا دستاوردی نداشتیم"],[2735159,"گزارش فیبا از درخشش محمد امینی در جریان برد بسکتبال ایران مقابل فیلیپین"],[2735149,"ونسا برایانت: لبران جیمز به مراسم یادبود کوبی دعوت شده بود، اما خودش تصمیم گرفت نیاید!"],[2735139,"حسن یزدانی احتمالا پیشنهاد لیگ کشتی هند را رد می‌کند"],[2735132,"چهار تیم آسیایی جایگاه خود را در جام جهانی بسکتبال 2027 تثبیت کردند؛ وضعیت ایران چگونه است؟"],[2735117,"ناکامی آلکاراس و هم‌وطنان در دیویس کاپ؛ ایتالیا بدون سینر قهرمان شد"],[2735030,"صعود دو پله‌ای تیم ملی بسکتبال ایران با شکست فیلیپین"],[2735025,"واکنش سرمربی فیلیپین به بازی با ایران:‌ این شکست بسیار سخت بود"],[2735023,"مانولوپولوس پس از برد بسکتبال ایران مقابل فیلیپین: کار صعود به جام جهانی تمام نشده است"],[2735012,"ایران 85-72 فیلیپین؛ کامبک دیدنی در کوارتر چهارم امیدها را زنده کرد"],[2734960,"ادعای رسانه‌های هندی: حسن یزدانی در لیگ کشتی هند کشتی می‌گیرد"],[2734851,"استقلال در فینال کشتی برگ برنده رو می‌کند"]]],["طرفداری پلاس",[[2723134,"بررسی پروفایل یان دیومانده خرید جدید رئال مادرید؛ سانچو یا بلینگام؟"],[2708429,"مستر بیست | شکار قهرمانان در بازی گرگم به هوای ۵۰۰ هزار دلاری؛ فینال بزرگ در استادیوم ۱۶۰ هزار نفری!"],[2709588,"معرفی پنج انیمه شبیه به فوتبالیست‌ها که نباید از دست داد"],[2708422,"مستر بیست | ماراتن بقا در دایره‌ قرمز؛ یک تکه چمن کوچک، مرز میان فقر و ثروت!"],[2709563,"نبوغ واقعی؛ چرا وین رونی فقط یک گلزن نبود؟"],[2709585,"بهترین فیلم‌هایی که در مورد جنگ ساخته شده‌اند"],[2709581,"۷۸٪ خودکشی‌ها مربوط به مردان‌ است؛ مقصر کیست؟"],[2708994,"آشنایی با یکی از اصطلاحات جالب فوتبال؛ نیم‌فضا چیست و چطور مسی یا دی بروین از آن استفاده می‌کنند؟"],[2709366,"هوش مصنوعی با چنان سرعتی در حال رشد است که نمی‌دانیم سرانجامش به کجا خواهد رسید"],[2709017,"روایت یک انقلاب بزرگ در دل سال‌های سیاه؛ روزگاری که فوتبال زنان در دنیا ممنوع بود!"],[2708731,"فاصله واقعی بین یک آماتور و بسکتبالیست NBA چقدر است؟"],[2708764,"۱۰ فیلم حال‌خوب‌کن که حتماً باید ببینید"],[2708788,"چگونه آمریکا به مهم‌ترین بازیگر در مناسبات جهانی تبدیل شد؟"],[2708763,"معرفی محبوب‌ترین انیمه‌های تاریخ؛ چهار اثر شاهکار بالاتر از Attack on Titan"],[2708762,"معرفی، نقد و بررسی فیلم «گاو» / کاری از انجمن فیلم طرفداری"],[2708730,"داستان بقا در دل جنگ؛ فوتبال در جنگ جهانی دوم چگونه زنده ماند؟"],[2708677,"ایدئولوژی به زبان ساده؛ آشنایی با ایسم‌ها (کمونیسم، فاشیسم، سوسیالیسم و...)"],[2708375,"مایکل جردن چه جایگاهی در NBA کنونی می‌داشت؟ آیا هنوز بهترین بود؟"],[2707762,"مریم حیدرزاده: علی دایی، پرسپولیس را به دنیا معرفی کرد؛ همه ایران پرسپولیسی هستند مگر اینکه خلافش ثابت شود!"],[2708256,"گذار به دموکراسی؛ چگونه اسپانیا با سقوط دیکتاتوری فرانکو دوباره به نظام پادشاهی برگشت؟"],[2708101,"نگاهی به تمام تقابل‌های لیونل مسی و کریستیانو رونالدو؛ نبوغ مسی یا ذهنیت برنده‌ی رونالدو؟"],[2708364,"معمار نامرئی لیگ برتر انگلیس؛ چرا لیورپول، فلوریان ویرتس را خرید؟"],[2708083,"وقتی آتش جنگ آمریکا و ژاپن، زندگی را بلعید؛ تحلیل انیمه مدفن کرم‌های شب‌تاب"],[2708074,"آیا سریال Dune: Prophecy ارزش تماشا کردن دارد؟"],[2707832,"معرفی فیلم One Life؛ اسکار شیندلر اما بریتانیایی"]]],["مطالب کاربران",[[2737937,"چلسی به دنبال شکار مدافع آینده‌دار کومو؛ رئال مادرید مانع بزرگ آبی‌ها"],[2737927,"دانلود آهنگ آرین هاشمی به نام چهل سالگی"],[2737920,"دانلود آهنگ زهیر علیزاده به نام بمب"],[2737909,"تا به حال با قوطی نوشابه فوتبال بازی کرده‌اید؟"],[2737911,"انکودر چیست و چه کاربردی دارد؟"],[2737910,"خرید رول حرارتی برای روز مسابقه و برآورد مصرف صندوق بوفه"],[2737890,"ای بابا پس کی اوکی میشه طرفداری😣"],[2737885,"دانلود آهنگ جدید کوروش و آیسم به نام ستاره با بهترین کیفیت ۳۲۰"],[2737882,"دانلود آهنگ جدید سپهر خلسه و بهزاد لیتو به نام دلخوری با بهترین کیفیت ۳۲۰"],[2737874,"بازیکن فجر سپاسی یادگار رستمی⛹️⚽"],[2737862,"دوشنبه به وقت نود،⚽📺 موضوع فحاشی جنسی رکیک به شجاع خلیل،🤯"],[2737856,"شبکه‌های پخش زنده هال سیتی - تاتنهام 23:30"],[2737847,"شبکه‌های پخش زنده یوونتوس - مونزا 23:15"],[2737846,"دانلود آهنگ فرزاد شادکام به نام چشمات"],[2737845,"لایو ۳۶۰ با عادل فردوسی‌پور👈💻هم اکنون روی آنتن"],[2737844,"دانلود آهنگ محمود عاشورزاده به نام دلواپسی"],[2737838,"دانلود آهنگ سعید رهنمافر به نام صبوری"],[2737831,"دانلود آهنگ مهدی شمس به نام زندگی"],[2737830,"رپ دیس به تجربیه اوس دانیال و امیریو-ترک اول"],[2737797,"دانلود آهنگ امیر دلان به نام شب آرزوها"],[2737796,"دانلود آهنگ جدید مهدی شمس به نام زندگی | عاشقانه ای زیبا"],[2737792,"دانلود آهنگ بنیامین بهادری به نام من دیوونه"],[2737781,"دانلود آهنگ هاکان عابد به نام لعنتی"],[2737780,"شعری از بنده (معنای ناپیدا)"]]]];

function HeadlinePanel({index}) {
 const [choice,choose]=useState(index);
 const [name]=newsPanels[index];
 const [,rows]=newsPanels[choice];
 return <section className="stream">
   <h2>{name}{index===0&&<select aria-label="فیلتر آخرین اخبار" value={choice} onChange={e=>choose(Number(e.target.value))}>
     {newsPanels.slice(0,5).map(([label],i)=><option value={i} key={label}>{i?label:"همه"}</option>)}
   </select>}</h2>
   <div className="stream-body" key={choice}>{rows.map(([id,text])=>
     <a key={id} href={id===2737905?"?page=news":"https://www.tarafdari.com/node/"+id}>{text}</a>)}</div>
   <a className="stream-foot" href={index===5?"?page=users":"?page=archive"}>مشاهده مطالب بیشتر</a>
 </section>;
}
function AdSpace({type}){
 return <div className={"ad-space "+type} aria-label="جایگاه نمایشی تبلیغات"><span>تبلیغات</span></div>
}
const sampleReplies=[
 "به نظرم سبک بازی یامال با رونالدو فرق می‌کنه. بیشتر از گل‌زنی به ساختن موقعیت علاقه داره.",
 "برای مقایسه هنوز زوده، بذاریم مسیر خودش رو بره.",
 "بهترین ویژگی یامال اینه که توی فضاهای بسته تصمیم‌های خوبی می‌گیره.",
 "پاس‌هایی که از سمت راست می‌ده رو خیلی دوست دارم.",
 "برای توپ طلا عملکرد کل فصل مهمه.",
 "فکر می‌کنم مقایسهٔ بازیکن‌های دو نسل کار راحتی نیست.",
 "به نظرم ثباتش تو چند فصل آینده تعیین‌کننده‌ست.",
 "بازی بعدی بارسا خیلی دیدنی می‌شه."
];
function Discussion(){
 const [posts,setPosts]=useState(sampleReplies.map((text,i)=>({text,name:"هوادار "+(i+1).toLocaleString("fa-IR"),id:i})));
 const [draft,setDraft]=useState(""),[reply,setReply]=useState(null);
 const input=useRef(null);
 return <section id="comments" className="stream discussion">
   <h2>دیدگاه‌ها <small>پیش‌نمایش محلی</small></h2>
   <form onSubmit={e=>{e.preventDefault();if(!draft.trim())return;
     setPosts(prev=>[{text:draft.trim(),name:"شما",reply,id:prev.length},...prev]);setDraft("");setReply(null)}}>
     {reply&&<button type="button" onClick={()=>setReply(null)}>پاسخ به {reply} ×</button>}
     <textarea aria-label="دیدگاه شما" maxLength={1024} value={draft} onChange={e=>setDraft(e.target.value)} ref={input}/>
     <div><span dir="ltr">{draft.length} / 1024</span><button disabled={!draft.trim()}>ارسال</button></div>
   </form>
   <div aria-live="polite">{posts.map(post=><div key={post.id} className="comment">
     <header><b>{post.name}</b><small>{post.name==="شما"?"همین حالا":"۲۴ آذر ۱۴۰۵"}</small></header>
     <p>{post.reply&&<b>در پاسخ به {post.reply} — </b>}{post.text}</p>
     <button onClick={()=>{setReply(post.name);input.current?.focus()}}>پاسخ دادن</button>
   </div>)}</div>
 </section>
}

const topics=[["دسته‌بندی",[["اخبار خارجی",995],["اسپانیا",1002],["لالیگا",1003],["بارسلونا",1012],["رئال مادرید",1013]]],["برچسب‌ها",[["کریستیانو رونالدو",2096],["لامین یامال",222139]]]];
function EditorialPreview({page}){
 const [lead,...others]=headlines;
 if(page==="home")return <div className="td-preview front-layout" dir="rtl">
   <section>
        <Feature/>
        <div className="td-grid">{others.slice(0,7).map(s=>
          <a key={s.url} className="td-card" href={s.url}>
            <img onError={imageFallback} loading="lazy" src={s.image} alt=""/><strong>{s.title}</strong>
          </a>)}</div>
      </section>
   {[0,1,2].map(i=><HeadlinePanel key={i} index={i}/>)}
   <AdSpace type="tall"/>
   {[3,4,5].map(i=><HeadlinePanel key={i} index={i}/>)}
 </div>;
 return <div dir="rtl" className="td-preview"><div className="td-columns">
   <div>
     <article className="td-card">
        <div className="td-pad">
          <a href="?page=home">صفحه اصلی</a> / اخبار خارجی
          <img onError={imageFallback} src={lead.image} alt=""/><h1>{lead.title}</h1>
          <div className="byline"><span>۳۰۹ بازدید</span><time>سه‌شنبه ۲۴ آذر ۱۴۰۵ - ۰۱:۵۲</time><a href="#comments">دیدگاه (۸)</a></div>
          <div className="author-row"><span>مصطفی پرتو</span><a href={lead.url}>خبر اصلی در طرفداری</a></div>
          <div className="news-lead">{articleBlocks[0][1]}</div>
          <AdSpace type="in-story"/>
        </div>

        <div className="td-pad td-copy">
          {articleBlocks.slice(1).map(([Tag,value],index)=>
            <Tag key={index}>{value}</Tag>)}

        </div>
      </article>
     {topics.map(([title,group])=><section className="tagline" key={title}><b>{title}</b><div>{group.map(([name,id])=><a key={id} href={id===1012?"?page=team":id===222139?"?page=player":"https://www.tarafdari.com/static/page/taxonomy/"+id}>{name}</a>)}</div></section>)}
     <AdSpace type="inline-ad"/>
     <Discussion/>
   </div>
   <aside className="news-side"><AdSpace type="banner"/><HeadlinePanel index={0}/><HeadlinePanel index={5}/><section className="stream"><h2>وبگردی</h2><AdSpace type="web"/></section></aside>
 </div></div>
}
const headlines = [
  {
    "title": "مندس: یامال، کریستیانو رونالدوی نسل جدید است",
    "url": "https://www.tarafdari.com/node/2737905",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9028f858-80d2-4215-a498-8db02ca500a5.webp"
  },
  {
    "title": "جایگاه اسپالتی در یوونتوس پس از شکست مقابل مونزا دوباره زیر سوال رفت",
    "url": "https://www.tarafdari.com/node/2737931",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/600f4c78-3bbf-4811-8c3f-350364faa3ca.webp"
  },
  {
    "title": "۱۲ راننده ناامیدکننده فرمول یک ۲۰۲۶؛ پیاستری بزرگ‌ترین ناکام فصل",
    "url": "https://www.tarafdari.com/node/2737928",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/d4ac24b5-5ff4-4e32-a0e2-ac7da25de5f3.webp"
  },
  {
    "title": "مواجهه جورجینا رودریگز با منتقد کریستیانو رونالدو در برنامه تلویزیونی",
    "url": "https://www.tarafdari.com/node/2737906",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/b2604fd8-ac4b-4813-9267-3c26695babf9.webp"
  },
  {
    "title": "پاسخ تند تباس به مورینیو: بارسلونا فوق‌العاده است، بقیه فقط حرف می‌زنند",
    "url": "https://www.tarafdari.com/node/2737883",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/85cfcae9-f784-4cdc-8e14-7cf6bafe7df3.webp"
  },
  {
    "title": "کری‌خوانی عجیب برای بارسلونا؛ حذف‌تان می‌کنیم!",
    "url": "https://www.tarafdari.com/node/2737881",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/ca1f4afe-a2c4-4fd8-bf90-0224852eb1ea.webp"
  },
  {
    "title": "واکنش متفاوت وینیسیوس و امباپه به تصمیم غیرمنتظره ژوزه مورینیو",
    "url": "https://www.tarafdari.com/node/2737880",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/ff5e103e-eff7-4ee2-a903-cb7b28d97516.webp"
  },
  {
    "title": "اورا: بازیکنان فعلی یونایتد حتی لیاقت ندارند کفش‌های نسل ما را تمیز کنند",
    "url": "https://www.tarafdari.com/node/2737904",
    "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/bb69f844-2717-4616-890f-b0ec89ecef15.webp"
  }
];
const articleBlocks = [
  [
    "p",
    "ایجنت پرتغالی رونالدو در مراسم گلدن بوی ۲۰۲۶ همچنین گفت یامال به‌جای هری کین شایسته توپ طلا بود."
  ],
  [
    "p",
    "طرفداری | مندس، ایجنت پرتغالی کریستیانو رونالدو، در مراسم گلدن بوی ۲۰۲۶ لامین یامال را «کریستیانو رونالدوی امروز» خواند. او همچنین گفت رونالدو بهترین بازیکن تمام دوران است و یامال شایسته توپ طلای ۲۰۲۶ بوده؛ به گزارش گل، مندس این حرف‌ها را در گفت‌وگو با مطبوعات ایتالیایی مطرح کرد."
  ],
  [
    "p",
    "مندس که بخش عمده دوران رکوردشکن حرفه‌ای رونالدو را همراه او بود، درباره این دو بازیکن گفت:"
  ],
  [
    "blockquote",
    "رونالدو بهترین بازیکن تمام دوران است و با ۱۰۰۰ گل این را ثابت خواهد کرد. کریستیانو رونالدوی امروز، یامال است."
  ],
  [
    "p",
    "یامال همچنان برای باشگاه و کشورش رکوردشکنی می‌کند. او اخیراً در تمرین بارسلونا از سه هم‌تیمی‌اش گذشت و با یک حرکت انفرادی گل زد؛ ویدئوی این گل در شبکه‌های اجتماعی پربازدید شد. درخشش او باعث شده بسیاری یامال را چهره محوری دوران پس از مسی و رونالدو بدانند."
  ],
  [
    "h2",
    "مندس: یامال شایسته توپ طلا بود"
  ],
  [
    "p",
    "مندس به روند رأی‌گیری توپ طلا هم انتقاد کرد. طبق روایت مطلب، هری کین، کاپیتان انگلیس، جایزه توپ طلای ۲۰۲۶ را دریافت کرد؛ اما مندس معتقد بود این جایزه باید به یامال می‌رسید. او درباره نظرش گفت:"
  ],
  [
    "blockquote",
    "او بهترین بازیکن جهان است. شایسته توپ طلا بود، چون بدون شک بهترین بود و امروز هم بهترین و بااستعدادترین بازیکن است. او نابغه است؛ بازیکنی که مثل هیچ‌کس دیگری نتیجه را تغییر می‌دهد."
  ],
  [
    "p",
    "مندس در ادامه درباره سن یامال و رأی‌گیری توپ طلا گفت:"
  ],
  [
    "blockquote",
    "او به‌خاطر سنش توپ طلا را نبرد. مردم می‌گویند هنوز فرصت دارد؛ یک سال پیش هم همین را می‌گفتند... چرا صبر می‌کنند؟ چون ۱۹ ساله است؟ بهترین، بهترین است. او در ۱۶سالگی بهترین بازیکن تیمش و بهترین بازیکن لالیگا بود."
  ],
  [
    "h2",
    "ماندن یامال در بارسلونا و شایعه روبن دیاس"
  ],
  [
    "p",
    "مندس در واکنش به گمانه‌زنی‌های نقل‌وانتقالاتی، هواداران بارسلونا را مطمئن کرد که یامال در آینده قابل پیش‌بینی در این تیم می‌ماند. این اطمینان‌بخشی با وجود پیشنهادهای «نجومی» بود؛ پیشنهادهایی که خوان لاپورتا، رئیس باشگاه، اخیراً به آنها اشاره کرده بود."
  ],
  [
    "p",
    "از مندس درباره احتمال پیوستن روبن دیاس به بارسلونا هم پرسیدند. او با خنده پاسخ داد:"
  ],
  [
    "blockquote",
    "اولین بار است چنین چیزی را می‌شنوم."
  ],
  [
    "p",
    "بنابراین، صحبت از انتقال کاپیتان منچسترسیتی به بارسلونا فعلاً در حد گمانه‌زنی است."
  ]
];

const library = [...new Map([...Object.values(feeds).flat(),...headlines].map(s=>[s.url,s])).values()];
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
  const page = new URLSearchParams(location.search).get("page");
  usePreviewLinks(page);
  return <>
    <style>{editorialCSS}</style>
    <main className="live-main" data-page={page||"live"}>
      {page==="gallery"?<Gallery dark={dark} toggle={()=>setDark(d=>!d)}/>:["home","news"].includes(page) ? <EditorialPreview page={page}/> : page !== "live" && Object.hasOwn(sections,page) ? <Browse page={page}/> : <>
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
      </>}
    </main>
    <PreviewNav page={page||"live"}/>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
