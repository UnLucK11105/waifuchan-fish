"use strict";

/* ───────── Данные ───────── */

const WORKER_URL = "https://script.google.com/macros/s/AKfycbySMLiPodiNzGwaAemDVPCJfkeoUlHrQ14tZVRsxqvOMIGrhENjn1ITlBAKHEVh6mCu/exec";
const PUBLISHED_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTXiFLUMG-vxqP2_TuYsDuSuCxU2sZ1JNmVEgTq9rvwPjEqNcYDZ4bT8Tx_xkYtVjSCRKRPImVRwU0D/pub?gid=235959870&single=true&output=csv";
const CACHE_KEY = "waifuchan_logs_v11";

/* Название|Редкость|Время|Наживка */
const RAW = [
  "Плотва|Обычная|Утро/день/вечер|Любая","Карась|Обычная|Любое|Любая",
  "Уклейка|Обычная|Утро/день|Любая","Ёрш|Обычная|Любое|Любая",
  "Густера|Обычная|Вечер/ночь|Любая","Елец|Обычная|Утро/вечер|Любая",
  "Пескарь|Обычная|Утро/день|Любая","Ротан|Обычная|День/вечер|Любая",
  "Краснопёрка|Обычная|День/вечер|Любая","Лягушка|Обычная|Утро/вечер|Любая",
  "Щука|Необычная|Утро/вечер|Любая","Синец|Необычная|Утро/вечер|Любая",
  "Язь|Необычная|Утро/вечер|Любая","Налим|Необычная|Ночь|Любая",
  "Хариус|Необычная|Утро/вечер|Любая","Креветка|Необычная|Любое|Любая",
  "Черепаха|Необычная|День/вечер|Любая","Краб|Необычная|Утро/вечер/ночь|Любая",
  "Ракушка|Необычная|Любое|Любая","Тропик|Необычная|Утро/день|Любая",
  "Иглобрюх|Необычная|Любое|Любая","Шестиполосый Дистиход|Необычная|День|Любая",
  "Нильский слоник|Необычная|Вечер/ночь|Любая","Карп|Редкая|Утро/вечер/ночь|Любая",
  "Микижа|Редкая|Утро/вечер|Любая","Жерех|Редкая|Утро/день|Любая",
  "Карп кои|Редкая|Утро/день|Любая","Выдра|Редкая|Утро/день|Любая",
  "Устрица|Редкая|Любое|Любая","Пиранья|Редкая|День|Любая",
  "Осьминог|Редкая|Вечер/ночь|Любая","Лобстер|Редкая|Вечер/ночь|Любая",
  "Павлиний басс|Редкая|День|Любая","Тетрадон мбу|Редкая|День/вечер|Любая",
  "Кальмар|Редкая|Ночь|Любая","Медуза|Редкая|Вечер/ночь|Любая",
  "Осётр|Эпическая|Утро/ночь|Любая","Толстолобик|Эпическая|День|Любая",
  "Нерка|Эпическая|Утро/вечер|Любая","Удильщик|Эпическая|Ночь|Любая",
  "Акула|Эпическая|День/вечер|Любая","Тюлень|Эпическая|Утро/день|Любая",
  "Кит|Эпическая|Утро/вечер/ночь|Любая","Рыба-капля|Эпическая|Ночь|Любая",
  "Крокодил|Эпическая|Вечер/ночь|Любая","Дельфин|Эпическая|Утро/день|Любая",
  "Золотая рыбка|Эпическая|Утро/вечер|Любая","Мегалодон|Легендарная|День/вечер|Блесна",
  "Речной дракон|Легендарная|Ночь|Лунная приманка","Голубой кит|Легендарная|Утро|Криль",
  "Рыба-ктулху|Легендарная|Ночь|Лунная приманка","Консервная банка|Обычная|Любое|Любая",
  "Носок|Обычная|Любое|Любая","Зонтик|Необычная|Любое|Любая",
  "Ботинок|Необычная|Любое|Любая","Чей-то телефон|Редкая|Любое|Любая",
  "Бутылка с запиской|Необычная|Любое|Любая","Серебряная монета|Редкая|Любое|Любая",
  "Амфора|Редкая|День|Любая","Старый ключ|Редкая|Ночь|Любая",
  "Якорь|Эпическая|Любое|Любая","Кольцо|Эпическая|Вечер|Любая",
  "Корона|Легендарная|Любое|Магнит","Трезубец|Легендарная|Ночь|Магнит/Лунная приманка",
  /* ивентовые: есть в таблице замеров */
  "Рыба-тыква|Необычная|Любое|Любая","Рыба-призрак|Редкая|Вечер/ночь|Любая",
  "Рыба Франкенштейна|Редкая|Любое|Не указана",
  "Сельдь|Обычная|Любое|Не указана",
  "Снежинка|Редкая|Утро/вечер/ночь|Не указана",
  "Ледышка|Редкая|Любое|Не указана",
  "Рыба Дед Мороз|Эпическая|Вечер/ночь|Не указана",
  "Шампанское|Редкая|Любое|Не указана",
  "Селёдка под шубой|Обычная|По базовому виду|Не указана",
  "Удильщик-гирлянда|Эпическая|По базовому виду|Не указана"
];

const newYearCatch = new Set(["Снежинка", "Ледышка", "Рыба Дед Мороз", "Шампанское"]);
const parents = new Map([
  ["Селёдка под шубой", "Сельдь"],
  ["Удильщик-гирлянда", "Удильщик"]
]);
const forms = new Map([...parents].map(([form, base]) => [base, form]));
const masterName = name => parents.get(name) || name;
const hasJournalTime = name => newYearCatch.has(name) || name === "Сельдь";
const IMAGE_ALIAS = {"Рыба Франкенштейна": "franken", "Сельдь": "herring", "Снежинка": "snow", "Ледышка": "ice", "Рыба Дед Мороз": "frost", "Шампанское": "champagne", "Селёдка под шубой": "salad", "Удильщик-гирлянда": "garland", "Рыба-тыква": "tykva", "Рыба-призрак": "prizrak" };

const DB = RAW.map(s => {
  const [name, rarity, time, bait] = s.split("|");
  return { name, rarity, time, bait };
});

const RARITIES = [
  { id: "Легендарная", many: "Легендарные", key: "legend" },
  { id: "Эпическая",   many: "Эпические",   key: "epic" },
  { id: "Редкая",      many: "Редкие",      key: "rare" },
  { id: "Необычная",   many: "Необычные",   key: "uncommon" },
  { id: "Обычная",     many: "Обычные",     key: "common" },
  { id: "Ивентовая",   many: "Ивентовые",   key: "event" }
];
const rarityKey = r => (RARITIES.find(x => x.id === r) || RARITIES[4]).key;

