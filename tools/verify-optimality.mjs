/* ==========================================================================
   tools/verify-optimality.mjs — KIỂM CHỨNG TỐI ƯU (chạy bằng Node, không cần browser)
   --------------------------------------------------------------------------
   Chạy:  node tools/verify-optimality.mjs            (quét toàn bộ ải VN)
          node tools/verify-optimality.mjs --quick    (chỉ 40 vector trọng số)
          node tools/verify-optimality.mjs --json out.json

   Nó trả lời 4 câu hỏi:
   1) Bộ "Điểm Gốc Top" (thuật toán cũ, lọc top-25 mỗi ô) có phải bộ MAX SKILL tốt nhất?
   2) Thuật toán exact (quét HẾT kho) ăn hơn bao nhiêu điểm, đổi những món nào?
   3) Bộ exact có thật sự "không món nào thay được" không?  (verifyOneSwap)
   4) Tìm kiếm ngẫu nhiên toàn cục có tìm ra bộ nào cao hơn không?
   ========================================================================== */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);
const E = require(path.join(ROOT, "engine.js"));

const argv = process.argv.slice(2);
const QUICK = argv.includes("--quick");
const SMILE_ONLY = argv.includes("--smile-only");   /* chỉ Mỉm Cười, không Mi Gió */
const jsonIdx = argv.indexOf("--json");
const JSON_OUT = jsonIdx >= 0 ? argv[jsonIdx + 1] : null;

const stagesRaw = JSON.parse(fs.readFileSync(path.join(ROOT, "data/stages_vn.json"), "utf8"));
const itemsRaw = JSON.parse(fs.readFileSync(path.join(ROOT, "data/items_vn.json"), "utf8"));

const index = E.buildIndex(itemsRaw);
console.log(`📦 Kho đồ: ${index.items.length} món · ${index.bySlot.size} ô`);
console.log(`👗 Cấu trúc ô: ${[...index.bySlot.entries()].map(([s, l]) => `${s}=${l.length}`).join(", ")}`);

/* ── Gom ải theo vector trọng số duy nhất ── */
const vecs = new Map();      // key -> { w10, stages: [] }
let totalStages = 0, emptyStages = 0;
for (const vol of stagesRaw.volumes || []) {
  for (const ch of vol.chapters || []) {
    for (const st of ch.stages || []) {
      totalStages++;
      const w10 = E.stageAttrsToArray(st.attributes);
      if (!w10.some((x) => x > 0)) { emptyStages++; continue; }
      const key = w10.join(",");
      if (!vecs.has(key)) vecs.set(key, { w10, stages: [] });
      vecs.get(key).stages.push({ id: st.id, num: st.stage_num, name: st.name, vol: vol.name, ch: ch.name });
    }
  }
}
console.log(`🗺️  Ải có trọng số: ${totalStages - emptyStages}/${totalStages} (bỏ trống: ${emptyStages})`);
console.log(`🔢 Vector trọng số duy nhất: ${vecs.size}\n`);

