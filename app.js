"use strict";

/* ───────── Данные ───────── */

const WORKER_URL = "https://script.google.com/macros/s/AKfycbySMLiPodiNzGwaAemDVPCJfkeoUlHrQ14tZVRsxqvOMIGrhENjn1ITlBAKHEVh6mCu/exec";
const PUBLISHED_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTXiFLUMG-vxqP2_TuYsDuSuCxU2sZ1JNmVEgTq9rvwPjEqNcYDZ4bT8Tx_xkYtVjSCRKRPImVRwU0D/pub?gid=235959870&single=true&output=csv";
const CACHE_KEY = "waifuchan_logs_v12_modes";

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
  "Удильщик-гирлянда|Эпическая|По базовому виду|Не указана",
  "Рыба-куранты|Легендарная|Ночь|Не указана"
];

const newYearCatch = new Set(["Снежинка", "Ледышка", "Рыба Дед Мороз", "Шампанское", "Рыба-куранты"]);
const parents = new Map([
  ["Селёдка под шубой", "Сельдь"],
  ["Удильщик-гирлянда", "Удильщик"]
]);
const forms = new Map([...parents].map(([form, base]) => [base, form]));
const masterName = name => parents.get(name) || name;
const hasJournalTime = name => newYearCatch.has(name) || name === "Сельдь";
const festivals = [
  {key:"event", many:"Хэллоуин", names:new Set(["Рыба-тыква","Рыба-призрак","Рыба Франкенштейна"])},
  {key:"newyear", many:"Новый год", names:new Set([...newYearCatch,...parents.keys()])}
];
const festival = item => festivals.find(f=>f.names.has(item.name));
const toneOf = item => festival(item)?.key || rarityKey(item.rarity);
const labelOf = item => festival(item) ? "Ивентовая · "+festival(item).many : item.rarity;
const IMAGE_ALIAS = {
  "Амфора": "amfora",
  "Консервная банка": "banka",
  "Ботинок": "boot",
  "Шампанское": "champagne",
  "Черепаха": "cherepaha",
  "Дельфин": "delfin",
  "Речной дракон": "drakon",
  "Рыба Франкенштейна": "franken",
  "Рыба Дед Мороз": "frost",
  "Удильщик-гирлянда": "garland",
  "Сельдь": "herring",
  "Ледышка": "ice",
  "Иглобрюх": "iglobryuh",
  "Кальмар": "kalmar",
  "Кит": "kit",
  "Старый ключ": "klyuch",
  "Кольцо": "kolco",
  "Краб": "krab",
  "Крокодил": "krokodil",
  "Рыба-куранты": "kuranty",
  "Лобстер": "lobster",
  "Лягушка": "lyagushka",
  "Медуза": "meduza",
  "Осьминог": "osminog",
  "Селёдка под шубой": "seld-shuba",
  "Голубой кит": "sinij_kit",
  "Снежинка": "snow",
  "Чей-то телефон": "telefon",
  "Трезубец": "trezubec",
  "Тропик": "tropik",
  "Якорь": "yakor",
  "Зонтик": "zontik",
  "Рыба-тыква": "tykva",
  "Рыба-призрак": "prizrak",
  "Тюлень": "tyulen",
  "Ракушка": "rakushka",
  "Выдра": "vydra",
  "Устрица": "ustrica",
  "Креветка": "krevetka",
  "Серебряная монета": "moneta",
  "Носок": "nosok",
};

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
  ["Хлеб", "bait-bread"], ["Червь", "bait-worm"], ["Мотыль", "bait-bloodworm"], ["Креветка", "bait-shrimp"],
  ["Блесна", "bait-spoon"], ["Корм для рыбок", "bait-flakes"], ["Магнит", "bait-magnet"], ["Светлячок", "bait-firefly"],
  ["Перламутровая", "bait-pearl"], ["Лунная приманка", "bait-moon"], ["Криль", "bait-krill"]
];
const CHUMS = [["Без", null], ["Хлебная", "ground-crumbs"], ["Пахучая", "ground-scent"], ["Крупная", "ground-heavy"]];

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