const TIMES = ["Утро", "День", "Вечер", "Ночь"];
const BAITS = [
  ["Хлеб", "1f35e"], ["Червь", "1fab1"], ["Мотыль", "1f41b"], ["Креветка", "1f990"],
  ["Блесна", "1f944"], ["Корм для рыбок", "1f420"], ["Магнит", "1f9f2"], ["Светлячок", "2728"],
  ["Перламутровая", "1fae7"], ["Лунная приманка", "1f319"], ["Криль", "1f30a"]
];
const CHUMS = [["Без", null], ["Хлебная", "1f963"], ["Пахучая", "1fad9"], ["Крупная", "1f33d"]];

const WEATHERS = ["Ясно", "Облачно", "Дождь/снег", "Туман/метель"];
const WEATHER_ALIAS = { "ясно": 0, "облачно": 1, "дождь": 2, "снег": 2, "дождь/снег": 2, "туман": 3, "метель": 3, "туман/метель": 3 };
const SEASONS = ["Весна", "Лето", "Осень", "Зима"];
const SEASON_ALIAS = { "весна": 0, "лето": 1, "осень": 2, "зима": 3 };
const MIN_CASTS = 20;                  // меньше — процентам по погоде и сезону верить нельзя
const norm = s => String(s).toLowerCase().replace(/ё/g, "е").replace(/[‐‑–]/g,"-").replace(/\s+/g," ").trim();
const BY_NAME = new Map(DB.map(x => [norm(x.name), x]));

/* Авторы сайта и замеров */
const AUTHORS = ["UnLucK1", "Yukio_twinZ"];

/* ───────── Часы игры ───────── */

/* Сутки поделены на четыре части по шесть часов. Игра считает их по поясу из профиля игрока,
   поэтому по умолчанию берём пояс устройства и даём указать другой. */
const deviceOffset = () => -new Date().getTimezoneOffset();          // минуты от UTC
let savedOffset = null;                                              // null — как на устройстве
const gameOffset = () => savedOffset === null ? deviceOffset() : savedOffset;
const offsetName = m => "UTC" + (m < 0 ? "−" : "+") + Math.floor(Math.abs(m) / 60) + (m % 60 ? ":" + String(Math.abs(m) % 60).padStart(2, "0") : "");
const CITIES = { 120: "Калининград", 180: "Москва", 240: "Самара", 300: "Екатеринбург", 360: "Омск", 420: "Красноярск", 480: "Иркутск", 540: "Якутск", 600: "Владивосток", 660: "Магадан", 720: "Камчатка" };
const OFFSETS = [...Array(27).keys()].map(i => (i - 12) * 60).concat(210, 270, 330).sort((a, b) => a - b);
const HOURS = { "Утро": [5, 11], "День": [11, 17], "Вечер": [17, 23], "Ночь": [23, 5] };
const hh = h => String(h).padStart(2, "0") + ":00";

function gameClock(now = Date.now()) {
  const d = new Date(now + gameOffset() * 60_000);
  const minutes = d.getUTCHours() * 60 + d.getUTCMinutes();
  const sinceDawn = (minutes - 5 * 60 + 1440) % 1440;
  const time = ["Утро", "День", "Вечер", "Ночь"][Math.floor(sinceDawn / 360)];
  return { time, left: 360 - sinceDawn % 360, position: sinceDawn / 1440, ends: HOURS[time][1] };
}
const duration = min => (min >= 60 ? `${Math.floor(min / 60)} ч ` : "") + `${min % 60} мин`;
const minutesUntil = time => {
  const c = gameClock();
  const steps = (TIMES.indexOf(time) - TIMES.indexOf(c.time) + 4) % 4;
  return steps ? c.left + (steps - 1) * 360 : 0;
};

/* ───────── Состояние ───────── */

const ANY = "*";
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

let logs = [];
let notes = [];                        // записки авторов
let setWeather = "*";
let setSeason = "*";
let combos = [];                       // [{t,b,c,total,chest,shiny,hits:Map}]
let findTime = ANY;                    // фильтр каталога
let setChoice = null;                  // время в «Моём наборе»; null — идти за часами игры
let peek = null;                       // время на главной; null — идти за часами игры
let query = "";
let mySet = { b: ANY, c: ANY };
{
  const v = store.get("wf_offset");
  if (v !== null && v !== "" && OFFSETS.includes(Number(v))) savedOffset = Number(v);
}

function indexOf(list) {
  const m = new Map();
  for (const r of list) {
    const k = `${r.t}|${r.b}|${r.c}`;
    let g = m.get(k);
    if (!g) m.set(k, g = { t: r.t, b: r.b, c: r.c, total: 0, chest: 0, shiny: 0, hits: new Map() });
    g.total++;
    if (r.ch) g.chest++;
    if (r.sh) g.shiny++;
    const u = norm(r.u);
    g.hits.set(u, (g.hits.get(u) || 0) + 1);
  }
  return [...m.values()];
}

/* Все наборы, на которых ловилась находка. Основные — минимум 3 поимки.
   Порядок — по шансу с поправкой на число забросов: 62 из 514 надёжнее, чем 5 из 40. */
function setsFor(name, time = ANY) {
  const key = norm(name);
  const base = logs.length ? caughtCount(name) / logs.length : 0;
  const score = s => (s.hit + 20 * base) / (s.total + 20);
  const all = combos
    .filter(g => (time === ANY || g.t === time) && g.hits.has(key))
    .map(g => ({ t: g.t, b: g.b, c: g.c, total: g.total, hit: g.hits.get(key), rate: g.hits.get(key) / g.total }))
    .sort((a, b) => score(b) - score(a));
  const solid = all.filter(s => s.hit >= 3);
  return solid.length
    ? { main: solid, flukes: all.filter(s => s.hit < 3), weak: false }
    : { main: all, flukes: [], weak: all.length > 0 };
}

const caughtCount = name => combos.reduce((n, g) => n + (g.hits.get(norm(name)) || 0), 0);

/* ───────── Мелочи разметки ───────── */

const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const pct = x => (x * 100).toFixed(1).replace(".", ",") + "%";
const num = n => n.toLocaleString("ru-RU");
const plural = (n, one, few, many) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const fishHref = name => "#/fish/" + encodeURIComponent(name);

const winterStyle=document.createElement('style');
winterStyle.textContent = `
  .fish-pic[src^="data:image/webp"],.pic[src^="data:image/webp"]{object-fit:contain;border-radius:22%}
  .fish-meta a {color:#b6cdfb;text-decoration:underline;text-underline-offset:3px}
`;
document.head.append(winterStyle);
function pic(name, cls = "pic") {
  const file = IMAGE_ALIAS[name] || name;
  return `<img class="${cls}" src="img/${encodeURIComponent(file)}.webp" alt="" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">`;
}

/* Значки разделов, времени суток и погоды — в img/ui */
const art = (name, cls = "ico") => `<img class="${cls}" src="img/ui/${name}.webp" alt="">`;
const timeArt = (t, cls) => art("time-" + TIMES.indexOf(t), cls);
const weatherArt = w => art("weather-" + WEATHERS.indexOf(w));
const seasonArt = v => art("season-" + SEASONS.indexOf(v));