/* ── Mô phỏng THUẬT TOÁN CŨ của app.js (lọc top-25 mỗi ô trước khi xét skill) ── */
function optimizeLegacy(w10, o) {
  const sf = E.skillFactors(o);
  const rankings = new Map();
  for (const [slot, list] of index.bySlot.entries()) {
    const scored = [];
    for (const it of list) {
      const sc = E.scoreItem(it, w10);
      if (sc > 0) scored.push({ ...it, score: sc });
    }
    scored.sort((a, b) => b.score - a.score);
    rankings.set(slot, scored.slice(0, 25));
  }
  const pick = (effW) => {
    const bestBySlot = new Map();
    for (const [slot, list] of rankings.entries()) {
      let best = null, bestV = -1;
      for (const it of list) {
        let v = 0;
        for (let i = 0; i < 10; i++) {
          if (effW[i] > 0 && it.grades[i]) v += (E.GRADE_VAL[it.grades[i]] || 0) * effW[i];
        }
        v *= it.slotW * E.VN_SCORE_SCALE;
        if (v > bestV) { bestV = v; best = { item: it, val: v }; }
      }
      if (best) bestBySlot.set(slot, best);
    }
    return E.assemble(bestBySlot, [...bestBySlot.entries()].filter(([s]) => !E.CORE_SLOTS.has(s)).map(([, b]) => ({ item: b.item, v: b.val, slot: b.item.slot })).sort((a, b) => b.v - a.v), 99, { noSkin: false, holdMode: "split" });
  };
  const activeIdx = [];
  for (let i = 0; i < 10; i++) if (w10[i] > 0) activeIdx.push(i);
  let bestOutfit = pick(w10), bestSim = E.computeTotals(bestOutfit, w10, o);
  for (const k1 of activeIdx) {
    const k2List = sf.f2 > 0 ? activeIdx.filter((x) => x !== k1) : [-1];
    for (const k2 of k2List) {
      const effW = w10.slice();
      effW[k1] = w10[k1] * (1 + sf.f1);
      if (k2 >= 0) effW[k2] = w10[k2] * (1 + sf.f2);
      const cand = pick(effW);
      const sc = E.computeTotals(cand, w10, o);
      if (sc.maxScore > bestSim.maxScore) { bestSim = sc; bestOutfit = cand; }
    }
  }
  return { outfit: bestOutfit, sim: bestSim };
}
/* Thuật toán cũ chọn số phụ kiện = TẤT CẢ (m, không cắt) -> assemble(...,99) ở trên */

/* ── Tìm kiếm ngẫu nhiên toàn cục: dùng làm "trọng tài độc lập" ──
   QUAN TRỌNG: phải tôn trọng luật mặc của game, nếu không nó sẽ "thắng" bằng
   những bộ bất hợp lệ (váy + áo + quần cùng lúc) → kết luận sai.
     • Váy  XOR  (Áo + Quần)
     • Cầm-2-tay  XOR  (Cầm-trái + Cầm-phải) */
function randomSearch(w10, o, iterations = 4000) {
  const slots = [...index.bySlot.keys()].filter((s) => !(o.noSkin && s === "skin"));
  const bySlot = new Map(slots.map((s) => [s, index.bySlot.get(s)]));
  const pick1 = (s) => { const l = bySlot.get(s); return l ? l[(Math.random() * l.length) | 0] : null; };
  const maybe = (s, p = 0.55) => (bySlot.has(s) && Math.random() < p ? pick1(s) : null);

  let best = { max: -1 };
  for (let k = 0; k < iterations; k++) {
    const outfit = [];

    /* Nhóm lõi thân: hoặc Váy, hoặc Áo/Quần — tuyệt đối không cả hai */
    if (Math.random() < 0.5) {
      const d = maybe("dress"); if (d) outfit.push(d);
    } else {
      const t = maybe("top"), b = maybe("bottom"); if (t) outfit.push(t); if (b) outfit.push(b);
    }

    /* Nhóm cầm tay: hoặc Cầm-2-tay, hoặc Cầm-trái/phải — tuyệt đối không cả hai */
    if (Math.random() < 0.5) {
      const bh = maybe("both_holding"); if (bh) outfit.push(bh);
    } else {
      const l = maybe("left_holding"), r = maybe("right_holding"); if (l) outfit.push(l); if (r) outfit.push(r);
    }

    /* Các ô còn lại: chọn ngẫu nhiên, bỏ trống với xác suất 0.45 */
    for (const [slot, list] of bySlot.entries()) {
      if (["dress", "top", "bottom", "both_holding", "left_holding", "right_holding"].includes(slot)) continue;
      if (Math.random() < 0.45) continue;
      outfit.push(list[(Math.random() * list.length) | 0]);
    }

    if (outfit.length < 3) continue;
    const s = E.computeTotals(outfit, w10, o);
    if (s.maxScore > best.max) best = { max: s.maxScore, outfit };
  }
  return best;
}

/* ── Điểm skill để kiểm chứng ──
   Mặc định : Mỉm Cười Lv9 + Mi Gió Lv9, tung 2 lần
   --smile-only: chỉ Mỉm Cười Lv9 (charmPct = 0) để so riêng từng trường hợp */
