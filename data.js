// Local design fixtures. No production API or credentials are required.
export function tehranDay(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const get = type => parts.find(part => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function shiftDay(day, offset) {
  const date = new Date(day + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function formatDay(day, today) {
  const date = new Date(day + "T12:00:00Z");
  const relative = day === today ? "امروز" : day === shiftDay(today, -1) ? "دیروز" : day === shiftDay(today, 1) ? "فردا" : null;
  const title = relative || new Intl.DateTimeFormat("fa-IR", { timeZone: "Asia/Tehran", weekday: "long" }).format(date);
  const label = new Intl.DateTimeFormat("fa-IR", { timeZone: "Asia/Tehran", day: "numeric", month: "long", year: "numeric" }).format(date);
  return title + " • " + label;
}

export function kickoffTime(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).format(new Date(date));
}

const teams = {
  persepolis: ["پرسپولیس", "#d62d3e", "پ"],
  esteghlal: ["استقلال", "#2268c2", "ا"],
  sepahan: ["سپاهان", "#e5ba23", "س"],
  tractor: ["تراکتور", "#b92430", "ت"],
  malavan: ["ملوان بندرانزلی", "#3074ad", "م"],
  foolad: ["فولاد خوزستان", "#cb3131", "ف"],
  real: ["رئال مادرید", "#7352a3", "ر"],
  barca: ["بارسلونا", "#9d294b", "ب"],
  atletico: ["اتلتیکو مادرید", "#c83243", "ا"],
  city: ["منچستر سیتی", "#65a5d1", "م"],
  arsenal: ["آرسنال", "#c53031", "آ"],
  liverpool: ["لیورپول", "#c11d27", "ل"]
};

const competitions = [
  { slug: "iran", name: "لیگ برتر ایران" },
  { slug: "spain", name: "لالیگا اسپانیا" },
  { slug: "england", name: "لیگ برتر انگلیس" }
];

const fixtures = [
  ["iran", "persepolis", "sepahan", "live", 1, 0, "16:30"],
  ["iran", "esteghlal", "tractor", "scheduled", null, null, "19:00"],
  ["iran", "malavan", "foolad", "finished", 2, 2, "14:00"],
  ["spain", "real", "barca", "scheduled", null, null, "22:30"],
  ["spain", "atletico", "real", "live", 0, 0, "18:00"],
  ["england", "city", "arsenal", "live", 2, 1, "20:00"],
  ["england", "liverpool", "city", "scheduled", null, null, "23:00"]
];

export function getFixtures(day, today) {
  const list = day === today ? fixtures : day === shiftDay(today, 1) ? fixtures.filter((_, i) => i % 2 === 1).map(f => [f[0], f[1], f[2], "scheduled", null, null, f[6]]) :
    day === shiftDay(today, -1) ? fixtures.slice(0, 4).map(f => [f[0], f[1], f[2], "finished", 1, 0, f[6]]) : [];
  return list.map(([competition, home, away, status, homeScore, awayScore, time], i) => ({
    id: i + 1, competition, status, homeScore, awayScore,
    kickoff: `${day}T${time}:00+03:30`,
    home: { name: teams[home][0], color: teams[home][1], initial: teams[home][2] },
    away: { name: teams[away][0], color: teams[away][1], initial: teams[away][2] }
  }));
}

export { competitions };
