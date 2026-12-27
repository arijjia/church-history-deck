// Картинки для слайдов: символы (рисуются здесь) и портреты из pics_src/ -> pics/*.png (480x600, скруглённые углы)
const sharp = require("sharp"), fs = require("fs");
const W = 480, H = 600, R = 22;
const mask = Buffer.from(`<svg width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="${R}" fill="#fff"/></svg>`);
const tile = (inner, c) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 480 600"><rect width="480" height="600" rx="${R}" fill="#1F1C18"/><rect x="1.5" y="1.5" width="477" height="597" rx="${R}" fill="none" stroke="#${c}" stroke-opacity="0.35" stroke-width="3"/><g fill="none" stroke="#${c}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
const G = "D9A441", B = "6C9BD9", GR = "8DB870", RD = "D2604A", V = "A688DE";
const star = (cx, cy, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.4 : r; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1); } return d + "Z"; };
const SYM = {
  sym_cross: [G, `<path d="M240,120V480M130,235H350"/>`],
  sym_orthodox: [G, `<path d="M240,95V505M175,165H305M120,255H360M170,400L310,450"/>`],
  sym_jerusalem: [RD, `<path d="M240,150V450M90,300H390M205,150H275M205,450H275M90,265V335M390,265V335" stroke-width="22"/><path d="M150,185V245M120,215H180M330,185V245M300,215H360M150,355V415M120,385H180M330,355V415M300,385H360" stroke-width="14"/>`],
  sym_chirho: [G, `<path d="M240,110V500M240,110H275A70,70 0 0 1 275,250H240M130,250L350,470M350,250L130,470"/>`],
  sym_ichthys: [B, `<path d="M70,300C150,180 290,180 400,360M70,300C150,420 290,420 400,240" stroke-width="22"/>`],
  sym_alphaomega: [G, `<path d="M70,400L140,200L210,400M95,335H185" stroke-width="22"/><path d="M270,400H320C270,360 270,200 350,200C430,200 430,360 380,400H430" stroke-width="22"/>`],
  sym_star: [B, `<path d="M240,130L387,385H93ZM240,470L93,215H387Z" stroke-width="20"/>`],
  sym_menorah: [G, `<path d="M240,150V470M170,470H310M90,150V250A150,150 0 0 0 390,250V150M140,150V240A100,100 0 0 0 340,240V150M190,150V230A50,50 0 0 0 290,230V150" stroke-width="18"/>`],
  sym_crescent: [GR, `<path d="M300,150A160,160 0 1 0 300,450A125,125 0 1 1 300,150Z" fill="#${GR}" stroke-width="6"/><path d="${star(345, 300, 55)}" fill="#${GR}" stroke-width="4"/>`],
  sym_tablets: [G, `<path d="M110,470V230A60,60 0 0 1 230,230V470ZM250,470V230A60,60 0 0 1 370,230V470Z" stroke-width="18"/><path d="M140,280H200M140,330H200M140,380H200M140,430H200M280,280H340M280,330H340M280,380H340M280,430H340" stroke-width="10"/>`],
  sym_tree: [GR, `<path d="M240,500V300M240,380L170,320M240,340L310,280" stroke-width="20"/><circle cx="240" cy="220" r="120" stroke-width="20"/><circle cx="200" cy="200" r="10" fill="#${RD}" stroke="#${RD}" stroke-width="8"/><circle cx="285" cy="240" r="10" fill="#${RD}" stroke="#${RD}" stroke-width="8"/><circle cx="250" cy="165" r="10" fill="#${RD}" stroke="#${RD}" stroke-width="8"/>`],
};
const POS = { hagia: "centre", stpeters: "centre", kaaba: "centre", westernwall: "centre", creation: "centre", nicaea: "centre", vatican2: "centre", trinity: "centre", theses: "centre", naghammadi: "centre", cyrilmeth: "centre", morozova: "centre" };
(async () => {
  fs.mkdirSync(__dirname + "/pics", { recursive: true });
  for (const k in SYM) await sharp(Buffer.from(tile(SYM[k][1], SYM[k][0]))).png().toFile(`${__dirname}/pics/${k}.png`);
  for (const f of fs.readdirSync(__dirname + "/pics_src")) {
    const k = f.replace(/\.[^.]+$/, "");
    if (!/\.(jpe?g|png|webp|gif)$/i.test(f)) continue;
    await sharp(`${__dirname}/pics_src/${f}`).resize(W, H, { fit: "cover", position: POS[k] || "north" }).flatten({ background: "#1F1C18" })
      .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer().then((b) => sharp(b).flatten({ background: "#13110F" }).jpeg({ quality: 86 }).toFile(`${__dirname}/pics/${k}.jpg`));
  }
  console.log(fs.readdirSync(__dirname + "/pics").length, "картинок");
})();
