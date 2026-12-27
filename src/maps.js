// Рендер всех карт презентации -> img/*.png + img/maps.json
const { renderMap } = require("./map.js");
const { HEX } = require("./lib.js");
const G = HEX.gold, B = HEX.blue, GR = HEX.green, R = HEX.red, V = HEX.violet, T = HEX.teal;
const set = (o) => { const m = {}; for (const k in o) for (const c of o[k].split(" ")) m[c] = k; return m; };
const by = (m, col) => (c) => col[m[c]] || null;
const MED = [-11, 23, 62, 52];

const maps = {
  // 0a. Бытие 1–11: Эдем, Арарат, Вавилон и «таблица народов»
  m_genesis1: { res: 50, w: 2400, bbox: [10, 11, 62, 45],
    color: by(set({ a: "IRQ SYR SAU YEM OMN JOR KWT ARE QAT", b: "EGY SDN ETH ERI LBY ISR PSX LBN SSD DJI", c: "TUR GRC CYP ARM GEO AZE BGR MKD ALB" }), { a: "7A5E2A", b: "7A3B30", c: "3E5A80" }),
    arrows: [
      { from: [44.3, 39.5], to: [44.4, 33.2], color: "F4EFE6", bend: 0.12, dash: true },
      { from: [44.0, 32.6], to: [33.5, 38.6], color: B, bend: -0.18 }, { from: [44.0, 32.4], to: [32.0, 27.5], color: R, bend: 0.12 },
      { from: [44.6, 32.2], to: [46.5, 22.0], color: G, bend: -0.15 },
    ],
    labels: [
      { lon: 31, lat: 40.6, text: "ИАФЕТ", size: 34, color: "A9C6EE" }, { lon: 27.5, lat: 21.5, text: "ХАМ", size: 34, color: "E8A090" }, { lon: 45.5, lat: 19.5, text: "СИМ", size: 34, color: G },
      { lon: 22.3, lat: 40.6, text: "Иаван", size: 20 }, { lon: 36.5, lat: 39.3, text: "Гомер, Фувал", size: 20 }, { lon: 49.5, lat: 37.0, text: "Мадай", size: 20 },
      { lon: 42.2, lat: 36.3, text: "Ассур", size: 20 }, { lon: 38.2, lat: 34.9, text: "Арам", size: 20 }, { lon: 50.2, lat: 32.2, text: "Елам", size: 20 },
      { lon: 29.5, lat: 27.3, text: "Мицраим", size: 20 }, { lon: 33.5, lat: 16.5, text: "Куш", size: 20 }, { lon: 19, lat: 28.5, text: "Фут", size: 20 },
      { lon: 48.5, lat: 15.8, text: "Иоктан", size: 20 }, { lon: 34.0, lat: 33.4, text: "Ханаан", size: 18 },
    ],
    points: [
      { lon: 44.3, lat: 39.7, text: "Арарат: ковчег", dy: -14 }, { lon: 44.4, lat: 32.5, text: "Вавилон (Сеннаар)", color: G, r: 12, size: 26, dy: 34, anchor: "middle" },
      { lon: 47.6, lat: 30.6, text: "Эдем? Тигр и Евфрат", r: 7, size: 20, dy: 26 },
    ] },
  // 0b. Бытие 12–50: пути патриархов
  m_genesis2: { res: 50, w: 2400, bbox: [27.5, 26.5, 49.5, 39],
    color: by(set({ a: "ISR PSX", b: "IRQ SYR TUR LBN JOR EGY" }), { a: "7A5E2A", b: "4A4232" }),
    arrows: [
      { from: [46.1, 30.96], to: [39.3, 36.7], color: G, bend: -0.22 }, { from: [38.9, 36.7], to: [35.5, 32.5], color: G, bend: -0.12 },
      { from: [35.3, 31.3], to: [39.2, 36.4], color: B, bend: 0.3, dash: true },
      { from: [34.9, 31.5], to: [32.0, 30.8], color: R, bend: 0.25 },
    ],
    labels: [{ lon: 43.3, lat: 34.2, text: "Месопотамия", size: 24, color: "A69E90" }, { lon: 30.2, lat: 28.3, text: "Египет", size: 24, color: "A69E90" },
      { lon: 36.9, lat: 30.2, text: "Ханаан", size: 22, color: G }],
    points: [
      { lon: 46.1, lat: 30.96, text: "Ур Халдейский", dy: 34, anchor: "middle" }, { lon: 39.03, lat: 36.86, text: "Харран", dy: -14, anchor: "middle" },
      { lon: 35.28, lat: 32.21, text: "Сихем", r: 7, size: 20 }, { lon: 35.22, lat: 31.78, text: "Мориа", r: 7, size: 20 },
      { lon: 35.1, lat: 31.53, text: "Хеврон", r: 7, size: 20, anchor: "end", dx: -12 }, { lon: 34.8, lat: 31.2, text: "Вирсавия", r: 7, size: 20, dy: 28, anchor: "middle" },
      { lon: 31.6, lat: 30.7, text: "Гесем", color: R, anchor: "end" }, { lon: 36.3, lat: 33.5, text: "Дамаск", r: 6, size: 18 },
      { lon: 44.4, lat: 32.5, text: "Вавилон", r: 6, size: 18 },
    ] },
  // 1. Иудея и диаспора в I веке
  m_diaspora: { res: 50, w: 2400, bbox: [-2, 24, 56, 47],
    color: by(set({ a: "ISR PSX", b: "EGY SYR LBN TUR GRC ITA IRQ CYP LBY JOR" }), { a: G, b: "5B5343" }),
    points: [
      { lon: 35.2, lat: 31.8, text: "Иерусалим", color: G, r: 12, size: 30, dy: 30 },
      { lon: 29.9, lat: 31.2, text: "Александрия", anchor: "end" }, { lon: 36.2, lat: 36.2, text: "Антиохия" },
      { lon: 12.5, lat: 41.9, text: "Рим", anchor: "end" }, { lon: 44.4, lat: 32.5, text: "Вавилония" },
      { lon: 27.3, lat: 37.9, text: "Эфес", anchor: "end" }, { lon: 22.9, lat: 37.9, text: "Коринф", anchor: "end", dy: 30 },
      { lon: 36.3, lat: 33.5, text: "Дамаск" }, { lon: 21.9, lat: 32.8, text: "Кирена", dy: 34, anchor: "middle" },
      { lon: 35.5, lat: 32.8, text: "Галилея", r: 6, size: 20 }, { lon: 34.9, lat: 36.9, text: "Тарс", anchor: "end", size: 20, r: 6 },
    ] },
  // 2. Распространение христианства в I–II веках
  m_spread: { res: 50, w: 2400, bbox: [-2, 24, 56, 47],
    color: by(set({ a: "ISR PSX", b: "SYR LBN TUR GRC ITA CYP EGY", c: "ARM IRQ TUN FRA MKD" }), { a: G, b: "7A5E2A", c: "4A4232" }),
    arrows: [
      { from: [35.2, 31.8], to: [36.2, 36.0], color: G, bend: -0.2 }, { from: [36.2, 36.2], to: [27.6, 37.9], color: G, bend: -0.15 },
      { from: [27.3, 37.9], to: [23.2, 38.0], color: G, bend: -0.3 }, { from: [22.9, 37.9], to: [12.9, 41.7], color: G, bend: -0.2 },
      { from: [35.2, 31.8], to: [30.3, 31.3], color: R, bend: 0.2 }, { from: [36.2, 36.2], to: [38.6, 37.1], color: B, bend: -0.2 },
      { from: [38.8, 37.2], to: [44.2, 40.0], color: B, bend: -0.2 }, { from: [12.5, 41.9], to: [5.2, 45.5], color: V, bend: -0.2 },
      { from: [12.5, 41.9], to: [10.4, 37.1], color: V, bend: 0.2 },
    ],
    points: [
      { lon: 35.2, lat: 31.8, text: "Иерусалим", color: G, r: 12, size: 28, dy: 36, anchor: "middle" },
      { lon: 29.9, lat: 31.2, text: "Александрия", anchor: "end", dy: 34 }, { lon: 36.2, lat: 36.2, text: "Антиохия", dy: -14, anchor: "end" },
      { lon: 12.5, lat: 41.9, text: "Рим", dy: -14 }, { lon: 27.3, lat: 37.9, text: "Эфес", dy: 34, anchor: "middle" },
      { lon: 22.9, lat: 37.9, text: "Коринф", anchor: "end", dy: 32 }, { lon: 38.8, lat: 37.2, text: "Эдесса", dy: 32 },
      { lon: 44.5, lat: 40.2, text: "Армения", dy: -14 }, { lon: 4.8, lat: 45.8, text: "Лион", anchor: "end" },
      { lon: 10.2, lat: 36.8, text: "Карфаген", anchor: "end", dy: 30 }, { lon: 22.9, lat: 40.6, text: "Фессалоники", anchor: "end", dy: -12, size: 20, r: 6 },
    ] },
  // 3. Этапы христианизации Европы и Ближнего Востока
  m_christianization: { res: 50, w: 2400, bbox: [-24, 10, 62, 71],
    color: by(set({
      a: "ITA GRC TUR SYR LBN ISR PSX JOR EGY TUN LBY DZA MAR ESP PRT FRA CYP MLT ALB MKD ARM GEO ETH ERI HRV SVN BIH MNE KOS BEL LUX CHE AUT",
      b: "IRL GBR DEU NLD IRQ SDN",
      c: "BGR SRB CZE SVK POL HUN RUS UKR BLR DNK NOR SWE ISL ROU MDA",
      d: "FIN EST LVA LTU" }), { a: G, b: R, c: B, d: V }),
    labels: [
      { lon: 44.6, lat: 40.2, text: "301", size: 22 }, { lon: 39.5, lat: 13.5, text: "ок. 330", size: 22 }, { lon: 43.5, lat: 42.3, text: "ок. 326", size: 20 },
      { lon: -8, lat: 53.3, text: "V в.", size: 22 }, { lon: -1.5, lat: 52.6, text: "597", size: 22 }, { lon: 2.5, lat: 47, text: "франки\n496", size: 22 },
      { lon: 25.3, lat: 42.7, text: "864", size: 20 }, { lon: 19.5, lat: 52.2, text: "966", size: 22 }, { lon: 31, lat: 50.2, text: "Русь 988", size: 24 },
      { lon: 19.3, lat: 47.1, text: "1000", size: 20 }, { lon: 15, lat: 61, text: "X–XI вв.", size: 22 }, { lon: 24, lat: 55.3, text: "1387", size: 20 },
      { lon: 10.3, lat: 51, text: "VI–VIII вв.", size: 20 }, { lon: 44, lat: 33.3, text: "Церковь\nВостока", size: 20 }, { lon: 30.5, lat: 17.5, text: "Нубия\nVI в.", size: 20 },
    ] },
  // 4. Пентархия
  m_pentarchy: { res: 50, w: 2400, bbox: MED,
    color: by(set({ rome: "ITA FRA ESP PRT GBR IRL DEU BEL NLD LUX CHE AUT HRV SVN BIH TUN DZA MAR MLT HUN",
      cp: "TUR GRC BGR MKD ALB SRB MNE KOS ROU", alex: "EGY LBY", ant: "SYR LBN IRQ GEO", jer: "ISR PSX JOR", cyp: "CYP" }),
      { rome: R, cp: V, alex: G, ant: B, jer: GR, cyp: T }),
    points: [
      { lon: 12.5, lat: 41.9, text: "РИМ", r: 14, size: 34, anchor: "end" }, { lon: 28.98, lat: 41.0, text: "КОНСТАНТИНОПОЛЬ", r: 14, size: 30, dy: -18, anchor: "middle" },
      { lon: 29.9, lat: 31.2, text: "АЛЕКСАНДРИЯ", r: 14, size: 30, anchor: "end", dy: 40 }, { lon: 36.2, lat: 36.2, text: "АНТИОХИЯ", r: 14, size: 30 },
      { lon: 35.2, lat: 31.8, text: "ИЕРУСАЛИМ", r: 14, size: 30 }, { lon: 33.4, lat: 35.1, text: "Кипр (автокефалия, 431)", r: 6, size: 18, dy: 30, anchor: "middle" },
    ] },
  // 5. После Халкидона: три христианских мира Востока
  m_chalcedon: { res: 50, w: 2600, bbox: [18, 2, 124, 50],
    color: by(set({ ch: "TUR GRC BGR MKD ALB SRB ISR PSX JOR CYP GEO LBN ROU", mia: "EGY ETH ERI ARM SDN", mix: "SYR",
      east: "IRQ IRN", reach: "UZB TKM AFG KGZ TJK CHN MNG" }), { ch: V, mia: G, mix: "B08F66", east: T, reach: "2F5750" }),
    arrows: [
      { from: [44.5, 33.2], to: [58, 37.6], color: T, bend: -0.15 }, { from: [59, 37.8], to: [66.5, 39.6], color: T, bend: -0.1 },
      { from: [67.5, 39.7], to: [107.5, 34.4], color: T, bend: -0.12 }, { from: [44.5, 33.0], to: [75.8, 10.8], color: T, bend: 0.22 },
      { from: [30, 31], to: [38, 15.5], color: G, bend: 0.15 },
    ],
    points: [
      { lon: 28.98, lat: 41.0, text: "Константинополь", dy: -14, anchor: "middle" }, { lon: 29.9, lat: 31.2, text: "Александрия", anchor: "end" },
      { lon: 36.2, lat: 36.2, text: "Антиохия", anchor: "end", dy: 30 }, { lon: 44.5, lat: 33.1, text: "Селевкия-Ктесифон", dy: 34 },
      { lon: 61.8, lat: 37.6, text: "Мерв", dy: 34, anchor: "end" }, { lon: 67, lat: 39.65, text: "Самарканд", dy: -14 },
      { lon: 108.9, lat: 34.3, text: "Чанъань (635)", dy: -14, anchor: "middle" }, { lon: 76.3, lat: 10, text: "Малабар:\nхристиане ап. Фомы", dy: 4 },
      { lon: 38.7, lat: 14.1, text: "Аксум", dy: 34, anchor: "middle" }, { lon: 44.3, lat: 40.2, text: "Эчмиадзин", dy: -14 },
    ] },
  // 6. Арабские завоевания
  m_islam: { res: 50, w: 2400, bbox: [-14, 10, 78, 50],
    color: by(set({ m: "SAU", r: "YEM OMN ARE QAT KWT BHR IRQ SYR LBN ISR PSX JOR EGY LBY IRN", u: "TUN DZA MAR ESP PRT AFG PAK UZB TKM TJK ARM AZE GEO",
      byz: "TUR GRC BGR MKD ALB CYP" }), { m: GR, r: "5E8F4A", u: "3F6A52", byz: V }),
    arrows: [
      { from: [39.6, 24.5], to: [36.4, 33.2], color: "F4EFE6", bend: 0.1 }, { from: [36.3, 33.5], to: [31.3, 30.2], color: "F4EFE6", bend: 0.3 },
      { from: [31, 30], to: [10.5, 35.6], color: "F4EFE6", bend: 0.12 }, { from: [9.5, 35.6], to: [-4.6, 37.6], color: "F4EFE6", bend: 0.15 },
      { from: [-4.5, 38.2], to: [0.2, 46.2], color: "F4EFE6", bend: -0.15, dash: true }, { from: [39.8, 24.8], to: [44.2, 32.8], color: "F4EFE6", bend: -0.15 },
      { from: [44.8, 33.3], to: [58, 36.5], color: "F4EFE6", bend: -0.15 }, { from: [36.5, 34], to: [29.6, 40.6], color: "F4EFE6", bend: -0.2, dash: true },
    ],
    points: [
      { lon: 39.83, lat: 21.42, text: "Мекка", color: GR, anchor: "end" }, { lon: 39.6, lat: 24.47, text: "Медина (622)", color: GR, anchor: "end" },
      { lon: 36.3, lat: 33.5, text: "Дамаск", dy: -12 }, { lon: 35.2, lat: 31.8, text: "Иерусалим (638)", anchor: "end", dy: 14, size: 20, r: 6 },
      { lon: 44.4, lat: 33.3, text: "Багдад (762)", dy: -14 }, { lon: 31.2, lat: 30.0, text: "Фустат", dy: 34, anchor: "middle" },
      { lon: 10.1, lat: 35.7, text: "Кайруан", dy: 34, anchor: "middle" }, { lon: -4.8, lat: 37.9, text: "Кордова", dy: 34, anchor: "middle" },
      { lon: 0.3, lat: 46.6, text: "Пуатье (732)", color: R, dy: -14, anchor: "middle" }, { lon: 28.98, lat: 41.0, text: "Константинополь\n(осады 674–678, 717–718)", color: V, dy: -44, anchor: "middle", size: 20 },
      { lon: 61.8, lat: 37.6, text: "Мерв", dy: -14 },
    ] },
  // 7. Великая схизма: Европа около 1054 года
  m_schism: { res: 50, w: 2200, bbox: [-12, 29, 50, 70],
    color: by(set({ cat: "ITA FRA DEU GBR IRL POL CZE HUN HRV SVN AUT CHE BEL NLD LUX DNK NOR SWE ISL SVK PRT",
      ort: "GRC TUR BGR SRB MKD RUS UKR BLR GEO ROU MDA MNE ALB KOS CYP", isl: "MAR DZA TUN LBY EGY SYR LBN IRQ JOR ISR PSX SAU IRN", mix: "ESP",
      pag: "FIN EST LVA LTU" }), { cat: R, ort: V, isl: "5E8F4A", mix: "B6805A", pag: "4A4232" }),
    points: [
      { lon: 12.5, lat: 41.9, text: "Рим", r: 13, size: 32, anchor: "end" }, { lon: 28.98, lat: 41.0, text: "Константинополь", r: 13, size: 30, dy: -18, anchor: "middle" },
      { lon: 30.5, lat: 50.45, text: "Киев" }, { lon: 4.66, lat: 46.43, text: "Клюни", anchor: "end", size: 20, r: 6 },
      { lon: 16.9, lat: 41.1, text: "Бари", size: 20, r: 6, dy: 30 }, { lon: 35.2, lat: 31.8, text: "Иерусалим", size: 20, r: 6 },
    ],
    labels: [{ lon: -3.8, lat: 39.5, text: "Реконкиста", size: 22 }, { lon: 25, lat: 57.6, text: "язычники", size: 18 }] },
  // 8. Европа после Реформации (около 1600 года)
  m_reformation: { res: 50, w: 2200, bbox: [-12, 34, 42, 70.5],
    color: by(set({ cat: "ITA ESP PRT FRA BEL LUX AUT POL LTU IRL HRV SVN SVK CZE MLT", lut: "DNK NOR SWE FIN EST LVA ISL", ref: "NLD", ang: "GBR",
      mix: "DEU CHE HUN", ort: "RUS UKR BLR ROU MDA GRC BGR SRB MKD MNE GEO CYP", ott: "TUR ALB BIH KOS" }),
      { cat: R, lut: B, ref: GR, ang: V, mix: "8C7C9E", ort: G, ott: "5E8F4A" }),
    points: [
      { lon: 12.65, lat: 51.87, text: "Виттенберг", dy: -12 }, { lon: 6.14, lat: 46.2, text: "Женева", anchor: "end" },
      { lon: 8.54, lat: 47.37, text: "Цюрих", anchor: "end", dy: -8, size: 20, r: 6 }, { lon: 12.5, lat: 41.9, text: "Рим", anchor: "end" },
      { lon: 11.12, lat: 46.07, text: "Тридент", size: 20, r: 6 }, { lon: 1.08, lat: 51.28, text: "Кентербери", dy: 32, anchor: "middle", size: 20 },
      { lon: -3.19, lat: 55.95, text: "Эдинбург", anchor: "end", size: 20, r: 6 }, { lon: 10.9, lat: 48.37, text: "Аугсбург", dy: -8, size: 20, r: 6 },
      { lon: 23.7, lat: 52.1, text: "Брест (уния 1596)", size: 20, r: 6 }, { lon: 7.63, lat: 51.96, text: "Мюнстер", anchor: "end", size: 20, r: 6 },
    ],
    labels: [{ lon: -4.2, lat: 57.2, text: "пресвитериане", size: 17 }, { lon: 2.5, lat: 44.6, text: "гугеноты", size: 18 }, { lon: 24.5, lat: 46.3, text: "Трансильвания", size: 16 }] },
  // 9. Старообрядческие центры
  m_oldbelievers: { res: 50, w: 2600, bbox: [21, 38, 118, 72],
    color: by(set({ rus: "RUS", n: "BLR UKR ROU LVA LTU EST POL MDA KAZ" }), { rus: "5B5343", n: "3A352C" }),
    arrows: [
      { from: [37.6, 55.75], to: [35.3, 63.4], color: B, bend: 0.12 }, { from: [37.6, 55.75], to: [44.6, 56.6], color: R, bend: -0.2 },
      { from: [37.6, 55.75], to: [32.9, 52.7], color: R, bend: 0.15 }, { from: [32.7, 52.6], to: [31.2, 52.55], color: R, bend: 0.3 },
      { from: [45, 56.6], to: [59.6, 57.3], color: R, bend: -0.12 }, { from: [60.5, 57.4], to: [84.5, 50.6], color: R, bend: -0.1 },
      { from: [31, 52.4], to: [106.5, 51.5], color: G, bend: -0.2, dash: true }, { from: [32.5, 52.4], to: [29.2, 45.4], color: G, bend: 0.2 },
    ],
    points: [
      { lon: 37.6, lat: 55.75, text: "Москва", r: 12, size: 24, dy: -6 },
      { lon: 35.7, lat: 65.0, text: "Соловки (1668–1676)", size: 20, color: B, dy: -12 }, { lon: 34.9, lat: 63.3, text: "Выг (поморцы)", size: 20, color: B, anchor: "end" },
      { lon: 53.1, lat: 67.6, text: "Пустозерск (Аввакум, †1682)", size: 20, color: R, dy: -12, anchor: "middle" },
      { lon: 45.0, lat: 56.7, text: "Керженец", size: 20, dy: -12 }, { lon: 32.76, lat: 52.58, text: "Стародубье", size: 20, dy: 32 },
      { lon: 31.18, lat: 52.56, text: "Ветка", size: 20, anchor: "end" }, { lon: 48.5, lat: 52.0, text: "Иргиз", size: 20 },
      { lon: 25.9, lat: 47.95, text: "Белая Криница (1846)", size: 20, color: G, dy: -12 }, { lon: 29.2, lat: 45.2, text: "Дунай: липоване", size: 20, color: G, dy: 30 },
      { lon: 24.1, lat: 56.95, text: "Рига", size: 20, anchor: "end" }, { lon: 60.2, lat: 57.5, text: "Урал: Невьянск", size: 20, dy: -12 },
      { lon: 85.6, lat: 50.3, text: "Алтай: Уймон", size: 20, dy: 32, anchor: "middle" }, { lon: 107.6, lat: 51.5, text: "Забайкалье:\nсемейские", size: 20, color: G, dy: 32, anchor: "middle" },
      { lon: 94.4, lat: 51.7, text: "Тува, Енисей:\nчасовенные", size: 20, dy: -34, anchor: "middle" },
    ] },
  // 10. Мир сегодня: преобладающая традиция
  m_world: { w: 2600, world: true,
    color: by(set({
      cat: "ITA ESP PRT FRA BEL LUX AUT POL LTU IRL HRV SVN SVK MLT HUN MEX GTM BLZ HND SLV NIC CRI PAN CUB DOM HTI COL VEN ECU PER BOL BRA PRY URY ARG CHL PHL TLS AGO COD COG GAB GNQ BDI RWA CMR UGA MOZ MDG CAF PRI CZE CAN LSO TGO BEN GUF NCL SUR",
      pro: "USA GBR DNK NOR SWE FIN ISL EST LVA NLD DEU CHE AUS NZL ZAF NAM BWA ZWE ZMB MWI KEN GHA LBR PNG JAM BHS SWZ FJI SLB VUT GRL TZA NGA SDS GUY TTO KOR FLK",
      ort: "RUS UKR BLR ROU MDA GRC BGR SRB MKD MNE GEO CYP",
      ori: "ARM ETH ERI",
      sun: "TUR SAU ARE QAT KWT OMN YEM SYR JOR PSX EGY LBY TUN DZA MAR MRT MLI NER TCD SDN SOM SOL DJI SEN GMB GIN SLE AFG PAK BGD IDN MYS BRN UZB TKM TJK KGZ KAZ ALB KOS BIH ESH CYN BFA GNB CIV LBN",
      shi: "IRN IRQ AZE BHR",
      jew: "ISR", hin: "IND NPL", bud: "THA MMR KHM LAO LKA BTN MNG JPN TWN VNM", non: "CHN PRK" }),
      { cat: R, pro: B, ort: V, ori: G, sun: "5E8F4A", shi: "2F8F7F", jew: "F4EFE6", hin: "C77B3E", bud: "B08F66", non: "4A4232" }) },
  // 11. Модели отношений религии и государства
  m_state: { w: 2600, world: true,
    color: by(set({
      stc: "GBR DNK ISL GRC MLT CRI ARM GEO ARG ZMB LIE MCO NOR FIN",
      isl: "SAU IRN AFG PAK MRT YEM OMN ARE QAT KWT BHR IRQ EGY LBY TUN DZA MAR JOR SOM SOL MYS BRN BGD SDN DJI COM MDV",
      jew: "ISR", bud: "THA MMR KHM LKA BTN",
      ctl: "CHN PRK VNM LAO CUB ERI TKM",
      sep: "USA FRA MEX TUR IND JPN KOR BRA AUS CAN URY ZAF NZL" }),
      { stc: V, isl: "5E8F4A", jew: "F4EFE6", bud: "B08F66", ctl: R, sep: B }),
    base: "6B6455" },
  // 12. Поместные православные церкви
  m_orthodox: { res: 50, w: 2300, bbox: [8, 28, 60, 62],
    color: by(set({ cp: "TUR", alex: "EGY LBY", ant: "SYR LBN IRQ", jer: "ISR PSX JOR", rus: "RUS BLR", ukr: "UKR", geo: "GEO", srb: "SRB MNE BIH KOS",
      rou: "ROU MDA", bgr: "BGR", cyp: "CYP", grc: "GRC", alb: "ALB", pol: "POL", cz: "CZE SVK", mkd: "MKD", est: "EST LVA LTU FIN" }),
      { cp: V, alex: G, ant: B, jer: GR, rus: R, ukr: "D9C24A", geo: T, srb: "8FA6E0", rou: "E0A070", bgr: "9BC27A", cyp: T, grc: "7FB6D9", alb: "C99AD6", pol: "B6A58C", cz: "8C8474", mkd: "E08FA0", est: "5B5343" }),
    labels: [
      { lon: 45, lat: 57.5, text: "Русская", size: 30 }, { lon: 31.5, lat: 49.2, text: "Украина:\nПЦУ и УПЦ", size: 22 }, { lon: 33, lat: 39.2, text: "Константинопольская", size: 22 },
      { lon: 25, lat: 46, text: "Румынская", size: 20 }, { lon: 25.3, lat: 42.7, text: "Болгарская", size: 18 }, { lon: 20.8, lat: 44.1, text: "Сербская", size: 18 },
      { lon: 22.3, lat: 39.4, text: "Элладская", size: 18 }, { lon: 43.5, lat: 42.1, text: "Грузинская", size: 18 }, { lon: 28.5, lat: 27.5, text: "Александрийская", size: 22 },
      { lon: 39.5, lat: 34.8, text: "Антиохийская", size: 20 }, { lon: 35.5, lat: 30.6, text: "Иерусалимская", size: 18 }, { lon: 19.5, lat: 52.3, text: "Польская", size: 18 },
      { lon: 17.5, lat: 49.3, text: "Чешских земель\nи Словакии", size: 15 }, { lon: 33.2, lat: 34.8, text: "Кипрская", size: 16 }, { lon: 20, lat: 41.0, text: "Алб.", size: 15 }, { lon: 21.9, lat: 41.6, text: "Макед.", size: 14 },
    ] },
};
(async () => {
  require("fs").mkdirSync(__dirname + "/img", { recursive: true });
  const outs = {}, only = process.argv.slice(2);
  for (const k in maps) {
    if (only.length && !only.includes(k)) continue;
    outs[k] = await renderMap(Object.assign({ out: `${__dirname}/img/${k}.png` }, maps[k]));
  }
  const f = __dirname + "/img/maps.json", fs = require("fs");
  const prev = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : {};
  fs.writeFileSync(f, JSON.stringify(Object.assign(prev, outs)));
  console.log(Object.keys(outs).map((k) => `${k} ${outs[k].w}x${outs[k].h}`).join("\n"));
})();
