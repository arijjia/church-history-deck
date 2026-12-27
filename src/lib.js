const pptxgen = require("pptxgenjs");
const fs = require("fs");
const pic = (k) => [".jpg", ".png"].map((e) => `${__dirname}/pics/${k}${e}`).find((p) => fs.existsSync(p));

const THEME = {
  name: "Ecclesia Dark",
  headFontFace: "Aptos Black",
  bodyFontFace: "Aptos",
  colors: {
    dk1: "F1ECE2", lt1: "13110F", dk2: "A69E90", lt2: "1F1C18",
    accent1: "D9A441", accent2: "6C9BD9", accent3: "8DB870",
    accent4: "D2604A", accent5: "A688DE", accent6: "3D3830",
    hlink: "6C9BD9", folHlink: "A688DE",
  },
};
// те же цвета в hex — для карт
const HEX = { gold: "D9A441", blue: "6C9BD9", green: "8DB870", red: "D2604A", violet: "A688DE", teal: "4FB3A5", line: "3D3830", bg: "13110F", mute: "A69E90" };
const FOOT = "История христианской Церкви · микроучебник";

// грубая оценка высоты текста (дюймы): кегль fs, ширина w
function est(text, w, fs, sp = 0) {
  const cpl = Math.max(8, Math.floor(w / (fs * 0.0071)));
  const paras = String(text).split("\n");
  let lines = 0;
  for (const p of paras) lines += Math.max(1, Math.ceil((p.length * 1.06) / cpl));
  return (lines * fs * 1.22) / 72 + ((paras.length - 1) * sp) / 72;
}