const NONE_ICON = '<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>';
const ALL_ICON = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>';
const svg = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

const iconFile = (list, name) => (list.find(x => x[0] === name) || [])[1];
const baitIcon = b => iconFile(BAITS, b) ? `<img class="ico" src="img/${iconFile(BAITS, b)}.png" alt="">` : svg(NONE_ICON);
const chumIcon = c => iconFile(CHUMS, c) ? `<img class="ico" src="img/${iconFile(CHUMS, c)}.png" alt="">` : svg(NONE_ICON);
const chumName = c => c === "Без" ? "Без прикормки" : c;

function seg(el, value, onPick, anyLabel = "Любое") {
  const now = gameClock().time;
  el.innerHTML = [ANY, ...TIMES].map(t =>
    `<button type="button" data-v="${t}" aria-pressed="${t === value}"${t === now ? ' class="now" title="Сейчас в игре"' : ""}>${t === ANY ? svg(ALL_ICON) : timeArt(t)}<span>${t === ANY ? anyLabel : t}</span></button>`).join("");
  el.onclick = e => {
    const btn = e.target.closest("button");
    if (btn) onPick(btn.dataset.v);
  };
}

function setFindTime(t) {
  findTime = t;
  render();
}

/* ───────── Записки авторов ───────── */

/* Записки берутся с листа «Заметки» той же Google-таблицы: впишите сюда ссылку на него
   (Файл → Поделиться → Опубликовать в интернете → лист «Заметки», формат CSV).
   Пока ссылки нет или лист не читается, показываем запасной файл notes.csv. */
const NOTES_SHEET_URL = "";


/* Столбцы ищем по заголовкам. Чужой лист без них не принимаем, чтобы замеры не стали «записками». */
function parseNotes(text) {
  const [head = [], ...rows] = csvRows(text);
  const [date, about, body] = ["Дата", "О чём", "Текст"].map(name => head.findIndex(h => norm(h) === norm(name)));
  if (body < 0) return null;
  return rows
    .map(r => ({
      date: (r[date] || "").trim(),
      text: (r[body] || "").trim(),
      about: (r[about] || "").split(";").map(x => x.trim()).filter(Boolean)
    }))
    .filter(n => n.text);
}

const notesFor = (...subjects) => {
  const keys = subjects.filter(Boolean).map(norm);
  return notes.filter(n => n.about.some(a => keys.includes(norm(a))));
};

function notesList(list) {
  if (!list.length) return "";
  return `<ul class="notes">${list.map(n => {
    const meta = [n.about.join(", "), n.date].filter(Boolean).join(" · ");
    return `<li>${meta ? `<small>${esc(meta)}</small>` : ""}<p>${esc(n.text)}</p></li>`;
  }).join("")}</ul>`;
}

async function loadNotes(sheet = NOTES_SHEET_URL) {
  const sources = [];
  if (sheet) sources.push(`${WORKER_URL}?url=${encodeURIComponent(sheet)}&_=${Date.now()}`);
  sources.push("notes.csv");
  for (const url of sources) {
    try {
      const list = parseNotes(new TextDecoder().decode(await request(url)));
      if (!list) throw new Error("нет столбца «Текст»");
      notes = list;
      render();
      return;
    } catch (e) {
      console.warn("[записки]", e.message);
    }
  }
}

/* ───────── «Найти рыбу» ───────── */

function renderGrid(selected) {
  const q = norm(query);
  const caughtAt = time => {
    const names = new Set();
    combos.forEach(g => { if (g.t === time) g.hits.forEach((_, k) => names.add(k)); });
    return names;
  };
  const activeNames = findTime === ANY ? null : caughtAt(findTime);
  const nowNames = caughtAt(gameClock().time);
  const knownTime = (x, t) => (hasJournalTime(x.name) || !logs.length) &&
    (x.time === "Любое" || x.time.toLowerCase().split("/").includes(t.toLowerCase()));
  const html = RARITIES.map(r => {
    const items = DB.filter(x => x.rarity === r.id && norm(x.name).includes(q) &&
      (!activeNames || activeNames.has(norm(x.name)) || knownTime(x,findTime) || (!logs.length && (parents.has(x.name) || x.time==="Во время ивента"))));
    if (!items.length) return "";
    return `<section class="group r-${r.key}">
      <h2>${r.many}<span>${items.length}</span></h2>
      <div class="tiles">${items.map(x => `
        <a class="tile${findTime === ANY && logs.length && !nowNames.has(norm(x.name)) && !knownTime(x,gameClock().time) ? " off" : ""}" href="${fishHref(x.name)}"${x.name === selected ? ' aria-current="true"' : ""}>
          ${pic(x.name)}<span>${esc(x.name)}</span>
        </a>`).join("")}</div>
    </section>`;
  }).join("");

  document.getElementById("grid").innerHTML = html ||
    `<p class="empty">Ничего не нашлось. Проверьте название или выберите «Любое» время.</p>`;
}

function slot(label, icon, value) {
  return `<div class="slot">${icon}<span class="slot-label">${label}</span><b>${esc(value)}</b></div>`;
}

function trust(s) {
  if (s.total < MIN_CASTS) return "Меньше 20 забросов на этот набор. Частота пока ненадёжна.";
  if (s.hit >= 10) return "Цифре можно верить: поимок уже много.";
  if (s.hit >= 3) return "Цифра примерная: поимок пока немного.";
  return "Это единичные поимки, на шанс лучше не полагаться.";
}

function rows(list, from) {
  return list.map((s, i) => `
    <li>
      <span class="rank${from && i + from <= 3 ? " rank-" + (i + from) : ""}">${from ? i + from : ""}</span>
      <span class="row-set">${s.t}, ${esc(s.b.toLowerCase())}<small>${esc(chumName(s.c)).toLowerCase()}</small></span>
      <span class="row-num"><b>${pct(s.rate)}</b><small>${s.hit} из ${s.total}</small></span>
    </li>`).join("");
}

/* Клюёт ли находка прямо сейчас, и если нет — когда ждать */
function nowLine(item) {
  const c = gameClock();
  const here = setsFor(item.name, c.time);
  const s = here.main[0];
  if (s && !here.weak && s.total >= MIN_CASTS) {
    return `<p class="now-line"><span><b>Ловили в это время.</b> ${c.time}: ${esc(s.b.toLowerCase())}, ${esc(chumName(s.c).toLowerCase())} — ${pct(s.rate)}.</span></p>`;
  }
  const best = setsFor(item.name).main[0];
  if (!best) return "";
  if (s && (s.total < MIN_CASTS || here.weak)) return `<p class="now-line"><span>В это время — ${s.hit} из ${s.total} на наборе «${esc(s.b)} · ${esc(chumName(s.c))}». Пока мало данных.</span></p>`;
  if (best.total < MIN_CASTS || best.hit < 3) return "";
  const wait = minutesUntil(best.t);
  return `<p class="now-line no"><span><b>${s ? "Сейчас попадается редко." : "Сейчас в замерах не ловилось."}</b>
    ${wait ? `Лучшее время — ${best.t.toLowerCase()}, с ${hh(HOURS[best.t][0])}, через ${duration(wait)}.` : ""}</span></p>`;
}

