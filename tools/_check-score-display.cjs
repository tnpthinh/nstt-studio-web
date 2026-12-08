/* Kiểm chứng lỗi "không hiện điểm" và bản sửa.
   Mô phỏng y hệt app.js:
     - engine.optimizeExact trả món KHÔNG có .score
     - computeTotals CŨ cộng thẳng s.score  -> NaN
     - computeTotals MỚI dùng scoreItem(s)   -> số bình thường
   Chạy: node tools/_check-score-display.cjs
*/
"use strict";
const fs = require("fs");
const path = require("path");
const E = require("../engine.js");

const root = path.join(__dirname, "..");
const items = JSON.parse(fs.readFileSync(path.join(root, "data", "items_vn.json"), "utf8"));
const stages = JSON.parse(fs.readFileSync(path.join(root, "data", "stages_vn.json"), "utf8"));
const realPath = path.join(root, "data", "real_scores.json");
const real = fs.existsSync(realPath) ? JSON.parse(fs.readFileSync(realPath, "utf8")) : null;

if (real) {
  const info = E.setRealScores(real);
  console.log(`📦 Nạp điểm thật: ${info.loaded} món · ${info.tags} món có tag`);
} else {
  console.log("⚠️ Không có data/real_scores.json — chạy bằng bảng hạng ước lượng");
}

const index = E.buildIndex(items);
console.log(`Tủ đồ: ${index.items.length} món`);

const CORE = E.CORE_SLOTS;
const VN_SCALE = E.VN_SCORE_SCALE;

/* giống hệt app.js scoreItem() */
function scoreItem(it, w10) {
  let raw = 0;
  for (let i = 0; i < 10; i++) if (w10[i] > 0) { const v = E.attrVal(it, i); if (v) raw += v * w10[i]; }
  return Math.round(raw * VN_SCALE);
}

/* giống computeTotals: mode = "old" (cộng s.score trực tiếp) | "new" (tính lại) */
function totals(slots, w10, mode) {
  const itemScore = (s) => (mode === "old" ? s.score : scoreItem(s, w10));
  let sumMain = 0, sumAcc = 0, n = 0;
  for (const s of slots) {
    if (CORE.has(s.slot)) sumMain += itemScore(s);
    else { sumAcc += itemScore(s); n++; }
  }
  const mult = E.accPenaltyMult(n);
  return Math.round(sumMain + sumAcc * mult);
}

/* Gom ải thật */
const all = [];
for (const vol of stages.volumes || []) {
  for (const ch of vol.chapters || []) {
    for (const st of ch.stages || []) if (st && st.attributes) all.push(st);
  }
}
console.log(`Ải: ${all.length}\n`);

let badOld = 0, badNew = 0, checked = 0;
const samples = [];
for (let t = 0; t < 12; t++) {
  const st = all[Math.floor(Math.random() * all.length)];
  const w10 = E.stageAttrsToArray(st.attributes);
  if (w10.every((x) => x === 0)) continue;

  const res = E.optimizeExact(index, w10, { smilePct: E.SMILE_PCT[9], charmPct: E.CHARM_PCT[9], casts: 2 });
  if (!res) continue;
  const polish = E.polishExact(index, w10, { smilePct: E.SMILE_PCT[9], charmPct: E.CHARM_PCT[9], casts: 2 }, res);
  const slots = polish.outfit;
  checked++;

  const oldV = totals(slots, w10, "old");
  const newV = totals(slots, w10, "new");
  if (!Number.isFinite(oldV) || oldV === 0) badOld++;
  if (!Number.isFinite(newV) || newV === 0) badNew++;
  if (samples.length < 5) samples.push({ id: st.id, name: st.name, oldV, newV, n: slots.length });
}

console.log("── KẾT QUẢ ────────────────────────────────────────────────");
for (const s of samples) {
  console.log(`Ải ${s.id} "${s.name}" · ${s.n} món → CŨ: ${s.oldV}   MỚI: ${s.newV}`);
}
console.log(`\nSố ải kiểm: ${checked}`);
console.log(`Cách CŨ (cộng s.score) hỏng (NaN/0): ${badOld}/${checked}`);
console.log(`Cách MỚI (scoreItem)  hỏng        : ${badNew}/${checked}`);

if (badNew === 0 && checked > 0) {
  console.log("\n✅ computeTotals MỚI luôn ra số hợp lệ → điểm sẽ hiện lên giao diện.");
  process.exit(0);
} else {
  console.error("\n❌ Vẫn còn ải ra NaN/0 — cần xem lại.");
  process.exit(1);
}