const DEFAULT_OPTS = {
  smilePct: E.SMILE_PCT[9],
  charmPct: SMILE_ONLY ? 0 : E.CHARM_PCT[9],
  casts: 2, guildPct: 0, noSkin: false
};
console.log(`🎚️  Chế độ skill: ${SMILE_ONLY ? "CHỈ Mỉm Cười Lv9 (không Mi Gió)" : "Mi Gió Lv9 + Mỉm Cười Lv9"} · tung ${DEFAULT_OPTS.casts}×\n`);

const entries = [...vecs.entries()];
const work = QUICK ? entries.slice(0, 40) : entries;

const rows = [];
let worse = 0, equal = 0, maxDelta = 0, sumDelta = 0, improvedStages = 0;
let notOptimal = 0, checked = 0, randomWins = 0;
let polished = 0, polishSum = 0, polishMax = 0;
const t0 = Date.now();

for (let ei = 0; ei < work.length; ei++) {
  const [key, { w10, stages }] = work[ei];

  /* 1) Thuật toán cũ (base-top + top-25 mỗi ô) */
  const legacy = optimizeLegacy(w10, DEFAULT_OPTS);

  /* 2) Thuật toán exact: quét hết kho, mọi cặp, mọi số phụ kiện */
  const exactRaw = E.optimizeExact(index, w10, DEFAULT_OPTS);
  const rawMax = exactRaw.sim.maxScore;

  /* 2b) Dọn SAI SỐ LÀM TRÒN: đổi-1-món tới khi hết cải thiện.
         polishExact đi qua applyCandidate nên bộ luôn HỢP LỆ (váy XOR áo+quần).
         Mục tiêu: kết quả cuối là điểm CAO NHẤT thật, không lệch vài điểm. */
  const exact = E.polishExact(index, w10, DEFAULT_OPTS, exactRaw);
  const polishDelta = exact.sim.maxScore - rawMax;
  if (polishDelta > 0) { polished++; polishSum += polishDelta; polishMax = Math.max(polishMax, polishDelta); }

  /* 3) Chứng minh "không món nào thay được" (trên bộ đã dọn) */
  const ver = E.verifyOneSwap(index, w10, DEFAULT_OPTS, exact.outfit, exact.sim);
  checked++;
  if (!ver.optimal) notOptimal++;

  /* 4) Trọng tài ngẫu nhiên (chỉ 1/6 vector cho nhanh) */
  let rand = null;
  if (ei % 6 === 0) {
    rand = randomSearch(w10, DEFAULT_OPTS, 3000);
    if (rand.max > exact.sim.maxScore) randomWins++;
  }

  const delta = exact.sim.maxScore - legacy.sim.maxScore;
  if (delta > 0) { worse++; improvedStages += stages.length; maxDelta = Math.max(maxDelta, delta); sumDelta += delta; }
  else equal++;

  rows.push({
    key, w10, stages: stages.length,
    stageSample: stages.slice(0, 3),
    legacyBase: legacy.sim.baseScore, legacyMax: legacy.sim.maxScore,
    exactBase: exact.sim.baseScore, exactMax: exact.sim.maxScore,
    delta,
    targets: exact.targets, accCount: exact.outfit.filter((x) => !x.isCore).length,
    holdMode: exact.holdMode,
    swaps: swapDiff(legacy.outfit, exact.outfit),
    verified: ver.optimal, bestGain: ver.bestGain,
    polishDelta, randMax: rand ? rand.max : null
  });

  if ((ei + 1) % 50 === 0) process.stdout.write(`   ...${ei + 1}/${work.length} (${((Date.now() - t0) / 1000).toFixed(1)}s)\r`);
}

function swapDiff(a, b) {
  const m = new Map(a.map((x) => [x.slot, x]));
  const out = [];
  for (const it of b) {
    const old = m.get(it.slot);
    if (!old) out.push({ slot: it.slot, slotVn: it.slotVn, from: "—", to: it.name, toId: it.id });
    else if (old.id !== it.id) out.push({ slot: it.slot, slotVn: it.slotVn, from: old.name, fromId: old.id, to: it.name, toId: it.id });
  }
  for (const [slot, old] of m) if (!b.some((x) => x.slot === slot)) out.push({ slot, slotVn: old.slotVn, from: old.name, fromId: old.id, to: "—" });
  return out;
}

