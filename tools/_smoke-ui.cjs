/* Smoke test: mô phỏng đúng luồng app.js optimizeForWeights + buildSlotRankings
   để chắc tích hợp engine vào UI không lỗi runtime (không cần trình duyệt). */
"use strict";
const fs = require("fs");
const path = require("path");
const E = require("../engine.js");

const root = path.join(__dirname, "..");
const items = JSON.parse(fs.readFileSync(path.join(root, "data", "items_vn.json"), "utf8"));
const stages = JSON.parse(fs.readFileSync(path.join(root, "data", "stages_vn.json"), "utf8"));

const index = E.buildIndex(items);
console.log(`Index: ${index.items.length} món, ${index.bySlot.size} ô`);

/* Lấy vài ải thật — cấu trúc: { volumes: [ { chapters: [ { stages: [...] } ] } ] } */
const all = [];
for (const vol of stages.volumes || []) {
  for (const ch of vol.chapters || []) {
    for (const st of ch.stages || []) {
      if (st && st.attributes && Object.keys(st.attributes).length) all.push({ cat: vol.name, st });
    }
  }
}
console.log(`Stages: ${all.length}`);
if (!all.length) { console.error("❌ Không đọc được stages"); process.exit(1); }

function run(smilePct, charmPct, casts) {
  const base = E.optimizeExact(index, all[0].st.attributes ? E.stageAttrsToArray(all[0].st.attributes) : null, {});
  return base;
}

let checked = 0, rankTotal = 0;
for (let t = 0; t < 20; t++) {
  const pick = all[Math.floor(Math.random() * all.length)];
  const attrs = pick.st && pick.st.attributes ? pick.st.attributes : null;
  if (!attrs) continue;
  const w10 = E.stageAttrsToArray(attrs);
  if (w10.every((x) => x === 0)) continue;

  const sPct = E.SMILE_PCT[9], cPct = E.CHARM_PCT[9], casts = 2;

  const res = E.optimizeExact(index, w10, { smilePct: sPct, charmPct: cPct, casts, noSkin: false, guildPct: 0 });
  if (!res) { console.error("❌ optimizeExact null cho", pick.st.id); process.exit(1); }

  const polished = E.polishExact(index, w10, { smilePct: sPct, charmPct: cPct, casts, noSkin: false, guildPct: 0 }, res);
  const sim = E.computeTotals(polished.outfit, w10, { smilePct: sPct, charmPct: cPct, casts, noSkin: false, guildPct: 0 });

  const rankings = E.buildSlotRankings(index, w10, { smilePct: sPct, charmPct: cPct, casts, noSkin: false, k1: polished.k1, k2: polished.k2 });
  const outfitSlots = new Set(polished.outfit.map((x) => x.slot));
  let missing = 0;
  for (const sl of outfitSlots) if (!rankings.has(sl)) missing++;

  const ver = E.verifyOneSwap(index, w10, { smilePct: sPct, charmPct: cPct, casts, noSkin: false, guildPct: 0 }, polished.outfit, sim);

  checked++;
  rankTotal += rankings.size;
  if (missing > 0) console.warn(`⚠️ ải ${pick.st.id}: ${missing} ô đang mặc KHÔNG có trong rankings`);
  if (!ver.optimal) console.warn(`⚠️ ải ${pick.st.id}: verifyOneSwap phát hiện +${ver.bestGain} (có thể do polish chưa đủ)`);

  console.log(`✓ ải ${String(pick.st.id).padEnd(8)} MAX=${String(sim.maxScore).padStart(7)} · ${polished.outfit.length} món · rankings ${rankings.size} ô · verify ${ver.optimal ? "OK" : "FAIL"}`);
}
console.log(`\nĐã smoke-test ${checked} ải · tổng ô rankings ${rankTotal}`);
console.log("✅ TÍCH HỢP UI CHẠY ĐƯỢC (optimizeExact + polishExact + buildSlotRankings + verifyOneSwap)");