function mk() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "История христианской Церкви";
  const C = pres.SchemeColor, ST = pres.ShapeType;
  const K = { bg: C.background1, tx: C.text1, mu: C.text2, pn: C.background2,
    gold: C.accent1, blue: C.accent2, green: C.accent3, red: C.accent4, violet: C.accent5, ln: C.accent6 };

  pres.defineSlideMaster({ title: "COVER", background: { color: K.bg } });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: K.bg },
    objects: [
      { text: { text: FOOT, options: { x: 0.6, y: 7.02, w: 6, h: 0.26, fontSize: 9, color: K.mu, margin: 0 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.64, w: 12.13, h: 0.62, fontSize: 26, color: K.tx, align: "left", valign: "top", margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 12.13, y: 7.02, w: 0.6, h: 0.26, fontSize: 9, color: K.mu, align: "right" },
  });

  const h = { pres, K, ST, THEME, est };
  const maps = JSON.parse(fs.readFileSync(__dirname + "/img/maps.json"));
  let sec = "", secColor = K.gold, n = 0, cur = "";
  const PICS = fs.existsSync(__dirname + "/pics.js") ? require("./pics.js") : {}, later = [];
  h.finish = () => later.forEach((f) => f());
  const warn = (m) => console.log(`  ! [${n}] ${cur}: ${m}`);
  h.section = (t, color) => { sec = t; secColor = color || K.gold; pres.addSection({ title: t }); };
  h.secColor = () => secColor;
  h.slide = (title) => {
    n++; cur = title;
    if (title.length > 62) warn(`заголовок ${title.length} знаков — перенесётся на вторую строку`);
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: sec });
    s.addText(title, { placeholder: "title" });
    s._pics = PICS[title];
    if (s._pics) later.push(() => { if (!s._picsDone) console.log(`  ? "${title}": картинки не размещены`); });
    s.addText(sec.toUpperCase(), { x: 0.6, y: 0.36, w: 11, h: 0.24, fontSize: 10, bold: true, color: secColor, charSpacing: 2, margin: 0, isTextBox: true });
    return s;
  };
  h.T = (s, text, x, y, w, hh, o = {}) =>
    s.addText(text, Object.assign({ x, y, w, h: hh, fontSize: 12, color: K.tx, margin: 0, valign: "top", isTextBox: true }, o));
  h.H = (s, text, x, y, w, color) => h.T(s, text, x, y, w, 0.28, { bold: true, fontSize: 13, color: color || secColor });
  h.panel = (s, x, y, w, hh, o = {}) => {
    const opt = { x, y, w, h: hh, rectRadius: o.r ?? 0.07, fill: { color: o.fill || K.pn, transparency: o.tr ?? 0 } };
    if (o.line) opt.line = { color: o.line, width: o.lw ?? 1, dashType: o.dash || "solid" };
    s.addShape(ST.roundRect, opt);
  };
  h.node = (s, x, y, w, hh, title, sub, color, o = {}) => {
    const runs = [{ text: title, options: { bold: o.bold ?? true, fontSize: o.fs || 12, color: o.tc || K.tx, breakLine: !!sub } }];
    if (sub) runs.push({ text: sub, options: { fontSize: o.sfs || 10, color: o.sc || K.mu } });
    s.addText(runs, { shape: ST.roundRect, rectRadius: o.r ?? 0.06, x, y, w, h: hh,
      fill: { color, transparency: o.tr ?? 82 }, line: { color, width: 1, dashType: o.dash || "solid" },
      align: o.align || "center", valign: o.valign || "middle", margin: o.m ?? 4, isTextBox: true });
  };
  h.arrow = (s, x1, y1, x2, y2, color, o = {}) => {
    const line = { color: color || K.mu, width: o.w || 1.25, dashType: o.dash || "solid" };
    if (!o.noHead) line.endArrowType = "triangle";
    s.addShape(ST.line, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), flipH: x2 < x1, flipV: y2 < y1, line });
  };
  h.path = (s, pts, color, o = {}) => {
    for (let i = 0; i < pts.length - 1; i++)
      h.arrow(s, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, Object.assign({}, o, { noHead: i !== pts.length - 2 || o.noHead }));
  };
  h.dot = (s, x, y, color, d = 0.12) => s.addShape(ST.ellipse, { x, y, w: d, h: d, fill: { color } });

  // вводный абзац; возвращает нижнюю границу
  h.lead = (s, text, x = 0.6, y = 1.45, w = 12.13, o = {}) => {
    const fsz = o.fs || 12.5, hh = est(text, w, fsz) + 0.05;
    h.T(s, text, x, y, w, hh, { fontSize: fsz, color: o.c || K.tx });
    return y + hh + (o.gap ?? 0.16);
  };
  // одна карточка: заголовок (Aptos bold) + текст полными предложениями
  h.card = (s, x, y, w, hh, title, body, color, o = {}) => {
    h.panel(s, x, y, w, hh);
    h.dot(s, x + 0.18, y + 0.2, color || secColor);
    const th = est(title, w - 0.58, 13) > 0.3 ? 0.5 : 0.28;
    h.T(s, title, x + 0.4, y + 0.11, w - 0.58, th, { bold: true, fontSize: 13, color: color || secColor });
    h.T(s, body, x + 0.18, y + 0.2 + th, w - 0.36, hh - th - 0.28, { fontSize: o.fs || 11.5, paraSpaceAfter: 5 });
  };
  const cardNeed = (it, w, fsz) => (est(it[0], w - 0.58, 13) > 0.3 ? 0.5 : 0.28) + 0.3 + est(it[1], w - 0.36, fsz, 5);
  // сетка карточек: items = [[заголовок, текст, цвет?], ...]; высоты рядов — по содержимому
  // вертикальные строки: слева заголовок, справа текст; справа колонка портретов (если заданы в pics.js)
  const rowsFit = (items, w, H) => {
    const tw = 2.6, bw = w - tw - 0.75;
    for (const [fsz, pad, gap] of [[13, 0.18, 0.07], [12.5, 0.18, 0.07], [12, 0.18, 0.07], [11.5, 0.18, 0.07], [11, 0.18, 0.07], [10.5, 0.18, 0.07], [10, 0.18, 0.07], [10, 0.11, 0.05]]) {
      if (items.length >= 6 && fsz > 11) continue; // шесть и больше строк: основной текст не крупнее 11
      const avail = H - gap * (items.length - 1);
      const need = items.map((it) => Math.max(est(it[0], tw, 13), est(it[1], bw, fsz, 5)) + pad);
      const tot = need.reduce((a, b) => a + b, 0);
      if (tot <= avail) return { tw, bw, gap, fsz, need, tot, avail };
    }
    return null;
  };
  const picGeom = (n, H) => { const ph = Math.min((H - n * 0.44 - (n - 1) * 0.12) / n, 3.0); return { ph, pw: ph * 0.8 }; };
  h.pics = (s, list, xr, y, H) => {
    const { ph, pw } = picGeom(list.length, H);
    list.forEach(([key, name, sub], i) => {
      const yy = y + i * (ph + 0.44 + 0.12);
      s.addImage({ path: pic(key), x: xr - pw, y: yy, w: pw, h: ph, altText: name });
      h.T(s, [{ text: name, options: { bold: true, color: K.tx, breakLine: !!sub } }].concat(sub ? [{ text: sub, options: { color: K.mu } }] : []),
        xr - pw, yy + ph + 0.05, pw, 0.36, { fontSize: 9, fit: "shrink" });
    });
    s._picsDone = true;
    return pw;
  };
  h.rows = (s, items, x, y, w, H, color) => {
    let pics = s._pics && !s._picsDone && w > 12 ? s._pics : null, f = null, rw = w;
    if (pics) { rw = w - picGeom(pics.length, H).pw - 0.22; f = rowsFit(items, rw, H); if (!f) { pics = null; rw = w; } }
    if (!f) f = rowsFit(items, rw, H);
    if (!f) return null;
    if (pics) h.pics(s, pics, x + w, y, H);
    const extra = Math.min((f.avail - f.tot) / items.length, 0.45);
    let yy = y;
    items.forEach((it, i) => {
      const rh = f.need[i] + extra, c = it[2] || color || secColor;
      h.panel(s, x, yy, rw, rh);
      h.dot(s, x + 0.18, yy + rh / 2 - 0.06, c);
      h.T(s, it[0], x + 0.4, yy, f.tw, rh, { bold: true, fontSize: 13, color: c, valign: "middle" });
      h.T(s, it[1], x + 0.55 + f.tw, yy, f.bw, rh, { fontSize: f.fsz, valign: "middle", paraSpaceAfter: 5 });
      yy += rh + f.gap;
    });
    return yy - f.gap;
  };
  h.cards = (s, items, o = {}) => {
    const x = o.x ?? 0.6, y = o.y ?? 1.45, w = o.w ?? 12.13, H = o.h ?? (6.82 - y), cols = o.cols || 3, gap = o.gap ?? 0.14;
    if (w > 8 && !o.grid) {
      const r = h.rows(s, items, x, y, w, H, o.color);
      if (r) return r;
      if (items.length > cols) console.log(`  ~ [${n}] ${cur}: строки не помещаются (H=${H.toFixed(2)}), оставлена сетка`);
    }
    const cw = (w - gap * (cols - 1)) / cols, rows = Math.ceil(items.length / cols), avail = H - gap * (rows - 1);
    let fsz, need;
    for (fsz of [12, 11.5, 11, 10.5, 10]) {
      need = [];
      for (let r = 0; r < rows; r++) need.push(Math.max(...items.slice(r * cols, r * cols + cols).map((it) => cardNeed(it, cw, fsz))));
      if (need.reduce((a, b) => a + b, 0) <= avail) break;
    }
    const tot = need.reduce((a, b) => a + b, 0);
    if (tot > avail * 1.01) warn(`карточки не помещаются: нужно ${tot.toFixed(2)}", есть ${avail.toFixed(2)}"`);
    const extra = o.tight ? 0 : Math.max(0, avail - tot) / rows;
    let yy = y;
    for (let r = 0; r < rows; r++) {
      const rh = tot > avail ? (need[r] * avail) / tot : need[r] + extra;
      items.slice(r * cols, r * cols + cols).forEach((it, c) =>
        h.card(s, x + c * (cw + gap), yy, cw, rh, it[0], it[1], it[2] || o.color, { fs: fsz }));
      yy += rh + gap;
    }
    return yy - gap;
  };
  // абзацы: строка или [жирное начало, текст]
  h.paras = (s, items, x, y, w, hh, o = {}) => {
    const runs = [], sp = o.sp ?? 7, fsz = o.fs || 12;
    let need = 0;
    items.forEach((it, i) => {
      const last = i === items.length - 1;
      if (Array.isArray(it)) {
        runs.push({ text: it[0] + " ", options: { bold: true, color: it[2] || o.hc || secColor, paraSpaceAfter: sp } });
        runs.push({ text: it[1], options: { color: K.tx, breakLine: !last, paraSpaceAfter: sp } });
        need += est(it[0] + " " + it[1], w, fsz) + sp / 72;
      } else { runs.push({ text: it, options: { color: o.c || K.tx, breakLine: !last, paraSpaceAfter: sp } }); need += est(it, w, fsz) + sp / 72; }
    });
    if (need > hh * 1.02) warn(`абзацы не помещаются: нужно ${need.toFixed(2)}", есть ${hh.toFixed(2)}"`);
    return h.T(s, runs, x, y, w, hh, { fontSize: fsz });
  };
  h.thesis = (s, text, label) => {
    h.panel(s, 0.6, 6.26, 12.13, 0.56);
    if (est(text, 10.9, 11.5) > 0.5) warn("тезис длиннее двух строк");
    h.T(s, [
      { text: (label || "СУТЬ") + "   ", options: { bold: true, color: secColor, fontSize: 10, charSpacing: 2 } },
      { text, options: { color: K.tx } },
    ], 0.82, 6.26, 11.7, 0.56, { valign: "middle", fontSize: 11.5 });
  };
  h.stat = (s, x, y, w, hh, big, label, desc, color) => {
    h.panel(s, x, y, w, hh);
    h.T(s, big, x + 0.2, y + 0.16, w - 0.4, 0.55, { fontFace: "Aptos Black", fontSize: 26, color: color || secColor });
    h.T(s, label, x + 0.2, y + 0.78, w - 0.4, 0.28, { bold: true, fontSize: 12.5 });
    h.T(s, desc, x + 0.2, y + 1.08, w - 0.4, hh - 1.16, { fontSize: 11, color: K.mu });
  };
  // таблица: первая строка — шапка; высоты строк по содержимому
  h.table = (s, x, y, cw, rows, o = {}) => {
    const tw = cw.reduce((a, b) => a + b, 0), H = o.h;
    let fsz, hs;
    for (fsz of o.fs ? [o.fs] : [11.5, 11, 10.5, 10, 9.5]) {
      hs = rows.map((r, i) => Math.max(...r.map((c, j) => est(c, cw[j] - 0.2, i === 0 ? 10 : fsz))) + 0.14);
      if (!H || hs.reduce((a, b) => a + b, 0) <= H) break;
    }
    const tot = hs.reduce((a, b) => a + b, 0);
    if (H && tot > H * 1.01) warn(`таблица не помещается: нужно ${tot.toFixed(2)}", есть ${H.toFixed(2)}"`);
    const extra = H && !o.tight ? Math.max(0, H - tot) / rows.length : 0;
    let yy = y;
    rows.forEach((r, i) => {
      const rh = hs[i] + extra, head = i === 0;
      if (head) h.panel(s, x, yy, tw, rh, { r: 0.04 });
      let xx = x;
      r.forEach((c, j) => {
        h.T(s, c, xx + 0.1, yy, cw[j] - 0.2, rh, { valign: "middle", fontSize: head ? 10 : fsz, bold: head || j === 0,
          color: head ? K.mu : j === 0 ? (o.c0 || secColor) : K.tx, charSpacing: head ? 1 : 0 });
        xx += cw[j];
      });
      if (!head && i < rows.length - 1) s.addShape(ST.line, { x, y: yy + rh, w: tw, h: 0, line: { color: K.ln, width: 0.75 } });
      yy += rh;
    });
    return yy;
  };
  // карта из img/, вписанная в рамку; возвращает фактический прямоугольник
  h.map = (s, name, x, y, w, maxH) => {
    const a = maps[name].aspect;
    let ww = w, hh = w / a;
    if (maxH && hh > maxH) { hh = maxH; ww = hh * a; }
    const xx = x + (w - ww) / 2;
    s.addImage({ path: `${__dirname}/img/${name}.png`, x: xx, y, w: ww, h: hh, altText: "Схематичная карта: " + name });
    return { x: xx, y, w: ww, h: hh, b: y + hh };
  };
  // легенда карты: [[цвет hex, подпись], ...] — столбиком
  h.legend = (s, items, x, y, w, o = {}) => {
    let yy = y; const fsz = o.fs || 10.5;
    items.forEach(([col, t]) => {
      const hh = Math.max(0.24, est(t, w - 0.3, fsz) + 0.04);
      s.addShape(ST.roundRect, { x, y: yy + 0.04, w: 0.18, h: 0.18, rectRadius: 0.03, fill: { color: col } });
      h.T(s, t, x + 0.28, yy, w - 0.28, hh, { fontSize: fsz });
      yy += hh + (o.gap ?? 0.05);
    });
    return yy;
  };
  // горизонтальная шкала времени: items = [[год, подпись, цвет?], ...]
  h.timeline = (s, items, y, o = {}) => {
    const x = o.x ?? 0.6, w = o.w ?? 12.13, step = w / items.length, hh = o.h || 1.2;
    s.addShape(ST.line, { x, y: y + 0.42, w, h: 0, line: { color: K.ln, width: 1.5 } });
    items.forEach(([yr, t, col], i) => {
      const cx = x + i * step;
      h.T(s, yr, cx, y, step - 0.1, 0.3, { bold: true, fontSize: o.yfs || 13, color: col || secColor });
      h.dot(s, cx, y + 0.36, col || secColor);
      h.T(s, t, cx, y + 0.6, step - 0.12, hh - 0.6, { fontSize: o.fs || 10.5 });
    });
  };
  // галерея: items = [[ключ картинки, имя, даты, описание], ...] — колонками
  h.gallery = (s, items, y, o = {}) => {
    const n = items.length, gap = 0.16, cw = (12.13 - gap * (n - 1)) / n, iw = Math.min(cw, o.iw || 2.0), ih = iw * 1.25, fsz = o.fs || (n > 6 ? 10 : 10.5);
    items.forEach(([key, name, dates, desc], i) => {
      const x = 0.6 + i * (cw + gap);
      if (!pic(key)) { warn("нет картинки " + key); return; }
      s.addImage({ path: pic(key), x, y, w: iw, h: ih, altText: name });
      const nh = est(name, cw, 12) > 0.28 ? 0.44 : 0.24;
      h.T(s, name, x, y + ih + 0.1, cw, nh, { bold: true, fontSize: 12, color: secColor });
      let yy = y + ih + 0.12 + nh;
      if (dates) { h.T(s, dates, x, yy, cw, 0.2, { fontSize: 9.5, color: K.mu }); yy += 0.24; }
      const dh = est(desc, cw, fsz) + 0.05;
      if (yy + dh > (o.bottom || 6.82) + 0.02) warn(`галерея: текст «${name}» не помещается`);
      h.T(s, desc, x, yy, cw, dh, { fontSize: fsz });
    });
  };
  // раздел-разворот
  h.divider = (num, title, text, color) => {
    n++; cur = title;
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: sec });
    h.T(s, num, 0.6, 1.9, 4, 1.3, { fontFace: "Aptos Black", fontSize: 80, color: color || secColor });
    const dp = null, has = false;
    if (has) s.addImage({ path: dp, x: 9.73, y: 1.9, w: 3.0, h: 3.75, altText: "Иллюстрация к разделу " + num });
    h.T(s, title, 0.6, 3.35, has ? 8.8 : 11.5, 1.2, { fontFace: "Aptos Black", fontSize: has ? 32 : 36 });
    h.T(s, text, 0.6, 4.7, has ? 8.6 : 9.6, 1.6, { fontSize: 14, color: K.mu });
    return s;
  };
  h.count = () => n;
  return h;
}
module.exports = { mk, THEME, HEX };