/* Как часто находка ловится в разный сезон или погоду — только на тех наборах, где она вообще попадалась */
function conditionBlock(item, title, field, values, icon) {
  const key = norm(item.name);
  const where = new Set(combos.filter(g => g.hits.has(key)).map(g => `${g.t}|${g.b}|${g.c}`));
  const stat = values.map(v => ({ v, total: 0, hit: 0 }));
  logs.forEach(r => {
    const row = stat.find(x => x.v === r[field]);
    if (!row || !where.has(`${r.t}|${r.b}|${r.c}`)) return;
    row.total++;
    if (norm(r.u) === key) row.hit++;
  });
  if (!stat.some(x => x.total)) return "";
  return `<h3>${title}</h3><ul class="weather">${stat.map(x => `
    <li${x.total < MIN_CASTS ? ' class="lacking"' : ""}>${icon(x.v)}<span>${x.v}</span>
      <span class="row-num"><b>${x.total ? pct(x.hit / x.total) : "—"}</b><small>${x.total ? `${x.hit} из ${x.total}` : ""}${x.total < MIN_CASTS ? `${x.total ? ", " : ""}мало данных` : ""}</small></span></li>`).join("")}</ul>`;
}

function catchInfo(item) {
  const parent = parents.get(item.name);
  const related = parent || forms.get(item.name);
  const source = parent ? BY_NAME.get(norm(parent)) : item;
  if (!parent && !related && !hasJournalTime(item.name) && item.bait !== "Не указана") {
    const when = item.time === "Любое" ? "Любое время суток" : esc(item.time);
    return when + ". " + (item.bait === "Любая" ? "Подходит любая наживка" : "Наживка: " + esc(item.bait.toLowerCase())) + ".";
  }
  const time = source.time === "Любое" ? "В любое время" : source.time.replaceAll("/", ", ");
  const parts = [parent ? "Клёв базового вида — " + time.toLowerCase() : time];
  if (newYearCatch.has(item.name)) parts.push("до 10 января");
  if (item.bait !== "Не указана") {
    parts.push(item.bait === "Любая" ? "Любая наживка" : "Наживка — " + item.bait.toLowerCase());
  }
  const link = related
    ? `<br>${parent ? "Базовый вид" : "Новогодняя форма"} — <a href="${fishHref(related)}">${esc(related)}</a>`
    : "";
  return parts.map(esc).join(" · ") + link;
}

function renderDetail(item) {
  const el = document.getElementById("detail");
  if (!item) { el.innerHTML = overview(); return; }

  const { main, flukes, weak } = setsFor(item.name, findTime);
  const best = main[0];
  const caught = caughtCount(item.name);
  let body;

  if (!logs.length) {
    body = `<p class="empty">Замеры ещё не загрузились.</p>`;
  } else if (!best) {
    body = `<p class="empty">${findTime === ANY ? "В замерах эта находка пока не попадалась." : `В замерах нет поимок в это время (${findTime.toLowerCase()}).`}</p>
      ${findTime !== ANY ? `<button type="button" class="btn btn-wide" data-anytime>Показать любое время</button>` : ""}`;
  } else {
    const every = Math.max(1, Math.round(1 / best.rate));
    const sparse = weak || best.total < MIN_CASTS;
    const others = main.slice(1);
    body = `
      <h3>${sparse ? "Где ловилось" : "Лучший набор"}</h3>
      <div class="rig">
        ${slot("Время", timeArt(best.t), best.t)}
        ${slot("Наживка", baitIcon(best.b), best.b)}
        ${slot("Прикормка", chumIcon(best.c), chumName(best.c))}
      </div>
      ${sparse ? "" : `<p class="odds">Примерно <b>1 раз из ${every}</b></p>`}
      <p class="odds-note">${pct(best.rate)}, ${best.hit} из ${best.total} ${plural(best.total, "заброса", "забросов", "забросов")}. ${trust(best)}</p>
      <a class="btn btn-wide" href="#/set/${[best.t, best.b, best.c].map(encodeURIComponent).join("/")}">Что ещё клюнет на этот набор</a>
      ${others.length ? `<h3>Другие варианты</h3>
        <ol class="rows">${rows(others.slice(0, 4), 2)}</ol>
        <p class="note">Чем меньше забросов на набор, тем ниже он стоит при близком проценте.</p>
        ${others.length > 4 ? `<details><summary>Ещё ${others.length - 4}</summary><ol class="rows">${rows(others.slice(4), 6)}</ol></details>` : ""}` : ""}
      ${flukes.length ? `<details><summary>Случайные поимки: ${flukes.length} ${plural(flukes.length, "набор", "набора", "наборов")}</summary>
        <ol class="rows">${rows(flukes, 0)}</ol></details>` : ""}`;
  }

  el.innerHTML = `
    <a class="back" href="#/find">Все находки</a>
    <div class="fish r-${rarityKey(item.rarity)}">
      ${pic(item.name, "fish-pic")}
      <div>
        <h1>${esc(item.name)}</h1>
        <p class="fish-rarity">${item.rarity}</p>
        <p class="fish-meta">${catchInfo(item)}<br>В замерах: ${num(caught)} ${plural(caught, "поимка", "поимки", "поимок")}.</p>
      </div>
    </div>
    ${logs.length ? nowLine(item) : ""}
    ${body}
    ${notesList(notesFor(item.name))}
    ${logs.length ? conditionBlock(item, "По сезону", "s", SEASONS, seasonArt) + conditionBlock(item, "По погоде", "w", WEATHERS, weatherArt) : ""}`;

  const any = el.querySelector("[data-anytime]");
  if (any) any.onclick = () => setFindTime(ANY);
}

/* ───────── Выводы из замеров ───────── */

const isTop = name => { const x = BY_NAME.get(name); return x && (x.rarity === "Эпическая" || x.rarity === "Легендарная"); };

/* Сравниваем прикормки только на тех парах «время + наживка», где проверены все четыре. */
function chumEffect() {
  const pairs = new Map();
  combos.forEach(g => {
    const k = g.t + "|" + g.b;
    if (!pairs.has(k)) pairs.set(k, new Map());
    pairs.get(k).set(g.c, g);
  });
  const sum = new Map(CHUMS.map(([c]) => [c, { total: 0, top: 0 }]));
  pairs.forEach(p => {
    if (!CHUMS.every(([c]) => p.has(c))) return;
    CHUMS.forEach(([c]) => {
      const g = p.get(c), s = sum.get(c);
      s.total += g.total;
      g.hits.forEach((n, name) => { if (isTop(name)) s.top += n; });
    });
  });
  return CHUMS.map(([c]) => ({ c, rate: sum.get(c).total ? sum.get(c).top / sum.get(c).total : 0, total: sum.get(c).total }));
}

