/* HIỆU CHUẨN CHÉO: so công thức NSTT-studio với BẢNG ĐIỂM GỐC THẬT của game.
 *
 * Bảng thật (từ repo larissa2022/nikki-calculator, src/composables/useScoreEngine.js
 * — dữ liệu cộng đồng TQ đã reverse từ game) cho biết ĐIỂM THÔ của 1 món theo
 * hạng, riêng cho từng nhóm đồ:
 *   发型 完美=1089 · 连衣裙 完美=4305 · 外套 423 · 上装 2140.5 · 下装 2137.5
 *   袜子 648 · 鞋子 855 · 妆容 213 · 饰品 424.5 · 萤光之灵 421.5
 *   và 6 hạng: 完美++ / 完美+ / 完美 / 优秀 / 不错 / 一般
 *
 * Ta thử xem: nếu dùng ĐÚNG bảng này thay cho (GRADE_VAL × slotW × 0.0685) thì
 * tỉ số K = điểm_hiện_tại / điểm_thô_thật có ỔN ĐỊNH không. Nếu K ổn định
 * ⇒ công thức của mình đúng cấu trúc, chỉ sai hằng số tỉ lệ.
 */
const E = require("../engine.js");
const fs = require("fs");
const path = require("path");

/* Bảng thật — 6 hạng */
const REAL = {
  "发型":     { "完美++": 1674,    "完美+": 1324.5, "完美": 1089,   "优秀": 837,    "不错": 682.5,  "一般": 517.5 },
  "连衣裙":   { "完美++": 6732,    "完美+": 5269.5, "完美": 4305,   "优秀": 3366,   "不错": 2749.5, "一般": 2100 },
  "外套":     { "完美++": 663,     "完美+": 525,    "完美": 423,    "优秀": 331.5,  "不错": 270,    "一般": 213 },
  "上装":     { "完美++": 3357,    "完美+": 2619,   "完美": 2140.5, "优秀": 1678.5, "不错": 1369.5, "一般": 1041 },
  "下装":     { "完美++": 3357,    "完美+": 2632.5, "完美": 2137.5, "优秀": 1678.5, "不错": 1357.5, "一般": 1041 },
  "袜子":     { "完美++": 1005,    "完美+": 789,    "完美": 648,    "优秀": 502.5,  "不错": 403.5,  "一般": 305 },
  "鞋子":     { "完美++": 1335,    "完美+": 1050,   "完美": 855,    "优秀": 667.5,  "不错": 541.5,  "一般": 423 },
  "饰品":     { "完美++": 660,     "完美+": 526.5,  "完美": 424.5,  "优秀": 330,    "不错": 271.5,  "一般": 213 },
  "妆容":     { "完美++": 336,     "完美+": 267,    "完美": 213,    "优秀": 168,    "不错": 125,    "一般": 85 },
  "萤光之灵": { "完美++": 651,     "完美+": 517.5,  "完美": 421.5,  "优秀": 325.5,  "不错": 264,    "一般": 200 }
};

/* Hạng của mình (chữ) → hạng thật (chữ TQ) */
const GRADE_MAP = { SSS: "完美++", SS: "完美+", S: "完美", A: "优秀", B: "不错", C: "一般" };

const SLOT_TO_REAL = {
  hair: "发型", dress: "连衣裙", coat: "外套", top: "上装", bottom: "下装",
  hosiery: "袜子", leglet: "袜子", shoes: "鞋子", makeup: "妆容", dreamweaver: "萤光之灵"
};
function realCat(slot) { return SLOT_TO_REAL[slot] || "饰品"; }

const items = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/items_vn.json"), "utf8"));
const index = E.buildIndex(items);
const stages = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/stages_vn.json"), "utf8"));

