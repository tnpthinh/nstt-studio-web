/* So TRỌNG SỐ NHÓM ĐỒ + HẠNG giữa mình và BẢNG THẬT của game.
 * Chạy: node tools/_calibrate-real2.cjs */
const E = require("../engine.js");

const REAL = {
  "发型": 1089, "连衣裙": 4305, "外套": 423, "上装": 2140.5, "下装": 2137.5,
  "袜子": 648, "鞋子": 855, "妆容": 213, "饰品": 424.5, "萤光之灵": 421.5
};
const BASE = REAL["饰品"];

/* slotW của mình quy về 饰品 = 0.20 */
const OURS = {
  hair: ["发型", 0.58], dress: ["连衣裙", 2.10], coat: ["外套", 0.20],
  top: ["上装", 1.05], bottom: ["下装", 1.05],
  hosiery: ["袜子", 0.305], leglet: ["袜子", 0.305], shoes: ["鞋子", 0.395],
  makeup: ["妆容", 0.13], dreamweaver: ["萤光之灵", 0.31], accessory: ["饰品", 0.20]
};

console.log("NHÓM ĐỒ        THẬT(tỉ lệ)  MÌNH(tỉ lệ)   LỆCH      slotW nên dùng");
const fixes = {};
let sumAbs = 0, n = 0;
for (const [slot, [cat, w]] of Object.entries(OURS)) {
  const realRatio = REAL[cat] / BASE;
  const ourRatio = w / 0.20;
  const dev = (ourRatio / realRatio - 1) * 100;
  const shouldBe = +(realRatio * 0.20).toFixed(4);
  fixes[slot] = shouldBe;
  sumAbs += Math.abs(dev); n++;
  console.log(
    `${cat.padEnd(8)} ${realRatio.toFixed(4).padStart(12)} ${ourRatio.toFixed(4).padStart(12)} ${dev.toFixed(1).padStart(7)}%  ${shouldBe}`
  );
}
console.log(`\nLệch tuyệt đối trung bình: ${(sumAbs / n).toFixed(2)}%`);

/* So tỉ lệ HẠNG (GRADE_VAL) với bảng thật của 饰品 */
const realGrades = [660, 526.5, 424.5, 330, 271.5, 213];
const keys = ["SSS", "SS", "S", "A", "B", "C"];
console.log("\nHẠNG   REAL(饰品)  GRADE_VAL  Tỉ lệ  Chuẩn hoá(theo 完美)");
const baseG = E.GRADE_VAL["S"], baseR = 424.5;
for (let i = 0; i < 6; i++) {
  const k = keys[i];
  console.log(
    `${k.padEnd(5)} ${String(realGrades[i]).padStart(9)} ${String(E.GRADE_VAL[k]).padStart(10)} ${
      (E.GRADE_VAL[k] / realGrades[i]).toFixed(3).padStart(7)
    } ${((E.GRADE_VAL[k] / baseG) / (realGrades[i] / baseR)).toFixed(3).padStart(14)}`
  );
}

/* Hệ số phạt phụ kiện: mình vs repo thật */
console.log("\nSỐ PHỤ KIỆN   MÌNH    REPO THẬT(1-(n-3)*0.05, sàn 0.2)");
for (const nn of [1, 3, 5, 8, 10, 13, 16, 19, 22]) {
  const ours = E.accPenaltyMult(nn);
  const real = nn <= 3 ? 1 : Math.max(0.2, 1 - (nn - 3) * 0.05);
  console.log(`  ${String(nn).padStart(2)}        ${ours.toFixed(3)}   ${real.toFixed(3)}   ${Math.abs(ours - real) > 0.02 ? "⚠️ lệch" : "ok"}`);
}

console.log("\n=> slotW đề xuất:", JSON.stringify(fixes));
