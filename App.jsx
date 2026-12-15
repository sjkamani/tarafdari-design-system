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
.td-preview button[aria-pressed=true],.td-preview button:hover{background:#1458b0;color:white}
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
`;


const sections = {home:"خانه",news:"صفحه خبر",live:"نتایج زنده",archive:"آرشیو اخبار",team:"بارسلونا",player:"لامین یامال",users:"کاربران",profile:"پروفایل",video:"ویدئو",music:"موسیقی",search:"جست‌وجو",auth:"ورود"};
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
      "url": "https://www.tarafdari.com/node/2728361"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/09/23/7b9280e2-1cda-4e5c-91c8-6a46c8f61503.webp",
      "title": "یامال: سه قهرمانی پیاپی اروپا و شش توپ طلا می‌خواهم؛ نمی‌خواهم از مسی و پله بهتر شوم",
      "url": "https://www.tarafdari.com/node/2728330"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/12/4b800c2f-cbe7-4976-93cd-33bb13f861d7.webp",
      "title": "برترین گل‌های سوپرکاپ اروپا با هنرنمایی لیونل مسی، کریستیانو رونالدو، فرانک ریبری و مارکو آسنسیو",
      "url": "https://www.tarafdari.com/node/2723707"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/3fadf86c-5ebe-4d94-afe3-6abe95f4dc4d.webp",
      "title": "با درخشش مسی، رونالدینیو و یامال؛ برترین گل‌های تاریخ بارسلونا در لیگ قهرمانان اروپا به انتخاب وبسایت یوفا",
      "url": "https://www.tarafdari.com/node/2722843"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/5f955308-50dc-43f5-8b86-911c6c5394bc.webp",
      "title": "شرط تورس برای ماندن/ فران تورس: بارسلونا باید نشان دهد که عاشق من است!",
      "url": "https://www.tarafdari.com/node/2722748"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/04/10c4f057-d196-44db-a87d-3a355d1ed9ee.webp",
      "title": "تیری آنری: بارسلونا، موناکو یا آرسنال؟ تیم اول، دوم و سوم من آرسنال است!",
      "url": "https://www.tarafdari.com/node/2722749"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/08/02/7c265161-c61c-4e66-ac40-fecf75353717.webp",
      "title": "مسی: خدا به من استعداد داده اما برای هدفم فداکاری‌های زیادی کردم!",
      "url": "https://www.tarafdari.com/node/2722636"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/07/29/3a2733cd-e8fe-4025-bb71-ba8f35615b09.webp",
      "title": "تاتنهام علاقه‌ای به ژول کونده ندارد",
      "url": "https://www.tarafdari.com/node/2722115"
    }
  ],
  "player": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/9028f858-80d2-4215-a498-8db02ca500a5.webp",
      "title": "مندس: یامال، کریستیانو رونالدوی نسل جدید است",
      "url": "https://www.tarafdari.com/node/2737905"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/15/53d0a451-b2e5-4b96-95ec-11a76b38a17d.webp",
      "title": "مندس: لامین یامال تنها به یک دلیل برنده توپ طلا نشد",
      "url": "https://www.tarafdari.com/node/2737894"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/14/60068599-6a0b-46cd-a2b1-602e72c611b4.webp",
      "title": "لاپورتا: بارسلونا پیشنهاد ۲۵۰ میلیون یورویی پاری‌ سن‌ ژرمن برای یامال را رد کرد",
      "url": "https://www.tarafdari.com/node/2737842"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/13/eb9ec9f2-e112-4019-9636-b41b311dd8f4.webp",
      "title": "یامال: در جام جهانی بدنم در شرایطی نبود که بتوانم با صد درصد توان بازی کنم",
      "url": "https://www.tarafdari.com/node/2737582"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/12/3c3ad6a7-c1bb-42d2-b2b2-9d1ee773a3c4.webp",
      "title": "کانتونا: یامال می‌تواند بهترین بازیکن تاریخ فوتبال شود",
      "url": "https://www.tarafdari.com/node/2737400"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/09/30c72c21-6b88-4b59-a1d2-676f8f09b17e.webp",
      "title": "فیگو: یامال و دیومانده می‌توانند جای مسی و رونالدو را بگیرند",
      "url": "https://www.tarafdari.com/node/2737004"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/09/f9b3559f-0627-4a33-ae2f-14cec6a3376d.webp",
      "title": "سلاح جادویی فلیک؛ دوناروما چگونه جای خالی یامال را برای بارسلونا پر کرد؟",
      "url": "https://www.tarafdari.com/node/2736889"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/08/c54a3848-4d5a-430f-b96d-bf60f478075e.webp",
      "title": "مربی بدنساز اسپانیایی: آسیب بعدی یامال رباط صلیبی خواهد بود؛ او را بفروشید!",
      "url": "https://www.tarafdari.com/node/2736765"
    }
  ],
  "video": [
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/12/10/f90b852e-142a-46e6-b645-540f0ad4a7b5.webp",
      "title": "گابریل ماگالاش سخت‌ترین رقیب خود در لیگ برتر را مشخص کرد",
      "url": "https://www.tarafdari.com/node/2737058"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/11/07/9d309546-aecf-40e8-b1a3-b4ce302424e9.webp",
      "title": "لواندوفسکی: بعد از بارسلونا نمی‌توانستم خودم را در هیچ تیم دیگری در اروپا تصور کنم",
      "url": "https://www.tarafdari.com/node/2732416"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/b892b4e1-a5f1-43a5-8765-5f9858b55ffc.webp",
      "title": "کل کل دیومانده و گولر پس از پایان دیدار مقابل لایپزیش رسانه‌ای شد!",
      "url": "https://www.tarafdari.com/node/2731253"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/24109189-6670-434b-9a52-c8a13005c226.webp",
      "title": "خلاصه بازی بورنموث 3-0 میلان (لیگ اروپا)",
      "url": "https://www.tarafdari.com/node/2731231"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/23/dbaa9873-535f-4579-b4ee-791c6b5fcc3a.webp",
      "title": "خلاصه بازی یوونتوس 2-2 رن (لیگ اروپا)",
      "url": "https://www.tarafdari.com/node/2731221"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/63994d02-f9fc-4ddf-8a8e-8371d2bd7a25.webp",
      "title": "خلاصه بازی تراکتور 3-0 صنعت نفت آبادان (لیگ برتر ایران)",
      "url": "https://www.tarafdari.com/node/2731216"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/5786de72-b1ec-43a7-a04a-be8209e22027.webp",
      "title": "خلاصه بازی بایرن مونیخ 2-2 آرسنال (لیگ قهرمانان اروپا)",
      "url": "https://www.tarafdari.com/node/2731137"
    },
    {
      "image": "https://cdn.tarafdari.com/tarafdari-production/public/uploads/2026/10/22/07a38535-a06d-47ff-8f96-bf83e346a902.webp",
      "title": "خلاصه بازی اینتر 1-0 شاختار دونتسک (لیگ قهرمانان اروپا)",
      "url": "https://www.tarafdari.com/node/2731139"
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
  const [signup,setSignup]=useState(false);
  const [done,setDone]=useState(false);
  return <section className="td-card td-pad td-auth">
    <h1>{signup?"ثبت‌نام":"ورود به طرفداری"}</h1>
    <p>نسخه نمایشی · اطلاعاتی ارسال نمی‌شود</p>
    <label>شماره موبایل<input readOnly dir="ltr" value="09•• ••• ••••"/></label>
    {done && <label>کد تأیید نمونه<input readOnly dir="ltr" value="۱۲۳۴۵"/></label>}
    <button onClick={()=>setDone(!done)}>{done?"بازگشت":"نمایش مرحله تأیید"}</button>
    <button onClick={()=>{setSignup(!signup);setDone(false)}}>{signup?"ورود":"ساخت حساب جدید"}</button>
  </section>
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
  img.removeAttribute("src");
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
function Browse({page}){
  const [term,setTerm]=useState("");
  const [limit,setLimit]=useState(5);
  const [kind,setKind]=useState("همه");
  const [following,setFollowing]=useState(false);
  const profile=page==="profile";
  const category=["team","player","video"].includes(page);
  const list=page==="search"?library:profile?feeds.music:feeds[page]||[];
  const items=list.filter(s=>normalize(s.title).includes(normalize(term)) &&
    (kind==="همه" || (kind==="ویدیو"?feeds.video.some(v=>v.url===s.url):kind==="موسیقی"?s.title.includes("آهنگ"):!s.title.includes("آهنگ")&&!feeds.video.some(v=>v.url===s.url))));
  const filters=page==="search"?["همه","مطالب","ویدیو","موسیقی"]:page==="player"?["همه","خبر","ویدیو"]:[];
  return <div dir="rtl" className={"td-preview "+(category?"topic":"")}>
    
    {page==="auth"?<AccessPreview/>:<div className="td-columns">
      <section className="td-card td-pad">
        {category&&<div className="crumb"><a href="?page=home">صفحه اصلی</a> / {sections[page]}</div>}
        {(profile||page==="music")&&<div className="td-cover"><strong>trackbaz</strong><a href="?page=profile">پروفایل</a><a href="?page=music">موزیک</a><a href="?page=video">ویدیو</a><a href="?page=profile">آخرین مطالب</a></div>}
        <h1>{profile?"عملکرد در طرفداری":page==="archive"?"اخبار ورزشی":sections[page]}</h1>
        {page==="video"&&<p>دسته‌بندی</p>}
        {page==="team"&&<p>دسته‌بندی · <a href="?page=player">لامین یامال</a></p>}
        {page==="player"&&<p>برچسب · <a href="?page=team">بارسلونا</a></p>}
        {profile&&<><button aria-pressed={following} onClick={()=>setFollowing(!following)}>{following?"دنبال می‌کنید":"دنبال کردن"}</button>
          <p>۱۱٬۱۵۰ امتیاز · ۵٬۱۱۷ بازدید</p></>}

        {page==="search"&&<input type="search" aria-label="جست‌وجو در مطالب" placeholder="جست‌وجو در مطالب…" value={term} onChange={e=>{setTerm(e.target.value);setLimit(5)}}/>}
        {filters.map(f=><button key={f} aria-pressed={kind===f} onClick={()=>{setKind(f);setLimit(5)}}>{f}</button>)}
        {profile&&<div className="td-stats"><p>عضویت از ۱۶ روز قبل</p><p>دنبال‌کنندگان ۰</p><p>دنبال‌شده‌ها ۰</p></div>}
        {(page==="search"||!items.length)&&<div aria-live="polite" className="td-meta">{items.length?items.length.toLocaleString("fa-IR")+" مطلب":"مطلبی در این نمونه پیدا نشد"}</div>}
        {profile&&<h2>آخرین مطالب</h2>}<div className="td-items">{items.slice(0,limit).map(s=><a className="td-row" key={s.url} href={s.url===headlines[0].url?"?page=news":s.url}>
          {s.image?<img onError={imageFallback} src={s.image} loading="lazy" alt=""/>:<span aria-hidden="true">♫</span>}
          <span><strong>{s.title}</strong><small>{s.url===headlines[0].url?"مطالعه خبر":page==="video"?"▶ تماشا در طرفداری":s.title.includes("آهنگ")?"♫ شنیدن در طرفداری":"مشاهده در طرفداری"}</small></span>
        </a>)}</div>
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

function EditorialPreview({page}) {
  const [lead, ...others] = headlines;
  const reading = page === "news";
  return <div dir="rtl" className="td-preview">
    
    <div className="td-columns">
      {reading ? <article className="td-card">
        <div className="td-pad">
          <a href="?page=home">صفحه اصلی</a> / اخبار خارجی
          <img onError={imageFallback} src={lead.image} alt=""/><h1>{lead.title}</h1>
          <div className="td-meta">مصطفی پرتو · سه‌شنبه ۲۴ آذر ۱۴۰۵ · ۰۱:۵۲</div>
        </div>

        <div className="td-pad td-copy">
          {articleBlocks.map(([Tag,value],index)=>
            <Tag key={index}>{index === 0 ? <strong>{value}</strong> : value}</Tag>)}
          <a href={lead.url}>خبر اصلی و دیدگاه‌ها در طرفداری</a>
        </div>
      </article> : <section>
        <Feature/>
        <div className="td-grid">{others.slice(0,4).map(s=>
          <a key={s.url} className="td-card" href={s.url}>
            <img onError={imageFallback} loading="lazy" src={s.image} alt=""/><strong>{s.title}</strong>
          </a>)}</div>
      </section>}
      <aside className="td-card td-list td-pad"><h2>آخرین اخبار</h2>
        {others.map(s=><a href={s.url} key={s.url}>{s.title}</a>)}
      </aside>
    </div>
  </div>;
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
      {["home","news"].includes(page) ? <EditorialPreview page={page}/> : page !== "live" && Object.hasOwn(sections,page) ? <Browse page={page}/> : <>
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
