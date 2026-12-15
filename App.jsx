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
`;

function PreviewNav({page}) {
  return <nav className="td-nav" aria-label="صفحات نمونه">
    {[["home","خانه"],["news","صفحه خبر"],["live","نتایج زنده"]].map(([id,label]) =>
      <a key={id} href={id === "live" ? location.pathname : "?page="+id}
        aria-current={page === id ? "page" : undefined}>{label}</a>)}
  </nav>;
}

function EditorialPreview({page}) {
  const [lead, ...others] = headlines;
  const reading = page === "news";
  return <div dir="rtl" className="td-preview">
    <PreviewNav page={page}/>
    <div className="td-columns">
      {reading ? <article className="td-card">
        <div className="td-pad">
          <a href="?page=home">صفحه اصلی</a> / اخبار خارجی
          <h1>{lead.title}</h1>
          <div className="td-meta">مصطفی پرتو · سه‌شنبه ۲۴ آذر ۱۴۰۵ · ۰۱:۵۲</div>
        </div>
        <img src={lead.image} alt={lead.title}/>
        <div className="td-pad td-copy">
          {articleBlocks.map(([Tag,value],index)=>
            <Tag key={index}>{index === 0 ? <strong>{value}</strong> : value}</Tag>)}
          <a href={lead.url}>خبر اصلی و دیدگاه‌ها در طرفداری</a>
        </div>
      </article> : <section>
        <div className="td-card"><a href="?page=news">
          <img src={lead.image} alt=""/>
          <div className="td-pad"><h1>{lead.title}</h1>{articleBlocks[0][1]}</div>
        </a></div>
        <div className="td-grid">{others.slice(0,4).map(s=>
          <a key={s.url} className="td-card" href={s.url}>
            <img loading="lazy" src={s.image} alt=""/><strong>{s.title}</strong>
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
  return <>
    <style>{editorialCSS}</style>
    <main className="live-main">
      {["home","news"].includes(page) ? <EditorialPreview page={page}/> : <>
      <div className="live-content">
        <PreviewNav page="live"/>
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
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