/* Điểm thô THEO BẢNG THẬT của 1 bộ (đã áp phạt phụ kiện) */
function realRawDot(outfit, w10, noSkin) {
  const active = noSkin ? outfit.filter((s) => s.slot !== "skin") : outfit;
  const accCount = active.filter((s) => !s.isCore).length;
  const mult = E.accPenaltyMult(accCount);
  let core = 0, acc = 0;
  for (const it of active) {
    const tbl = REAL[realCat(it.slot)];
    let raw = 0;
    for (let i = 0; i < 10; i++) {
      const g = it.grades[i]; if (!g || !(w10[i] > 0)) continue;
      const key = GRADE_MAP[g]; if (!key) continue;
      raw += (tbl[key] || 0) * w10[i];
    }
    if (it.isCore) core += raw; else acc += raw;
  }
  return { dot: core + acc * mult, mult };
}

const Ks = [];
const rows = [];
for (const v of stages.volumes) for (const c of v.chapters) for (const st of c.stages) {
  if (!st.attributes) continue;
  const w10 = E.stageAttrsToArray(st.attributes);
  if (w10.every((x) => x === 0)) continue;
  const res = E.optimizeExact(index, w10, { smilePct: 0, charmPct: 0, casts: 1, guildPct: 0 });
  if (!res) continue;
  const sim = res.sim;
  const { dot } = realRawDot(res.outfit, w10, false);
  if (dot <= 0) continue;
  const K = sim.baseScore / dot;
  Ks.push(K);
  if (rows.length < 5) rows.push({ name: st.name, attrs: st.attributes, ours: sim.baseScore, dot: Math.round(dot), K: +K.toFixed(5), n: res.outfit.length });
  if (Ks.length >= 400) break;
}

const mean = Ks.reduce((a, b) => a + b, 0) / Ks.length;
const sd = Math.sqrt(Ks.reduce((a, b) => a + (b - mean) ** 2, 0) / Ks.length);
const cv = sd / mean * 100;

console.log(`Mẫu: ${Ks.length} ải (đã dùng bảng điểm gốc THẬT của game)`);
console.log(`K trung bình = ${mean.toFixed(5)} · độ lệch chuẩn = ${sd.toFixed(5)} · biến thiên CV = ${cv.toFixed(2)}%`);
console.log(`K min=${Math.min(...Ks).toFixed(5)} · max=${Math.max(...Ks).toFixed(5)}`);
console.log(`\nVí dụ:`);
for (const r of rows) console.log(`  ${r.name.padEnd(22)} ours=${String(r.ours).padEnd(8)} realDot=${String(r.dot).padEnd(9)} K=${r.K}`);

console.log(`\nNhận xét:`);
if (cv < 3) console.log("  ✅ K gần như HẰNG SỐ ⇒ công thức mình ĐÚNG CẤU TRÚC, chỉ lệch 1 hằng số tỉ lệ.");
else console.log("  ⚠️ K biến thiên ⇒ có sai lệch ở trọng số NHÓM ĐỒ (slotW), cần hiệu chỉnh lại.");

/* So tỉ lệ slotW của mình với bảng thật (quy về 饰品=1) */
console.log(`\nSo trọng số NHÓM ĐỒ (chuẩn hoá theo 饰品 = 1) sau hiệu chuẩn:`);
console.log("  nhóm              thật     của mình    lệch");
let worst = 0;
for (const meta of Object.values(E.SLOT_META)) {
  const cat = SLOT_TO_REAL[meta.slot];
  if (!cat) continue;
  const realRatio = REAL[cat]["完美"] / REAL["饰品"]["完美"];
  const ourRatio = meta.w / 0.20;
  const dev = (ourRatio / realRatio - 1) * 100;
  if (Math.abs(dev) > Math.abs(worst)) worst = dev;
  console.log(`  ${(meta.vn || meta.slot).padEnd(14)} ${realRatio.toFixed(4).padStart(8)} ${ourRatio.toFixed(4).padStart(10)} ${dev.toFixed(1).padStart(8)}%`);
}
console.log(`\n  萤光之灵 (dreamweaver): thật = ${(REAL["萤光之灵"]["完美"] / REAL["饰品"]["完美"]).toFixed(4)} · của mình 0.199/0.20 = ${(0.199 / 0.2).toFixed(4)}`);
console.log(`  => lệch lớn nhất còn lại: ${worst.toFixed(2)}%`);
