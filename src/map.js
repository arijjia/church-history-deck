// Схематичные карты: страны Natural Earth -> PNG (проекция Equal Earth, центр по bbox)
const fs = require("fs");
const sharp = require("sharp");
const DATA = process.env.NE_DATA || __dirname + "/data";
const cache = {};
function load(res) {
  if (!cache[res]) cache[res] = JSON.parse(fs.readFileSync(`${DATA}/ne${res}.geojson`));
  return cache[res];
}
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
function proj(lon, lat) {
  const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180;
  const t = Math.asin(M * Math.sin(p)), t2 = t * t, t6 = t2 * t2 * t2;
  return [(l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), -t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))];
}
const code = (f) => (f.properties.ADM0_A3 === "SAH" ? "MAR" : f.properties.ADM0_A3);
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** opts: { out, bbox, w, res, world, color(a3), base, stroke, bg,
 *   labels:[{lon,lat,text,size,color}], points:[{lon,lat,text,dx,dy,anchor,color,r,size}],
 *   arrows:[{from:[lon,lat],to:[lon,lat],color,bend,width,dash}] } */
async function renderMap(opts) {
  const { out, bbox = [-170, -56, 190, 84], w = 2400, res = 110 } = opts;
  const g = load(res);
  const lon0 = opts.world ? 0 : (bbox[0] + bbox[2]) / 2;
  const P = (lon, lat) => proj(lon - lon0, lat);
  const yTop = P(lon0, bbox[3])[1], yBot = P(lon0, bbox[1])[1];
  const latW = bbox[1] <= 0 && bbox[3] >= 0 ? 0 : Math.min(Math.abs(bbox[1]), Math.abs(bbox[3])) * Math.sign(bbox[1] || 1);
  const xa = P(bbox[0], latW)[0], xb = P(bbox[2], latW)[0];
  const sx = w / (xb - xa), h = Math.round((yBot - yTop) * sx), k = (w / 2400) * (opts.ts || 1.6);
  const N = (lon, lat) => { const [x, y] = P(lon, lat); return [(x - xa) * sx, (y - yTop) * sx]; };
  const X = (lon, lat) => N(lon, lat).map((v) => v.toFixed(1));
  const base = opts.base || "34312B", stroke = opts.stroke || "13110F";
  const sw = opts.strokeWidth || Math.max(0.6, w / 2400);
  let paths = "";
  for (const f of g.features) {
    const c = code(f);
    if (c === "ATA") continue;
    const fill = (opts.color && opts.color(c, f.properties)) || base;
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    let d = "";
    for (const poly of polys) for (const ring of poly) {
      // в региональных картах пропускаем кольца по ту сторону антимеридиана
      if (!opts.world && Math.abs(ring[0][0] - lon0) > 170) continue;
      d += "M" + ring.map(([lo, la]) => X(lo, la).join(",")).join("L") + "Z";
    }
    if (d) paths += `<path d="${d}" fill="#${fill}" stroke="#${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }
  const txt = (x, y, text, size, color, anchor, weight) => String(text).split("\n").map((ln, i) =>
    `<text x="${x}" y="${(+y + i * size * 1.15).toFixed(1)}" font-family="Aptos, Helvetica, Arial" font-weight="${weight || 700}" font-size="${size.toFixed(1)}" fill="#${color || "F4EFE6"}" text-anchor="${anchor || "middle"}" paint-order="stroke" stroke="#13110F" stroke-width="${(size / 4.5).toFixed(1)}" stroke-linejoin="round">${esc(ln)}</text>`).join("");
  let over = "", defs = "";
  (opts.arrows || []).forEach((a, i) => {
    const [x1, y1] = N(...a.from), [x2, y2] = N(...a.to), col = a.color || "F4EFE6";
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, b = a.bend ?? 0.18;
    const cx = mx - (y2 - y1) * b, cy = my + (x2 - x1) * b, wd = (a.width || 5) * k;
    defs += `<marker id="m${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L10,5L0,10Z" fill="#${col}"/></marker>`;
    over += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#13110F" stroke-width="${wd + 4 * k}" stroke-linecap="round" opacity="0.55"/>`;
    over += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#${col}" stroke-width="${wd}" stroke-linecap="round" ${a.dash ? `stroke-dasharray="${12 * k},${10 * k}"` : ""} marker-end="url(#m${i})"/>`;
  });
  for (const L of opts.labels || []) { const [x, y] = X(L.lon, L.lat); over += txt(x, y, L.text, (L.size || 24) * k, L.color); }
  for (const p of opts.points || []) {
    const [x, y] = N(p.lon, p.lat), r = (p.r || 9) * k, size = (p.size || 24) * k;
    over += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#${p.color || "F4EFE6"}" stroke="#13110F" stroke-width="${3 * k}"/>`;
    if (p.text) {
      const an = p.anchor || "start", dx = (p.dx ?? (an === "start" ? 14 : an === "end" ? -14 : 0)) * k, dy = (p.dy ?? 8) * k;
      over += txt((x + dx).toFixed(1), (y + dy).toFixed(1), p.text, size, p.tc || "F4EFE6", an, p.weight);
    }
  }
  const bg = opts.bg ? `<rect width="100%" height="100%" fill="#${opts.bg}"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${bg}${paths}${over}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(out);
  return { w, h, aspect: w / h };
}
module.exports = { renderMap };