function legendList() {
  return `<ul class="legends r-legend">${DB.filter(x => x.rarity === "Легендарная").map(x => {
    const s = setsFor(x.name).main[0];
    return `<li><a href="${fishHref(x.name)}">${pic(x.name)}
      <span><b>${esc(x.name)}</b><small>${s ? `${s.t}, ${esc(s.b.toLowerCase())}, ${esc(chumName(s.c).toLowerCase())}` : "пока нет замеров"}</small></span>
      <em>${s ? pct(s.rate) : ""}</em></a></li>`;
  }).join("")}</ul>`;
}

function chumBlock() {
  const eff = chumEffect();
  const max = Math.max(...eff.map(e => e.rate), 0.0001);
  if (!eff.some(e => e.total)) return "";
  return `<ul class="bars">${eff.map(e => `
    <li${e.rate === max ? ' class="hot"' : ""}><span>${chumName(e.c)}</span><i><u style="width:${e.rate / max * 100}%"></u></i><b>${pct(e.rate)}</b></li>`).join("")}</ul>`;
}

function overview() {
  if (!logs.length) return `<p class="empty">Выберите находку слева.</p>`;
  return `
    <h1 class="over-title">Выберите, что хотите поймать</h1>
    <p class="lead">Покажем время, наживку и прикормку, с которыми это ловилось чаще всего.</p>
    <h3>Легендарные: готовые наборы</h3>
    ${legendList()}`;
}

function renderStart() {
  const el = document.getElementById("vStart");
  if (!logs.length) { el.innerHTML = `<p class="empty">Замеры ещё не загрузились.</p>`; return; }
  const eff = chumEffect();
  const big = eff.find(e => e.c === "Крупная");
  const rest = Math.max(...eff.filter(e => e.c !== "Крупная").map(e => e.rate));

  el.innerHTML = `
    <h1>С чего начать</h1>
    <p class="lead">На улов влияют три вещи: время суток, наживка и прикормка. Всё, что написано ниже, посчитано по ${num(logs.length)} забросам игроков.</p>

    <h2>За редким — с крупной прикормкой</h2>
    <p>${big.rate > rest * 2 ? `С ней эпическое и легендарное попадается заметно чаще, чем с любой другой.` : `Вот как часто попадается эпическое и легендарное с разными прикормками.`}</p>
    ${chumBlock()}

    <h2>Легендарные находки</h2>
    ${legendList()}

    ${notes.length ? `<h2>Записки авторов</h2>${notesList(notes)}` : ""}`;
}

/* ───────── «Мой набор» ───────── */

function picks(el, list, value, anyLabel, label, icon, onPick) {
  el.innerHTML = [[ANY], ...list].map(([v]) => `
    <button type="button" data-v="${v}" aria-pressed="${v === value}">
      ${v === ANY ? "" : icon(v)}<span>${v === ANY ? anyLabel : label(v)}</span>
    </button>`).join("");
  el.onclick = e => {
    const btn = e.target.closest("button");
    if (btn) onPick(btn.dataset.v);
  };
}

function setHash() {
  history.replaceState(null, "", "#/set/" + [setChoice || "now", mySet.b, mySet.c, setWeather, setSeason].map(encodeURIComponent).join("/"));
  render();
}

/* Сезон и погоду можно выбрать всегда; под плитками сказано, если записей ещё нет совсем */
function conditionPicks(id, field, values, value, icon, emptyText, onPick) {
  const el = document.getElementById(id);
  picks(el, values.map(v => [v]), value, field === "w" ? "Любая" : "Любой", v => v.replace("/", "/<wbr>"), icon, onPick);
  document.getElementById(id + "Note").textContent =
    logs.length && !logs.some(r => values.includes(r[field])) ? emptyText : "";
}

function renderSet() {
  const { b, c } = mySet;
  const time = setChoice || gameClock().time;
  seg(document.getElementById("setTime"), time, t => { setChoice = t; setHash(); });
  picks(document.getElementById("setBait"), BAITS, b, "Любая", v => v, baitIcon, v => { mySet.b = v; setHash(); });
  picks(document.getElementById("setChum"), CHUMS, c, "Любая", v => v === "Без" ? "Без" : v, chumIcon, v => { mySet.c = v; setHash(); });

  conditionPicks("setSeason", "s", SEASONS, setSeason, seasonArt, "Сезон в замерах пока не записывали.", v => { setSeason = v; setHash(); });
  conditionPicks("setWeather", "w", WEATHERS, setWeather, weatherArt, "Погоду в замерах пока не записывали.", v => { setWeather = v; setHash(); });

  const el = document.getElementById("setResult");
  if (!logs.length) { el.innerHTML = `<p class="empty">Замеры ещё не загрузились.</p>`; return; }

  const pick = v => v === ANY ? "" : v;
  const hint = notesList(notesFor(pick(b), pick(c), pick(setWeather), pick(setSeason)));
  const fits = g => (time === ANY || g.t === time) && (b === ANY || g.b === b) && (c === ANY || g.c === c);
  const casts = list => list.reduce((n, g) => n + g.total, 0);
  const filtered = setWeather !== ANY || setSeason !== ANY;

  let match = (filtered
    ? indexOf(logs.filter(r => (setWeather === ANY || r.w === setWeather) && (setSeason === ANY || r.s === setSeason)))
    : combos).filter(fits);
  const own = casts(match);
  const lacking = filtered && own < MIN_CASTS;   // тогда показываем набор по всем замерам, но без цвета
  if (lacking) match = combos.filter(fits);
  const total = casts(match);

  if (!total) {
    el.innerHTML = `${hint}
      <p class="empty">Такой набор ещё не проверяли. Выберите другую прикормку или время.</p>`;
    return;
  }

  const ignored = [setSeason !== ANY && "сезона", setWeather !== ANY && "погоды"].filter(Boolean).join(" и ");
  const lackNote = !lacking ? "" : `<div class="lack" role="status">
      <b>Недостаточно данных</b>
      <p>${own ? `С такими условиями записано ${own} ${plural(own, "заброс", "заброса", "забросов")}, а нужно хотя бы ${MIN_CASTS}.` : "С такими условиями этот набор ещё не замеряли."} Ниже его улов по всем замерам, без учёта ${ignored}.</p>
    </div>`;

  const counts = new Map();
  let chest = 0, shiny = 0;
  match.forEach(g => {
    chest += g.chest; shiny += g.shiny;
    g.hits.forEach((n, k) => counts.set(k, (counts.get(k) || 0) + n));
  });
  const list = [...counts].sort((x, y) => y[1] - x[1]);
  const max = list[0][1];
  const mixed = b === ANY || c === ANY || time === ANY;

  el.innerHTML = `
    ${hint}
    ${lackNote}
    <dl class="totals">
      <div><dt>Забросов</dt><dd>${num(total)}</dd></div>
      <div><dt>Сундук</dt><dd>${pct(chest / total)}</dd></div>
      <div><dt>Шайни</dt><dd>${pct(shiny / total)}</dd></div>
      <div><dt>Видов</dt><dd>${list.length}</dd></div>
    </dl>
    ${total < 20 ? `<p class="hint">Меньше 20 забросов: проценты могут сильно врать.</p>` : ""}
    ${mixed ? `<p class="note">Здесь сложены разные наборы. Точный шанс видно, когда выбраны и время, и наживка, и прикормка.</p>` : ""}
    <ul class="catch${lacking ? " lacking" : ""}">${list.map(([key, n]) => {
      const item = BY_NAME.get(key);
      const name = item ? item.name : key;
      const tag = item ? "a" : "div";
      return `<li class="r-${item ? rarityKey(item.rarity) : "common"}">
        <${tag}${item ? ` href="${fishHref(name)}"` : ""} class="catch-row">
          ${pic(name)}
          <span class="catch-name"><b>${esc(name)}</b><small>${item ? item.rarity : "Нет в справочнике"}</small></span>
          <i><u style="width:${n / max * 100}%"></u></i>
          <span class="row-num"><b>${pct(n / total)}</b><small>${n} из ${total}</small></span>
        </${tag}>
      </li>`;
    }).join("")}</ul>`;
}

