/* Kiểm tra "2 PHẦN ĐIỂM" — chạy: node tools/_check-two-parts.cjs
   Mục đích: chứng minh phần tách mới (normal / charmOnly / smileOnly / charmThenSmile)
   khớp 100% với công thức cũ (maxScore), và in ra ví dụ số thật để dễ hiểu. */
const E = require("../engine.js");
const fs = require("fs");
const path = require("path");

const items = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/items_vn.json"), "utf8"));
const index = E.buildIndex(items);
const stages = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/stages_vn.json"), "utf8"));

const sPct = E.SMILE_PCT[9], cPct = E.CHARM_PCT[9];
console.log(`Mỉm Cười Lv9 = ${(sPct * 100).toFixed(0)}% · Mi Gió Lv9 = ${(cPct * 100).toFixed(0)}%`);

let checked = 0, mismatch = 0;
const samples = [];
for (const v of stages.volumes) for (const c of v.chapters) for (const st of c.stages) {
  if (!st.attributes) continue;
  const w10 = E.stageAttrsToArray(st.attributes);
  if (w10.every((x) => x === 0)) continue;
  const res = E.optimizeExact(index, w10, { smilePct: sPct, charmPct: cPct, casts: 2 });
  if (!res) continue;
  const sk = res.sim.skillScenarios;

  /* (A) maxScore phải == charmThenSmile (cùng 1 công thức) */
  if (sk.charmThenSmile !== res.sim.maxScore) { mismatch++; if (mismatch <= 5) console.log(`✗ LỆCH ${st.name}: maxScore ${res.sim.maxScore} vs charmThenSmile ${sk.charmThenSmile}`); }
  /* (B) thứ tự: charmThenSmile >= max(charmOnly, smileOnly) vì skill chỉ cộng thêm */
  if (sk.charmThenSmile < sk.charmOnly || sk.charmThenSmile < sk.smileOnly) { mismatch++; if (mismatch <= 5) console.log(`✗ THỨ TỰ ${st.name}: combo ${sk.charmThenSmile} < ${sk.charmOnly}/${sk.smileOnly}`); }
  /* (C) điểm không bao giờ nhỏ hơn điểm bình thường */
  if (sk.normal !== res.sim.baseScore) mismatch++;

  checked++;
  if (samples.length < 3) samples.push({ name: st.name, attrs: st.attributes, base: sk.normal, charmOnly: sk.charmOnly, smileOnly: sk.smileOnly, combo: sk.charmThenSmile, t1: sk.target1Vn, t2: sk.target2Vn, min: sk.charmThenSmileMin, avg: sk.charmThenSmileAvg });
  if (checked >= 400) break;
}

console.log(`\nĐã kiểm ${checked} ải · sai lệch: ${mismatch}`);
console.log(`\nVí dụ (ải thật):`);
for (const s of samples) {
  console.log(`\n${s.name}  weights=${JSON.stringify(s.attrs)}`);
  console.log(`  PHẦN 1 · bình thường            : ${s.base}`);
  console.log(`  PHẦN 2 · chỉ 💋 Mi Gió          : ${s.charmOnly}  (+${s.charmOnly - s.base})`);
  console.log(`  PHẦN 2 · chỉ 😊 Mỉm Cười        : ${s.smileOnly}  (+${s.smileOnly - s.base})`);
  console.log(`  PHẦN 2 · 💋→😊 (Mi Gió trước)   : ${s.combo}  (+${s.combo - s.base}) ⭐   [${s.t1} + ${s.t2}]`);
  console.log(`           sàn ${s.min} · TB ${s.avg}`);
}
console.log(`\n${mismatch === 0 ? "✅ KHỚP 100% — phần tách mới = công thức cũ, đúng thứ tự Mi Gió→Mỉm Cười" : "⚠️ CÓ SAI LỆCH"}`);