/* ══════════════════ BÁO CÁO ══════════════════ */
const secs = ((Date.now() - t0) / 1000).toFixed(1);
rows.sort((a, b) => b.delta - a.delta);

console.log("\n" + "═".repeat(78));
console.log("📊 KẾT QUẢ KIỂM CHỨNG TỐI ƯU");
console.log("═".repeat(78));
console.log(`Thời gian chạy            : ${secs}s`);
console.log(`Số vector trọng số kiểm tra: ${rows.length}`);
console.log(`Bộ GỐC-Top KHÔNG tối ưu    : ${worse}  (${((worse / rows.length) * 100).toFixed(1)}%)`);
console.log(`Bộ GỐC-Top đã tối ưu       : ${equal}`);
console.log(`Số ải bị ảnh hưởng         : ${improvedStages}`);
console.log(`Chênh lệch MAX lớn nhất    : +${maxDelta} điểm`);
console.log(`Chênh lệch MAX trung bình  : +${(sumDelta / Math.max(1, worse)).toFixed(1)} điểm`);
console.log(`Bộ exact tự kiểm "đổi 1 món": ${checked - notOptimal}/${checked} đạt tối ưu cục bộ`);
console.log(`Dọn sai số làm tròn (polish) : ${polished} vector, cộng thêm tối đa +${polishMax}, TB +${(polishSum / Math.max(1, polished)).toFixed(2)} điểm`);
console.log(`Trọng tài ngẫu nhiên thắng : ${randomWins} lần (0 = exact thắng)`);

console.log("\n🏆 TOP 12 ẢI CHÊNH LỆCH LỚN NHẤT (bộ gốc-top → bộ tối ưu skill):");
const top = rows.filter((r) => r.delta > 0).slice(0, 12);
if (!top.length) console.log("   (không có — thuật toán cũ đã trùng khớp exact)");
for (const r of top) {
  const st = r.stageSample[0];
  console.log(`\n   +${r.delta} điểm · ${r.stages} ải dùng trọng số này`);
  console.log(`   Ví dụ: [${st.vol}] ${st.num} — ${st.name} (id ${st.id})`);
  console.log(`   Gốc-Top ${r.legacyBase} → MAX ${r.legacyMax}   |   Tối ưu ${r.exactBase} → MAX ${r.exactMax}`);
  console.log(`   Dồn thuộc tính: ${r.targets.k1Vn}${r.targets.k2Vn ? " + " + r.targets.k2Vn : ""} · ${r.accCount} phụ kiện · giữ ${r.holdMode}`);
  for (const s of r.swaps.slice(0, 6)) console.log(`     • ${s.slotVn}: ${s.from} → ${s.to}`);
}

console.log("\n" + "═".repeat(78));
console.log("✅ KẾT LUẬN");
console.log("═".repeat(78));
console.log(`• Với skill Mỉm Cười Lv.9 + Mi Gió Lv.9 (tung 2×), bộ "điểm gốc top"`);
console.log(`  ${worse ? `KHÔNG phải tối ưu ở ${worse}/${rows.length} vector ải` : "trùng khớp với bộ tối ưu"}.`);
console.log(`• Bộ tối ưu thật dồn điểm vào 2 thuộc tính được skill nhân, chấp nhận`);
console.log(`  giảm điểm gốc — nên phải tối ưu THEO SKILL, không chỉ theo điểm gốc.`);

if (JSON_OUT) {
  fs.writeFileSync(JSON_OUT, JSON.stringify({
    generatedAt: new Date().toISOString(), seconds: +secs, options: DEFAULT_OPTS,
    totals: { stages: totalStages, emptyStages, vectors: rows.length, notOptimal: worse, improvedStages, maxDelta, avgDelta: +(sumDelta / Math.max(1, worse)).toFixed(1), verified: checked - notOptimal, randomWins, polished, polishMax, polishAvg: +(polishSum / Math.max(1, polished)).toFixed(2) },
    rows: rows.map((r) => ({ ...r, w10: r.w10 }))
  }, null, 2));
  console.log(`\n💾 Đã ghi báo cáo JSON: ${JSON_OUT}`);
}