/* ───────── Главная ───────── */

function bars(title, entries) {
  const max = Math.max(...entries.map(e => e[1]), 1);
  return `<div class="card"><h2>${title}</h2><ul class="bars">${entries.map(([name, n]) =>
    `<li><span>${esc(name)}</span><i><u style="width:${n / max * 100}%"></u></i><b>${num(n)}</b></li>`).join("")}</ul></div>`;
}

function conditionCoverage() {
  const parts = [["По сезону", "s", SEASONS], ["По погоде", "w", WEATHERS]]
    .map(([title, field, values]) => [title, values.map(v => [v, logs.filter(r => r[field] === v).length])]);
  const filled = parts.filter(([, counts]) => counts.some(c => c[1]));
  const waiting = parts.length - filled.length;
  return filled.map(([title, counts]) => bars(title, counts)).join("") + (!waiting ? "" : `<div class="card">
    <h2>${waiting === 2 ? "Сезон и погода" : filled[0][1] === parts[0][1] ? "По погоде" : "По сезону"}</h2>
    <p class="lead">Только начинаем записывать. Разбивка появится вместе с первыми замерами.</p></div>`);
}

function renderAuthor() {
  const el = document.getElementById("vAuthor");
  if (!logs.length) { el.innerHTML = `<p class="empty">Замеры ещё не загрузились.</p>`; return; }

  const tested = new Map(combos.map(g => [`${g.t}|${g.b}|${g.c}`, g.total]));
  const now = gameClock().time;
  const order = [now, ...TIMES.filter(t => t !== now)];
  const gaps = order.map(t => ({
    t,
    list: BAITS.flatMap(([b]) => CHUMS.filter(([c]) => !tested.has(`${t}|${b}|${c}`)).map(([c]) => `${b}, ${chumName(c).toLowerCase()}`))
  }));
  const missing = gaps.reduce((n, g) => n + g.list.length, 0);

  const rare = DB.map(x => [x, caughtCount(x.name)]).filter(([, n]) => n < 10).sort((a, b) => a[1] - b[1]);

  const odd = new Map();
  const flag = (what, value) => { const k = `${what}: «${value}»`; odd.set(k, (odd.get(k) || 0) + 1); };
  logs.forEach(r => {
    if (!BY_NAME.has(norm(r.u))) flag("Улов", r.u);
    if (!BAITS.some(x => x[0] === r.b)) flag("Наживка", r.b);
    if (!CHUMS.some(x => x[0] === r.c)) flag("Прикормка", r.c);
    if (r.s && r.s[0] === "?") flag("Сезон", r.s.slice(1));
    if (r.w && r.w[0] === "?") flag("Погода", r.w.slice(1));
  });
  const withWeather = logs.filter(r => WEATHERS.includes(r.w)).length;
  const withSeason = logs.filter(r => SEASONS.includes(r.s)).length;

  el.innerHTML = `
    <h1>Для авторов</h1>
    <p class="lead">Чего не хватает в замерах и как их пополнять.</p>

    <h2>Как добавить замеры</h2>
    <p>Один заброс — одна строка таблицы, столбцы строго в таком порядке:</p>
    <ol class="steps">
      <li><b>Время</b><span>${TIMES.join(", ")}</span></li>
      <li><b>Наживка</b><span>${BAITS.map(x => x[0]).join(", ")}</span></li>
      <li><b>Прикормка</b><span>${CHUMS.map(x => x[0]).join(", ")}</span></li>
      <li><b>Улов</b><span>название, как на сайте</span></li>
      <li><b>Сундук</b><span>флажок</span></li>
      <li><b>Дроп с сундука</b><span>что выпало</span></li>
      <li><b>Шайни</b><span>флажок</span></li>
      <li><b>Сезон</b><span>${SEASONS.join(", ")}</span></li>
      <li><b>Погода</b><span>${WEATHERS.join(", ")}</span></li>
    </ol>
    <p class="note">Сайт сам подхватывает новые строки, код менять не нужно. Подробная инструкция — в файле README на GitHub.</p>

    <h2>Ещё не проверено: ${missing} ${plural(missing, "набор", "набора", "наборов")}</h2>
    ${gaps.map((g, i) => g.list.length ? `<details${i === 0 ? " open" : ""}>
      <summary>${g.t}${g.t === now ? " — сейчас в игре" : ""}: ${g.list.length}</summary>
      <ul class="chips">${g.list.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>` : "").join("")}

    <h2>Меньше десяти поимок</h2>
    ${rare.length ? `<ul class="chips">${rare.map(([x, n]) => `<li><a href="${fishHref(x.name)}">${esc(x.name)} · ${n}</a></li>`).join("")}</ul>` : `<p>Таких нет.</p>`}

    <h2>Опечатки в таблице</h2>
    ${odd.size ? `<ul class="notes">${[...odd].map(([k, n]) => `<li><p>${esc(k)} — ${n} ${plural(n, "строка", "строки", "строк")}</p></li>`).join("")}</ul>` : `<p>Все значения распознаны.</p>`}

    <h2>Сезон и погода</h2>
    <p>Заполняйте эти столбцы в новых строках, старые можно оставить пустыми. Пока на набор с выбранным сезоном или погодой меньше ${MIN_CASTS} забросов, сайт пишет «Недостаточно данных» и показывает улов по всем замерам.</p>
    <p class="note">С сезоном записано: ${num(withSeason)}, с погодой: ${num(withWeather)}, всего забросов: ${num(logs.length)}.</p>

    <h2>Записки</h2>
    <p>Записки пишутся на отдельном листе той же таблицы. Заголовки в первой строке: «Дата», «О чём», «Текст». «О чём» — название рыбы, наживки, прикормки или погоды, несколько через точку с запятой. Если оставить пустым, записка будет только на главной и в разделе новичка.</p>
    ${NOTES_SHEET_URL ? "" : `<p class="note">Лист ещё не подключён, пока показываются записки из файла notes.csv. Чтобы подключить: «Файл → Поделиться → Опубликовать в интернете», выбрать лист «Заметки» и формат CSV, а ссылку вписать в app.js, в строку NOTES_SHEET_URL.</p>`}`;
}

function clockCard() {
  const c = gameClock();
  const time = peek || c.time;
  const rank = x => RARITIES.findIndex(r => r.id === x.rarity);
  const catches = DB
    .map(x => ({ x, s: setsFor(x.name,time).main.find(s=>s.hit>=3&&s.total>=MIN_CASTS) }))
    .filter(o => o.s)
    .sort((a, b) => rank(a.x) - rank(b.x) || b.s.rate - a.s.rate)
    .slice(0, 4);

  return `
    <div class="clock-head">
      <div>
        <p class="clock-kicker">Сейчас в игре</p>
        <p class="clock-name"><b>${c.time}</b></p>
        <p class="clock-left">До ${hh(c.ends)}, осталось ${duration(c.left)}</p>
      </div>
      ${timeArt(c.time)}
    </div>
    <label class="zone">Пояс из профиля игры
      <select data-zone>
        <option value="">Как на устройстве, ${offsetName(deviceOffset())}</option>
        ${OFFSETS.map(m => `<option value="${m}"${m === savedOffset ? " selected" : ""}>${offsetName(m)}${CITIES[m] ? ", " + CITIES[m] : ""}</option>`).join("")}
      </select>
    </label>
    <div class="day">
      <span class="day-mark" style="left:${c.position * 100}%"></span>
      ${TIMES.map(t => `<button type="button" data-peek="${t}" aria-pressed="${t === time}">${t}<small>${HOURS[t][0]}–${HOURS[t][1]}</small></button>`).join("")}
    </div>
    <h2>${time === c.time ? "Самое ценное прямо сейчас" : `Самое ценное: ${time.toLowerCase()}`}</h2>
    ${catches.length ? `<ul class="legends">${catches.map(({ x, s }) => `
      <li class="r-${rarityKey(x.rarity)}"><a href="${fishHref(x.name)}">${pic(x.name)}
        <span><b>${esc(x.name)}</b><small>${esc(s.b)}, ${esc(chumName(s.c).toLowerCase())}</small></span>
        <em>${pct(s.rate)}</em></a></li>`).join("")}</ul>`
      : `<p class="empty">${logs.length?'Для этого времени мало замеров.':'Замеры ещё загружаются.'}</p>`}`;
}

function renderHome() {
  const el = document.getElementById("vHome");
  const total = logs.length;
  const sum = key => combos.reduce((n, g) => n + g[key], 0);
  const species = new Set(logs.map(r => norm(masterName(BY_NAME.get(norm(r.u))?.name||r.u)))).size;
  const group = (key, order) => order.map(v => [v, combos.reduce((n, g) => n + (g[key] === v ? g.total : 0), 0)]);
  const value = n => total ? num(n) : "—";

  el.innerHTML = `
    <div class="hero">
      <div class="card credit">
        <p class="credit-kicker">Справочник по рыбалке в Вайфучан</p>
        <h1 class="authors">${AUTHORS.map(a => `<span>${esc(a)}</span>`).join("")}</h1>
        <p class="credit-text">Сделали этот сайт и собрали замеры, чтобы вы ловили не наугад.</p>
        <p class="big"><b>${value(total)}</b><span>${plural(total, "заброс записан и посчитан", "заброса записаны и посчитаны", "забросов записано и посчитано")}</span></p>
        <dl class="facts">
          <div><dt>наборов проверено</dt><dd>${value(combos.length)}</dd></div>
          <div><dt>видов находок</dt><dd>${value(species)}</dd></div>
          <div><dt>сундуков выпало</dt><dd>${value(sum("chest"))}</dd></div>
          <div><dt>шайни поймано</dt><dd>${value(sum("shiny"))}</dd></div>
        </dl>
      </div>
      <div class="card clock" id="clock">${clockCard()}</div>
    </div>

    <nav class="shortcuts" aria-label="Куда пойти">
      <a href="#/find">${art("nav-find")}<span><b>Найти рыбу</b><small>Когда и на что её ловить</small></span></a>
      <a href="#/set">${art("nav-set")}<span><b>Мой набор</b><small>Что клюнет на ваши снасти</small></span></a>
      <a href="#/start">${art("nav-start")}<span><b>Новичку</b><small>С чего начать рыбалку</small></span></a>
    </nav>
    ${notes.length ? `<section class="section"><h2>Записки авторов</h2>${notesList(notes)}</section>` : ""}
    ${total ? `<section class="section">
      <h2>Сколько собрано</h2>
      <p class="lead">Чем больше забросов на время и наживку, тем точнее проценты по ним.</p>
      <div class="split">
        <div class="stack">
          ${bars("По времени суток", group("t", TIMES))}
          ${bars("По прикормкам", group("c", CHUMS.map(c => c[0])).map(([c, n]) => [chumName(c), n]))}
          ${conditionCoverage()}
        </div>
        ${bars("По наживкам", group("b", BAITS.map(b => b[0])).sort((a, b) => b[1] - a[1]))}
      </div>
    </section>` : ""}`;

  el.querySelector("#clock").onchange = e => {
    if (!e.target.matches("[data-zone]")) return;
    savedOffset = e.target.value === "" ? null : Number(e.target.value);
    store.set("wf_offset", e.target.value);
    peek = null;
    shownTime = gameClock().time;
    renderHome();
  };
  el.querySelector("#clock").onclick = e => {
    const btn = e.target.closest("[data-peek]");
    if (!btn) return;
    peek = btn.dataset.peek === gameClock().time ? null : btn.dataset.peek;
    renderHome();
  };
}

/* ───────── Маршруты ───────── */

function route() {
  const [view = "", ...args] = location.hash.replace(/^#\/?/, "").split("/").map(x => {
    try { return decodeURIComponent(x); } catch { return x; }
  });
  if (view === "set") {
    if (args.length < 3) {
      setChoice=null;mySet={b:ANY,c:ANY};setSeason=ANY;setWeather=ANY;
    } else {
      const [t, b, c, w, season] = args;
      setSeason = SEASONS.includes(season) ? season : ANY;
      setWeather = WEATHERS.includes(w) ? w : ANY;
      setChoice = t === ANY || TIMES.includes(t) ? t : null;
      mySet = { b: BAITS.some(x => x[0] === b) ? b : ANY, c: CHUMS.some(x => x[0] === c) ? c : ANY };
    }
    return { view: "set" };
  }
  if (view === "start") return { view: "start" };
  if (view === "author") return { view: "author" };
  if (view === "find") return { view: "find", item: null };
  if (view === "fish") {
    const item = BY_NAME.get(norm(args[0] || ""));
    return {view:"find", item};
  }
  return { view: "home" };
}

