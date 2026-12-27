// Сборка презентации: node src/build.js [файл.pptx]
const path = require("path");
const { mk, THEME } = require("./lib.js");
const { applyTheme } = require("./theme.js");
(async () => {
  const h = mk();
  ["./p1.js", "./p2.js", "./p3.js", "./p4.js", "./p5.js", "./p6.js"].forEach((p) => require(p)(h)); // p0 (пролог) подключается из p1
  h.finish();
  const out = process.argv[2] || path.join(__dirname, "..", "deck", "история_христианской_церкви.pptx");
  await h.pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok", out, h.count(), "слайдов");
})();
