/* XÂY data/real_scores.json từ wardrobe_real.json (điểm THẬT từng món).
 * Chỉ giữ các id có trong data/items_vn.json (kho VN của app).
 *
 * Định dạng ra gọn nhẹ:
 *   { "meta": {...}, "items": { "<id>": [simple,gorgeous,cute,mature,active,elegant,pure,sexy,cool,warm], ... } }
 *
 * Chạy: node tools/_build-real-scores.cjs
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const REAL = path.join(ROOT, "data", "wardrobe_real.json");
const MINE = path.join(ROOT, "data", "items_vn.json");
const OUT = path.join(ROOT, "data", "real_scores.json");

/* Thứ tự thuộc tính CỦA APP (xem ATTRS trong engine.js) */
const ORDER = ["simple", "gorgeous", "cute", "mature", "active", "elegant", "pure", "sexy", "cool", "warm"];

/* Nhóm thật (TQ) → slot app */
const REAL_CAT_TO_SLOT = {
  "发型": "hair", "连衣裙": "dress", "外套": "coat", "上装": "top", "下装": "bottom",
  "袜子": "hosiery", "鞋子": "shoes", "妆容": "makeup", "萤光之灵": "soul", "饰品": "accessory"
};

if (!fs.existsSync(REAL)) {
  console.error("❌ Thiếu data/wardrobe_real.json — chạy trước: node tools/_fetch-real-data.cjs");
  process.exit(1);
}

const real = JSON.parse(fs.readFileSync(REAL, "utf8"));
const mine = JSON.parse(fs.readFileSync(MINE, "utf8"));
const mineIds = new Set(mine.map((r) => Number(r[0])));

const map = new Map();
const tagsMap = new Map();
for (const x of real) {
  const id = Number(x.id);
  if (!mineIds.has(id)) continue;
  const s = x.scores || {};
  map.set(id, ORDER.map((k) => Number(s[k] || 0)));
  if (Array.isArray(x.tags) && x.tags.length) tagsMap.set(id, x.tags);
}

/* ── Kiểm chứng: điểm thật có tuyến tính với điểm app không? ──
   Với mỗi món trùng id, so "điểm thật / điểm app" trên cùng 1 thuộc tính
   (dùng thuộc tính mà món có hạng cao nhất trong kho ta để so ổn định). */
const E = require(path.join(ROOT, "engine.js"));
const index = E.buildIndex(mine);

let n = 0, sumRatio = 0, sumSq = 0, sumDevSlot = 0;
const perSlotRatios = new Map();

for (const it of index.items) {
  const rv = map.get(it.id);
  if (!rv) continue;
  let bestI = -1, bestV = -1, bestCount = 0;
  for (let i = 0; i < 10; i++) {
    const v = rv[i] * 30; /* trọng số bất kỳ, chỉ để chọn ô mạnh nhất */
    if (v > bestV) { bestV = v; bestI = i; }
  }
  if (bestI < 0 || bestV <= 0) continue;
  const g = it.grades[bestI];
  if (!g) continue;
  /* điểm app (chưa có phạt phụ kiện) cho đúng 1 thuộc tính, weight=30 */
  const appPts = (E.GRADE_VAL[g] || 0) * it.slotW * E.VN_SCORE_SCALE * 30;
  if (appPts <= 0) continue;
  const ratio = rv[bestI] / appPts;              /* mong đợi ≈ 1 */
  n++; sumRatio += ratio; sumSq += ratio * ratio;
  const arr = perSlotRatios.get(it.slot) || [];
  arr.push(ratio); perSlotRatios.set(it.slot, arr);
  bestCount++;
}

const mean = sumRatio / n;
const sd = Math.sqrt(sumSq / n - mean * mean);
console.log(`🔬 So khớp ${n} món (trùng id, có hạng ở thuộc tính mạnh nhất)`);
console.log(`   Tỉ lệ "điểm thật / điểm app" trung bình = ${mean.toFixed(4)} · sd = ${sd.toFixed(4)} · CV = ${(sd / mean * 100).toFixed(2)}%`);
console.log(`   → Nếu CV THẤP ⇒ công thức app tương đương điểm thật (chỉ khác hằng số).\n`);

const slotRows = [...perSlotRatios.entries()].map(([slot, a]) => {
  const m = a.reduce((x, y) => x + y, 0) / a.length;
  return { slot, n: a.length, mean: m };
}).sort((x, y) => y.n - x.n);

console.log("   Theo ô (tỉ lệ TB):");
for (const r of slotRows) {
  console.log(`   ${r.slot.padEnd(16)} n=${String(r.n).padStart(4)}  ·  ${r.mean.toFixed(3)}  (${((r.mean - 1) * 100).toFixed(1)}% lệch)`);
}

/* ── Ghi file ── */
const payload = {
  meta: {
    source: "larissa2022/nikki-calculator → src/assets/wardrobe_lite.json",
    note: "Điểm THÔ thật của game theo 10 thuộc tính (cộng đồng reverse-engineer). Thứ tự: " + ORDER.join(", "),
    totalReal: real.length,
    matched: map.size,
    missing: mineIds.size - map.size,
    builtAt: new Date().toISOString()
  },
  items: Object.fromEntries([...map.entries()].sort((a, b) => a[0] - b[0])),
  tags: Object.fromEntries([...tagsMap.entries()].sort((a, b) => a[0] - b[0]))
};

fs.writeFileSync(OUT, JSON.stringify(payload));
console.log(`\n✅ Đã ghi ${OUT}`);
console.log(`   ${map.size}/${mineIds.size} món có điểm thật (thiếu ${mineIds.size - map.size})`);
console.log(`   ${tagsMap.size} món có tag thật`);
console.log(`   Kích thước: ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB`);