let logs = [],allBites=[],biteMode='pool';
function pickBite(m){
 biteMode=m;
 logs=allBites.filter(v=>biteMatches(v,m));
 combos=indexOf(logs);
 render();
}
function showBites(){
 let panel=document.getElementById('bitePanel');
 if(!panel){
   panel=document.createElement('div');panel.id='bitePanel';
   document.querySelector('main').prepend(panel)
 }
 panel.innerHTML=bitePanel(allBites,biteMode,true)
}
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
#bitePanel{margin:0 0 18px}
.biteBar{background:var(--panel);border:1px solid var(--line);padding:12px 16px;border-radius:16px;font-size:14px}
.biteBar label{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;font-weight:600}
.biteBar select{font:inherit;color:var(--text);background:var(--raise);border:1px solid var(--line-strong);border-radius:12px;padding:9px;max-width:100%;min-width:0}
.biteBar small{display:block;margin-top:5px}
.biteDetails summary{color:#ccb3ff;cursor:pointer;margin-top:6px}
.biteDetails p{font-size:13px;color:var(--muted);margin-top:5px}
@media(max-width:530px){.biteBar select{width:100%}.biteBar{padding:10px 12px}}

.r-event{--tone:#ff9f45}
.r-newyear{--tone:#75ceff}
.event-list{margin-top:var(--s6)}
.event-list .group{margin-top:16px}
.event-list h3{display:flex;align-items:center;gap:8px;color:var(--tone);font-size:16px;margin:0 0 10px}
.event-list h3 span{font-weight:400;color:var(--muted)}
.event-list .tile{border-top:2px solid var(--tone)}
.event-list .tile:not(.off) span,.r-newyear .fish-rarity,.r-event .fish-rarity{color:var(--tone)}

  .fish-pic[src^="data:image/webp"],.pic[src^="data:image/webp"]{object-fit:contain;border-radius:22%}
  .fish-meta a {color:#b6cdfb;text-decoration:underline;text-underline-offset:3px}
`;
document.head.append(winterStyle);
const winterPics={"Рыба-куранты":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZTY4MiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2YxOGExNSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNkZjUyM2MiIGQ9Ik0yOCAzNFE0NSAzIDYzIDI5TDU3IDQxTTM4IDY1UTQxIDkyIDY0IDc2TDU2IDYyIi8+PHBhdGggZmlsbD0idXJsKCNhKSIgZD0iTTcwIDQ1UTgzIDMwIDk4IDM0TDkwIDUxTDk4IDcxUTgxIDcwIDcwIDYwUTQxIDg4IDUgNTRRMzAgMTAgNzAgNDVaIi8+PGNpcmNsZSBjeD0iMjQiIGN5PSI0NiIgcj0iNCIgZmlsbD0iIzMyMWYxZCIvPjxjaXJjbGUgY3g9IjU0IiBjeT0iNTIiIHI9IjIzIiBmaWxsPSIjZmZlZmQxIiBzdHJva2U9IiNhNjU0MjEiIHN0cm9rZS13aWR0aD0iNCIvPjxwYXRoIGQ9Ik01NCAzM1YzNk01NCA2OFY3MU0zNSA1MkgzOE03MCA1Mkg3M000MyA0NUw1NCA1MlY0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNzQzNTE1IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==","Рыба Франкенштейна": "data:image/webp;base64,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", "Сельдь": "data:image/webp;base64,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", "Снежинка": "data:image/webp;base64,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", "Ледышка": "data:image/webp;base64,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", "Рыба Дед Мороз": "data:image/webp;base64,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", "Шампанское": "data:image/webp;base64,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", "Селёдка под шубой": "data:image/webp;base64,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", "Удильщик-гирлянда": "data:image/webp;base64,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"};
// Prefer originals from img/. Keep the embedded copy for missing files.
document.addEventListener?.("error",e=>{
  const img=e.target,key=img?.dataset?.seasonal;
  if(!key)return;
  const alternate={snow:"snezhinka",ice:"ledyshka",frost:"dedmoroz",champagne:"shampanskoe",franken:"frankenshtejn"}[key];
  if(alternate&&!img.dataset.retried){
    img.dataset.retried="1";img.src="img/"+alternate+".webp";return;
  }
  delete img.dataset.seasonal;
  const name=Object.keys(winterPics).find(n=>IMAGE_ALIAS[n]===key);
  if(name)img.src=winterPics[name];
},true);
function pic(name, cls = "pic") {
  if(Object.prototype.hasOwnProperty.call(winterPics,name)){
    const alias=IMAGE_ALIAS[name];
    return `<img class="${cls}" src="img/${alias}.webp" data-seasonal="${alias}" alt="" loading="lazy" decoding="async">`;
  }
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
const baitIcon = b => iconFile(BAITS, b) ? `<img class="ico" src="img/${iconFile(BAITS, b)}.webp" alt="">` : svg(NONE_ICON);
const chumIcon = c => iconFile(CHUMS, c) ? `<img class="ico" src="img/${iconFile(CHUMS, c)}.webp" alt="">` : svg(NONE_ICON);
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
  const knownTime = (x,t) => {
    const base = BY_NAME.get(norm(masterName(x.name))) || x;
    return (festival(x) || hasJournalTime(x.name) || !logs.length) &&
      (base.time === "Любое" || base.time.toLowerCase().split("/").includes(t.toLowerCase()));
  };
  const visible=DB.filter(x=>norm(x.name).includes(q) &&
    (!activeNames || activeNames.has(norm(x.name)) || knownTime(x,findTime)));
  function section(r,items,tag){
    if (!items.length) return "";
    return `<section class="group r-${r.key}">
      <${tag}>${r.many}<span>${items.length}</span></${tag}>
      <div class="tiles">${items.map(x => `
        <a class="tile${findTime === ANY && logs.length && !nowNames.has(norm(x.name)) && !knownTime(x,gameClock().time) ? " off" : ""}" href="${fishHref(x.name)}"${x.name === selected ? ' aria-current="true"' : ""}>
          ${pic(x.name)}<span>${esc(x.name)}</span>
        </a>`).join("")}</div>
    </section>`;
  }
  const regular=RARITIES.map(r=>section(r,visible.filter(x=>!festival(x)&&x.rarity===r.id),"h2")).join("");
  const seasonal=festivals.map(f=>section(f,visible.filter(x=>festival(x)===f),"h3")).join("");
  const html=regular+(seasonal?`<section class="event-list"><h2>Ивентовые</h2>${seasonal}</section>`:"");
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
  if (item.name === "Рыба-куранты") parts.push("Морская удочка");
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
    body = `<p class="empty">${allBites.length?'Для этого режима пока нет замеров.':'Замеры ещё не загрузились.'}</p>`;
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
    <div class="fish r-${toneOf(item)}">
      ${pic(item.name, "fish-pic")}
      <div>
        <h1>${esc(item.name)}</h1>
        <p class="fish-rarity">${labelOf(item)}</p>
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
  if (!logs.length) { el.innerHTML = `<p class="empty">${allBites.length?'Для этого режима пока нет замеров.':'Замеры ещё не загрузились.'}</p>`; return; }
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
  if (!logs.length) { el.innerHTML = `<p class="empty">${allBites.length?'Для этого режима пока нет замеров.':'Замеры ещё не загрузились.'}</p>`; return; }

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
      return `<li class="r-${item ? toneOf(item) : "common"}">
        <${tag}${item ? ` href="${fishHref(name)}"` : ""} class="catch-row">
          ${pic(name)}
          <span class="catch-name"><b>${esc(name)}</b><small>${item ? labelOf(item) : "Нет в справочнике"}</small></span>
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
  if (!logs.length) { el.innerHTML = `<p class="empty">${allBites.length?'Для этого режима пока нет замеров.':'Замеры ещё не загрузились.'}</p>`; return; }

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
      <li class="r-${toneOf(x)}"><a href="${fishHref(x.name)}">${pic(x.name)}
        <span><b>${esc(x.name)}</b><small>${esc(s.b)}, ${esc(chumName(s.c).toLowerCase())}</small></span>
        <em>${pct(s.rate)}</em></a></li>`).join("")}</ul>`
      : `<p class="empty">${logs.length?'Для этого времени мало замеров.':allBites.length?'Нет замеров для режима.':'Замеры ещё загружаются.'}</p>`}`;
}

function renderHome() {
  const el = document.getElementById("vHome");
  const total = logs.length;
  const sum = key => combos.reduce((n, g) => n + g[key], 0);
  const species = new Set(logs.map(r => norm(masterName(BY_NAME.get(norm(r.u))?.name||r.u)))).size;
  const group = (key, order) => order.map(v => [v, combos.reduce((n, g) => n + (g[key] === v ? g.total : 0), 0)]);
  const value = n => allBites.length ? num(n) : "—";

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
  showBites();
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
function biteFlag(x){
 const v=norm(x??'');
 return ['да','1','истина','true'].includes(v)?true:['нет','0','false','ложь'].includes(v)?false:null
}
function biteMatches(r,mode){
 if(r.school===true||r.species)return false;
 return mode==='pool'||(r.school===false&&r.bite===(mode==='boost'))
}
function bitePanel(data,mode,detail){
 const list=['pool','regular','boost'], labels=['Все без косяков','Обычный клёв','Большой клёв'];
 const sets=list.map(m=>data.filter(r=>biteMatches(r,m)));
 const sch=data.filter(r=>r.school===true||r.species), both=sch.filter(r=>r.bite===true).length;
 const unknown=sets[0].length-sets[1].length-sets[2].length;
 const sample=sets[list.indexOf(mode)].length;
 const cell=(rs,key)=>{
  if(!rs.length)return '—';
  const n=rs.filter(r=>BY_NAME.get(norm(r.u))?.rarity===key).length;
  return (100*n/rs.length).toLocaleString('ru',{maximumFractionDigits:2})+'% · '+n
 };
 const cmp=detail?`<details class="biteDetails"><summary>Сравнить клёв и посмотреть косяки</summary>
 <table style="width:100%;font-size:13px;text-align:left;margin:12px 0"><thead><tr><th>Поклёвки</th><th>Обычный</th><th>Большой</th></tr></thead>
 <tbody><tr><td>Забросы</td><td>${sets[1].length}</td><td>${sets[2].length}</td></tr>
 ${['Редкая','Эпическая','Легендарная'].map(k=>'<tr><td>'+k+'</td><td>'+cell(sets[1],k)+'</td><td>'+cell(sets[2],k)+'</td></tr>').join('')}</tbody></table>
 <p>Доля и число поклёвок по всем снастям, включая срывы. Группы могут отличаться по наживке, погоде и времени. Это наблюдения, точный бонус игры неизвестен.</p>
 <p>Всего забросов · ${data.length}. Без полной разметки вне известных косяков · ${unknown}. Они входят только в общий расчёт.</p>
 <p>В косяках · ${sch.length}, из них с Большим клёвом · ${both}. Эти забросы исключены из подбора снастей.</p>
 ${DB.map(d=>{const rs=sch.filter(r=>norm(r.species)===norm(d.name));if(!rs.length)return '';
 return '<p>'+d.name+' · поклёвок этого вида '+rs.filter(r=>norm(r.u)===norm(d.name)).length+' из '+rs.length+'</p>'}).join('')}
 </details>`:'';
 return `<div class="biteBar"><label>Режим расчёта<select aria-label="Режим расчёта" onchange="pickBite(this.value)">${list.map((m,i)=>'<option value="'+m+'" '+(mode===m?'selected':'')+'>'+labels[i]+' · '+sets[i].length+'</option>').join('')}</select></label>
 <small>${sample?(mode==='pool'?'Включены старые замеры. Косяки исключены.':'Только размеченные забросы без косяков.'):'Нет замеров для этого режима. Выбери «Все без косяков».'}</small>${cmp}</div>`
}

function parseRawText(raw) {
  const src = String(raw ?? "").trimStart();
  const first = src.split(/[\r\n]/, 1)[0];
  const delimiter = first.match(/^[^\t;,]*([\t;,])/)?.[1] || ",";
  const rows = csvRows(src,delimiter);
  const title=rows[0].map(norm), hasHeader=title[0]==="время";
  const modeCols=['большой клев','косяк','вид косяка'].map(v=>title.indexOf(v));
  const seasonAt=hasHeader?title.indexOf("сезон"):7, weatherAt=hasHeader?title.indexOf("погода"):8;
  const known=(s, options, alias)=> !s ? "" : options[alias[norm(s)]] || "?"+s;
  const yes=s=>["true","истина","1"].includes(norm(s || ""));
  const times = new Map(TIMES.map(t=>[norm(t),t]));
  const baits=new Map(BAITS.map(([v])=>[norm(v),v])), chums=new Map(CHUMS.map(([v])=>[norm(v),v]));
  const out=[];
  for(const row of rows){
    const c=row.map(x=>x.trim()),t=times.get(norm(c[0]));
    if(!t||!c[1]||!c[3])continue;
    const [bi,si,ki]=hasHeader?modeCols:c.length>=18?[15,16,17]:[9,10,11];
    out.push({bite:biteFlag(c[bi]),school:biteFlag(c[si]),species:c[ki]||'',t,b:baits.get(norm(c[1]))||c[1],c:chums.get(norm(c[2]))||c[2]||"Без",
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
  allBites=data;
  logs=data.filter(r=>biteMatches(r,biteMode));
  combos = indexOf(logs);
  setStatus(`${num(allBites.length)} ${plural(allBites.length, "заброс", "заброса", "забросов")} в замерах${note}`);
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
    setStatus(allBites.length
      ? `Не удалось обновить замеры, показываем сохранённые: ${num(allBites.length)}.`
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

/* Снег • Новый год 2026/27. Независим от каталога, изображений и загрузки замеров. */
;(() => {
  const header = document.querySelector('.top-in');
  if (!header || document.getElementById('wf-snow-switch')) return;
  const start = Date.UTC(2026, 11, 1), end = Date.UTC(2027, 0, 11);
  const seasonNow = () => Date.now() + gameOffset() * 60000;
  const key = 'wf_snow_2027';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.id = 'wf-snow';
  canvas.setAttribute('aria-hidden', 'true');
  const button = document.createElement('button');
  button.id = 'wf-snow-switch';
  button.type = 'button';
  button.setAttribute('aria-label', 'Снег');
  button.innerHTML = `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">
    <g id="wf-frost-axis"><path d="M12 1.5v21M9 4l3 3 3-3M9 20l3-3 3 3"/></g>
    <use href="#wf-frost-axis" transform="rotate(60 12 12)"/><use href="#wf-frost-axis" transform="rotate(120 12 12)"/>
    <path class="wf-off" stroke-width="2.5" d="M3 3l18 18"/></svg><span>Снег</span>`;
  const cap = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 154 16" preserveAspectRatio="none">
    <path fill="#82b4df" d="M1 12Q5 6 25 7Q40 -3 59 5Q75 1 86 7Q99 6 108 9Q121 5 136 9L153 10Q131 12 119 11L104 12Q99 16 95 12Q82 10 72 12Q64 17 60 12L37 12Q27 16 23 12Z"/>
    <path fill="#c7e3fb" d="M1 11Q9 5 22 6Q35 -3 55 4Q75 1 85 6Q97 4 108 8Q123 3 137 8L153 10Q133 11 119 10Q107 12 96 10Q84 9 74 11L37 10Q28 14 24 10Z"/>
    <path fill="#f4fcff" d="M4 10Q10 5 22 6Q35 -3 55 4Q75 1 85 6Q97 4 108 8Q124 3 137 8Q119 6 107 10Q94 6 85 8Q69 4 56 7Q39 2 23 8Z"/>
    <ellipse cx="20" cy="7" rx="5" ry="2" fill="#fff"/></svg>`);
  const style = document.createElement('style');
  style.textContent = `
    #wf-snow {position:fixed; left:0; top:0; width:100%; height:100%; pointer-events:none; z-index:4; user-select:none}
    #wf-snow-switch {display:inline-flex; flex:none; align-items:center; justify-content:center;  min-width:42px; height:42px; border-radius:24px; padding:0 13px; border:1px solid var(--line-strong); font-size:13px; font-weight:600; color:var(--muted); background:var(--panel)}
    #wf-snow-switch[aria-pressed="true"] {color:#c5eaff; border-color:#75ceff59; background:linear-gradient(125deg,#75ceff20,#978bff18)}
    #wf-snow-switch[aria-pressed="true"] .wf-off {display:none}
    #wf-snow-switch span {margin-left:7px}
    #wf-snow-switch:hover {border-color:#97d6ff}
    .wf-frost .hero .card,.wf-frost .r-newyear .tile:nth-child(3n+1) {position:relative}
    .wf-frost .hero .card::before,.wf-frost .r-newyear .tile:nth-child(3n+1)::before {
      content:""; position:absolute; top:-10px; left:15px; width:min(40%,154px); height:16px;
      background:url("data:image/svg+xml,${cap}") center/100% 100% no-repeat; pointer-events:none;
    }
    .wf-frost .hero .clock::before {left:auto; right:21px; width:min(32%,112px); height:13px; top:-8px; transform:scaleX(-1)}
    .wf-frost .r-newyear .tile:nth-child(3n+1)::before {width:64%; height:10px; top:-6px; left:7px}
    @media (min-width:601px) {
      .wf-season .top-in {gap:0}
      #wf-snow-switch {margin-left:14px}
      .wf-season .top-in .nav {margin-left:auto}
    }
    @media (max-width:1100px) {
      .wf-season .top-in .brand {flex-direction:column; justify-content:center; align-items:flex-start; gap:0}
    }
    @media (min-width:601px) and (max-width:980px) {
      #wf-snow-switch {margin-left:10px}
      .wf-season .top-in .nav {gap:14px}
      #wf-snow-switch {padding:0}
      #wf-snow-switch span {display:none}
    }
    @media (min-width:601px) and (max-width:860px) {
      .wf-season .top-in .nav img {display:none}
    }
    @media (min-width:601px) and (max-width:700px) {
      .wf-season .top-in {padding-inline:12px}
      .wf-season .top-in .nav {font-size:13px;gap:10px}
      .wf-season .top-in .brand-name {font-size:16px}
    }
    @media (max-width:359px) {
      #wf-snow-switch {padding:0}
      #wf-snow-switch span {display:none}
    }
    @media print {#wf-snow,#wf-snow-switch {display:none!important}}
  `;

  // Векторная снежинка и короткий блик. Геометрия строится только один раз.
  const crystal = new Path2D();
  for (let j=0;j<6;j++) {
    const a=j*Math.PI/3, x=Math.cos(a), y=Math.sin(a);
    crystal.moveTo(0,0); crystal.lineTo(x,y);
    for (const sign of [-1,1]) {
      crystal.moveTo(x*.5,y*.5);
      crystal.lineTo(x*.74-y*.24*sign,y*.74+x*.24*sign);
    }
  }
  const glint = new Path2D('M0 -1 Q.07 -.1 .8 0 Q.07 .1 0 1 Q-.07 .1 -.8 0 Q-.07 -.1 0 -1Z');
  const random = Math.random;
  let preference=store.get(key), frame=0, alarm=0, last=0, tick=0, seconds=0;
  let flakes=[], width=0, height=0, ratio=1;
  function size() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    const narrow=w<700;
    const scale=Math.min(devicePixelRatio||1,narrow?1.5:2,Math.sqrt(3200000/(w*h)));
    if (w===width && h===height && scale===ratio) return;
    width=w; height=h; ratio=scale;
    canvas.width=Math.round(w*scale); canvas.height=Math.round(h*scale);
    const n=Math.min(narrow?44:136,Math.max(24,Math.round(w*h/(narrow?9100:11000))));
    flakes.length=Math.min(flakes.length,n);
    while(flakes.length<n){
      const i=flakes.length, depth=random(), gold=i%29===16;
      flakes.push({x:random(),y:random(),phase:random()*Math.PI*2,depth,
        radius:gold?4.7+random()*1.6:i%9===2?3.2+depth*3: .65+depth*1.3,
        gold,spin:random()*.65-.325, fall:13+depth*26, sway:6+depth*13});
    }
  }
  function draw(t) {
    frame=requestAnimationFrame(draw);
    if (t-tick<1000/30-.35) return;
    const dt=last?Math.min((t-last)/1000,.075):0;
    tick = !tick || t-tick>80 ? t : tick+1000/30;
    last=t; seconds+=dt;
    ctx.resetTransform();
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (!width || !height) return;
    const breeze=3+Math.sin(seconds*.29)*7;
    for(const f of flakes){
      f.y=(f.y+dt*f.fall/(height+24))%1;
      f.x=(1+f.x+dt*breeze*(.65+f.depth)/(width+64))%1;
      const x=f.x*(width+64)-32+f.sway*Math.sin(f.phase+seconds*.61);
      const y=f.y*(height+24)-12;
      const r=f.radius*ratio, sparkle=Math.pow(Math.max(0,Math.sin(seconds*1.18+f.phase)),16);
      const c=f.gold?'#ffda83':'#d2edff';
      ctx.globalAlpha=(.22+f.depth*.32+sparkle*.24)*(f.gold?1.1:1);
      ctx.fillStyle=c;
      if(f.radius<3){
        ctx.setTransform(r,0,0,r,x*ratio,y*ratio);
        ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();
      }else{
        const a=f.phase+seconds*f.spin, u=r*Math.cos(a), v=r*Math.sin(a);
        ctx.setTransform(u,v,-v,u,x*ratio,y*ratio);
        ctx.strokeStyle=c;ctx.lineWidth=.18;ctx.lineCap='round';ctx.stroke(crystal);
        if(sparkle>.08){ctx.globalAlpha=.68*sparkle;ctx.fill(glint)}
      }
    }
  }
  function stop(){
    cancelAnimationFrame(frame); frame=last=tick=0;
  }
  function sync(){
    clearTimeout(alarm);
    const now=seasonNow(), active=now>=start && now<end;
    const on=active && (preference===null ? !motion.matches : preference==='1');
    document.body.classList.toggle('wf-season',active);
    document.body.classList.toggle('wf-frost',on);
    if(!active){
      stop(); canvas.remove(); button.remove(); style.remove(); flakes=[];
      width=height=canvas.width=canvas.height=0;
      return;
    }
    alarm=setTimeout(sync,Math.min(end-now,3600000));
    if(!button.isConnected){document.head.append(style);header.append(button)}
    button.setAttribute('aria-pressed',String(on));
    button.title=on?'Выключить снег':'Включить снег';
    if(!on || document.hidden){
      stop();
      if(!on){canvas.remove();width=height=canvas.width=canvas.height=0}
      return;
    }
    if(!canvas.isConnected)document.body.append(canvas);
    size();
    if(!frame)frame=requestAnimationFrame(draw);
  }
  button.addEventListener('click',()=>{
    preference=button.getAttribute('aria-pressed')==='true'?'0':'1';
    store.set(key,preference); sync();
  });
  window.addEventListener('resize',()=>{if(canvas.isConnected)size()});
  window.addEventListener('storage',e=>{if(e.key===key){preference=e.newValue;sync()}});
  document.addEventListener('change',e=>{if(e.target.matches('[data-zone]'))sync()});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',sync);
  sync();
})();
