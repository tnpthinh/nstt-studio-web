/* PHÂN TÍCH: điểm THẬT từng món vs hạng (grade) trong kho VN của app.
 * Mục tiêu: trả lời "game có thể khác điểm thuộc tính từng món" — và đo mức lệch.
 * Chạy: node tools/_analyze-real-vs-ours.cjs
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

const real = JSON.parse(fs.readFileSync(path.join(ROOT, "data/wardrobe_real.json"), "utf8"));
const mine = JSON.parse(fs.readFileSync(path.join(ROOT, "data/items_vn.json"), "utf8"));
const E = require(path.join(ROOT, "engine.js"));

/* Ma trận thật (dùng để dịch ngược điểm → hạng) */
const MATRIX = {
  "发型": [1674, 1324.5, 1089, 837, 682.5, 517.5],
  "连衣裙": [6732, 5269.5, 4305, 3366, 2749.5, 2100],
  "外套": [663, 525, 423, 331.5, 270, 213],
  "上装": [3357, 2619, 2140.5, 1678.5, 1369.5, 1041],
  "下装": [3357, 2632.5, 2137.5, 1678.5, 1357.5, 1041],
  "袜子": [1005, 789, 648, 502.5, 403.5, 305],
  "鞋子": [1335, 1050, 855, 667.5, 541.5, 423],
  "饰品": [660, 526.5, 424.5, 330, 271.5, 213],
  "妆容": [336, 267, 213, 168, 125, 85],
  "萤光之灵": [651, 517.5, 421.5, 325.5, 264, 200]
};
const GRADES = ["SSS", "SS", "S", "A", "B", "C"];
const ATTR_ORDER = ["simple", "gorgeous", "cute", "mature", "active", "elegant", "pure", "sexy", "cool", "warm"];

/* Dịch điểm thật → hạng */
function toGrade(cat, v) {
  const arr = MATRIX[cat]; if (!arr || v <= 0) return "";
  let best = -1, bestD = Infinity;
  for (let i = 0; i < arr.length; i++) {
    const d = Math.abs(arr[i] - v);
    if (d < bestD) { bestD = d; best = i; }
  }
  return bestD <= 0.01 ? GRADES[best] : GRADES[best]; /* luôn khớp vì data lấy từ ma trận */
}

const realById = new Map(real.map((x) => [String(x.id), x]));

/* ATTRS trong app: gorgeous, simple, elegant, lively(=active), mature, cute, sexy, pure, warm, cool */
const APP_ATTR_KEYS = ["gorgeous", "simple", "elegant", "active", "mature", "cute", "sexy", "pure", "warm", "cool"];

let matched = 0, sameAll = 0;
const diffCells = new Map();      /* attr -> số ô lệch */
let totalCells = 0;
const examples = [];

for (const row of mine) {
  const id = String(row[0]);
  const r = realById.get(id);
  if (!r) continue;
  matched++;
  const cat = r.category;
  const sc = r.scores || {};
  const ourGrades = row.slice(5);   /* 10 hạng của app */
  let anyDiff = false, diffCount = 0;
  for (let i = 0; i < 10; i++) {
    const key = APP_ATTR_KEYS[i];
    const realG = toGrade(cat, Number(sc[key] || 0));
    const ourG = ourGrades[i] || "";
    totalCells++;
    if (realG !== ourG) {
      anyDiff = true; diffCount++;
      diffCells.set(key, (diffCells.get(key) || 0) + 1);
      if (examples.length < 400) examples.push({ id, name: row[1], cat, attr: key, realG, ourG, realV: sc[key] });
    }
  }
  if (!anyDiff) sameAll++;
}

console.log(`📊 So ${matched} món trùng id (kho VN ↔ kho thật)`);
console.log(`   Món khớp TOÀN BỘ 10 thuộc tính : ${sameAll} (${(sameAll / matched * 100).toFixed(1)}%)`);
console.log(`   Món có ≥1 ô lệch hạng         : ${matched - sameAll} (${((matched - sameAll) / matched * 100).toFixed(1)}%)`);
console.log(`   Tổng ô so sánh                : ${totalCells}`);
const totalDiff = [...diffCells.values()].reduce((a, b) => a + b, 0);
console.log(`   Tổng ô LỆCH                  : ${totalDiff} (${(totalDiff / totalCells * 100).toFixed(2)}%)\n`);
console.log("   Lệch theo thuộc tính:");
for (const [k, v] of [...diffCells.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`   ${k.padEnd(9)} ${String(v).padStart(5)} ô  (${(v / totalCells * 100).toFixed(2)}%)`);
}

console.log("\n   Ví dụ lệch (10 món đầu):");
const seen = new Set();
for (const e of examples) {
  if (seen.has(e.id)) continue; seen.add(e.id);
  if (seen.size > 10) break;
  console.log(`   #${e.id} ${e.name} [${e.cat}] · thuộc tính ${e.attr}: thật=${e.realG}(${e.realV}) vs app=${e.ourG || "trống"}`);
}