function render() {
  const r = route();
  document.getElementById("vHome").hidden = r.view !== "home";
  document.getElementById("vFind").hidden = r.view !== "find";
  document.getElementById("vSet").hidden = r.view !== "set";
  document.getElementById("vStart").hidden = r.view !== "start";
  document.getElementById("vAuthor").hidden = r.view !== "author";
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.toggleAttribute("aria-current", a.dataset.nav === r.view));
  document.body.classList.toggle("has-fish", !!r.item);
  document.title = r.item ? `${r.item.name} — Рыбалка Вайфучан` : "Рыбалка Вайфучан";

  if (r.view === "find") {
    seg(document.getElementById("findTime"), findTime, setFindTime);
    renderGrid(r.item && r.item.name);
    renderDetail(r.item);
  } else if (r.view === "set") renderSet();
  else if (r.view === "start") renderStart();
  else if (r.view === "author") renderAuthor();
  else renderHome();
}

let gridScroll = 0;
let wasFish = false;
addEventListener("hashchange", e => {
  const oldHash = new URL(e.oldURL).hash;
  const narrow = matchMedia("(max-width: 899px)").matches;
  wasFish = oldHash.startsWith("#/fish/");
  if (oldHash === "#/find") gridScroll = scrollY;
  render();
  const r = route();
  if (narrow) scrollTo(0, r.view === "find" && !r.item && wasFish ? gridScroll : 0);
  else if (r.view !== "find") scrollTo(0, 0);
  else document.getElementById("detail").scrollTop = 0;
});

document.getElementById("search").addEventListener("input", e => {
  query = e.target.value;
  renderGrid(route().item?.name);
});

/* ───────── Загрузка ───────── */

function csvRows(text, separator = ",") {
  const rows = [[""]];
  const src = String(text).replace(/^\uFEFF/, "");
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i], row = rows[rows.length - 1], j = row.length - 1;
    if (quoted) {
      if (ch !== '"') row[j] += ch;
      else if (src[i+1] === '"') { row[j] += '"'; i++; }
      else quoted = false;
    } else if (ch === '"' && !row[j].trim()) {row[j]="";quoted=true;}
    else if (ch === separator) row.push("");
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i+1] === "\n") i++;
      rows.push([""]);
    } else row[j] += ch;
  }
  if (quoted) throw Error("Выгрузка оборвалась внутри поля. Повтори загрузку.");
  return rows;
}
function parseRawText(raw) {
  const src = String(raw ?? "").trimStart();
  const first = src.split(/[\r\n]/, 1)[0];
  const delimiter = first.match(/^[^\t;,]*([\t;,])/)?.[1] || ",";
  const rows = csvRows(src,delimiter);
  const title=rows[0].map(norm), hasHeader=title[0]==="время";
  const seasonAt=hasHeader?title.indexOf("сезон"):7, weatherAt=hasHeader?title.indexOf("погода"):8;
  const known=(s, options, alias)=> !s ? "" : options[alias[norm(s)]] || "?"+s;
  const yes=s=>["true","истина","1"].includes(norm(s || ""));
  const times = new Map(TIMES.map(t=>[norm(t),t]));
  const baits=new Map(BAITS.map(([v])=>[norm(v),v])), chums=new Map(CHUMS.map(([v])=>[norm(v),v]));
  const out=[];
  for(const row of rows){
    const c=row.map(x=>x.trim()),t=times.get(norm(c[0]));
    if(!t||!c[1]||!c[3])continue;
    out.push({t,b:baits.get(norm(c[1]))||c[1],c:chums.get(norm(c[2]))||c[2]||"Без",
      u:BY_NAME.get(norm(c[3]))?.name||c[3],ch:yes(c[4]),sh:yes(c[6]),
      tokens:Number((c[5]||"").match(/токен\D*(\d+)/i)?.[1]||0),
      s:known(c[seasonAt],SEASONS,SEASON_ALIAS),w:known(c[weatherAt],WEATHERS,WEATHER_ALIAS)});
  }
  return out;
}

let fetchId=0;
function setStatus(text, retry=false) {
  const el=document.getElementById("status");
  el.textContent = text;
  if (retry) {
    const btn=document.createElement("button");
    btn.type="button";btn.className="btn";btn.textContent="Повторить";
    btn.onclick=()=>{btn.disabled=true;load()};
    el.append(" ",btn);
  }
}
async function request(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try {
   const res=await fetch(url,{cache:"no-store",signal:controller.signal});
   if(!res.ok)throw Error("HTTP "+res.status);
   return await res.arrayBuffer();
 }finally{clearTimeout(timer)}
}

function apply(data, note) {
  logs = data;
  combos = indexOf(logs);
  setStatus(`${num(logs.length)} ${plural(logs.length, "заброс", "заброса", "забросов")} в замерах${note}`);
  render();
}

async function load() {
  const run=++fetchId;
  try {
    const url = `${WORKER_URL}?url=${encodeURIComponent(PUBLISHED_CSV_URL)}&_=${Date.now()}`;
    const buf=await request(url);
    if(run!==fetchId)return;
    let data = parseRawText(new TextDecoder("utf-8").decode(buf));
    if (!data.length) data = parseRawText(new TextDecoder("windows-1251").decode(buf));
    if (!data.length) throw new Error("пустой ответ");
    store.set(CACHE_KEY, JSON.stringify(data));
    apply(data, ".");
  } catch (e) {
    if(run!==fetchId)return;
    console.warn("[замеры]",e.message);
    setStatus(logs.length
      ? `Не удалось обновить замеры, показываем сохранённые: ${num(logs.length)}.`
      : "Не удалось загрузить замеры.",true);
  }
}

try {
  const saved = JSON.parse(store.get(CACHE_KEY) || "null");
  if (Array.isArray(saved) && saved.length && saved.every(x=>x && TIMES.includes(x.t) && ["u","b","c","s","w"].every(k=>typeof x[k]==="string"))) apply(saved, ", обновляем…");
} catch {}
render();
load();
loadNotes();
setInterval(() => { load(); loadNotes(); }, 600_000);

/* Стрелка часов двигается сама; при смене времени суток перерисовываем экран */
let shownTime = gameClock().time;
setInterval(() => {
  const now = gameClock().time;
  if (now !== shownTime) { shownTime = now; render(); return; }
  const card = document.getElementById("clock");
  if (card && route().view === "home" && !card.contains(document.activeElement)) card.innerHTML = clockCard();
}, 30_000);
