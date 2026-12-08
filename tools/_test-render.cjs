/* ============================================================================
   TEST "ĐIỂM CÓ HIỆN LÊN GIAO DIỆN KHÔNG?" — chạy THẬT code render của app.js
   ----------------------------------------------------------------------------
   Vì sao cần bài test này?
   Lỗi người dùng báo ("chưa thấy nó hiện điểm lên") KHÔNG phải lỗi tính toán —
   engine vẫn tính ra số. Lỗi là ở khâu GHI SỐ VÀO HTML. Muốn chứng minh đã sửa
   thì phải chạy đúng các hàm render rồi đọc lại nội dung các ô HTML.

   Ở đây ta dựng một DOM GIẢ (fake DOM) tối thiểu: mỗi id trong index.html là
   1 object có .textContent / .innerHTML để hứng dữ liệu. Sau đó:
     1) nạp engine.js  →  setRealScores(điểm thật từng món)
     2) nạp app.js     →  lấy ra computeTotals / renderScores / renderSkillTargets
     3) chọn ải thật   →  optimizeExact  →  gắn .score  →  renderScores()
     4) ĐỌC LẠI các ô #valNormalScore / #valMaxScore2 / #skillTargetCards …

   Chạy: node tools/_test-render.cjs
   ============================================================================ */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const E = require(path.join(root, "engine.js"));
globalThis.NSTTEngine = E;

/* ───────────────────────── 1. DOM GIẢ ───────────────────────── */
const htmlSrc = fs.readFileSync(path.join(root, "index.html"), "utf8");
const htmlIds = [...htmlSrc.matchAll(/\bid\s*=\s*"([^"]+)"/g)].map((m) => m[1]);

function makeEl(id = "") {
  const el = {
    id,
    textContent: "",
    innerHTML: "",
    value: "",
    checked: false,
    dataset: {},
    children: [],
    style: { setProperty() {}, removeProperty() {}, getPropertyValue: () => "" },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    appendChild(c) { this.children.push(c); return c; },
    removeChild() {}, insertBefore(c) { return c; }, replaceChildren() {},
    addEventListener() {}, removeEventListener() {}, focus() {}, blur() {},
    select() {}, remove() {}, click() {}, setAttribute() {}, removeAttribute() {},
    getAttribute: () => null, hasAttribute: () => false,
    querySelector: () => null, querySelectorAll: () => [],
    closest: () => null, scrollIntoView() {},
    getBoundingClientRect: () => ({ top: 0, left: 0, width: 0, height: 0 }),
    insertAdjacentHTML() {}, cloneNode() { return makeEl(id); },
    offsetWidth: 100, offsetHeight: 20
  };
  return el;
}

const byId = new Map();
for (const id of htmlIds) byId.set(id, makeEl(id));

/* Giá trị mặc định giống index.html để computeTotals đọc ra đúng */
byId.get("selSmileLv").value = "9";
byId.get("selCharmLv").value = "9";
byId.get("selSmileCasts").value = "2";
byId.get("selGuildBonus").value = "0";
byId.get("chkNoSkin").checked = false;
byId.get("txtEnemyScore").value = "";

const bodyEl = makeEl("body");
const documentEl = makeEl("documentElement");

globalThis.document = {
  getElementById: (id) => byId.get(id) || null,
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: (tag) => makeEl("new-" + tag),
  createDocumentFragment: () => makeEl("fragment"),
  addEventListener() {}, removeEventListener() {},
  body: bodyEl, documentElement: documentEl,
  execCommand() { return true; }
};
globalThis.window = globalThis;
/* Node ≥21 có sẵn globalThis.navigator ở dạng GETTER-ONLY → phải defineProperty */
try {
  Object.defineProperty(globalThis, "navigator", {
    value: { clipboard: null, userAgent: "node-test" },
    configurable: true, writable: true
  });
} catch { /* đã ghi được thì bỏ qua */ }
globalThis.localStorage = {
  _d: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; }
};
globalThis.requestAnimationFrame = (fn) => { try { fn(1e9); } catch {} return 1; };
globalThis.cancelAnimationFrame = () => {};
globalThis.performance = globalThis.performance || { now: () => Date.now() };
globalThis.fetch = () => Promise.reject(new Error("không dùng fetch trong test"));
globalThis.alert = () => {};
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
globalThis.URL = globalThis.URL || {}; globalThis.URL.createObjectURL = () => "blob:test";

/* ─────────────────── 2. NẠP app.js (không gọi boot) ─────────────────── */
let src = fs.readFileSync(path.join(root, "app.js"), "utf8");
/* Bỏ lời gọi boot() ở cuối file — ta tự điều khiển luồng */
src = src.replace(/\n\s*boot\(\);\s*$/, "\n");
if (/\nboot\(\);\s*$/.test(src)) {
  console.error("❌ Không cắt được lời gọi boot() cuối app.js");
  process.exit(1);
}
/* Trả ra các hàm nội bộ cần test (chúng là function-scope của app.js) */
src += `
;return {
  state, Engine, computeTotals, renderScores, renderSkillTargets, renderSkillPartTable,
  scoreItem, attrVal, CORE_SLOTS, SMILE_PCT, CHARM_PCT, ATTRS, $, fmt
};
`;
let app;
try {
  app = new Function(src)();
} catch (err) {
  console.error("❌ app.js lỗi khi nạp:", err.message);
  process.exit(1);
}
console.log("✅ Nạp app.js thành công (không có ReferenceError)");

/* ─────────────────── 3. NẠP DỮ LIỆU THẬT ─────────────────── */
const items = JSON.parse(fs.readFileSync(path.join(root, "data", "items_vn.json"), "utf8"));
const stagesRaw = JSON.parse(fs.readFileSync(path.join(root, "data", "stages_vn.json"), "utf8"));
const realRes = JSON.parse(fs.readFileSync(path.join(root, "data", "real_scores.json"), "utf8"));
E.setRealScores(realRes);
const rs = E.realStats();
console.log(`✅ Nạp điểm thật: ${rs.loaded} món (${rs.tagged || 0} món có tag)`);

const index = E.buildIndex(items);

/* Gom mọi ải có trọng số */
const allStages = [];
for (const vol of stagesRaw.volumes || []) {
  for (const ch of vol.chapters || []) {
    for (const st of ch.stages || []) {
      if (st && st.attributes && Object.keys(st.attributes).length) allStages.push(st);
    }
  }
}
console.log(`✅ Ải có trọng số: ${allStages.length}`);

/* ─────────── 4. CHẠY ĐÚNG LUỒNG UI rồi ĐỌC LẠI HTML ─────────── */
const num = (t) => Number(String(t).replace(/[^\d]/g, ""));
let pass = 0, fail = 0;
const FAILS = [];

const N = 8;
for (let t = 0; t < N; t++) {
  const st = allStages[Math.floor(Math.random() * allStages.length)];
  const w10 = E.stageAttrsToArray(st.attributes);
  if (w10.every((x) => x === 0)) continue;

  app.state.currentWeights = w10;
  app.state.currentStage = { id: String(st.id), name: st.name, stageNum: st.stage_num, weights: w10 };

  /* Giống runOptimization(): chọn bộ rồi GẮN .score vào từng món */
  const opts = { smilePct: app.SMILE_PCT[9], charmPct: app.CHARM_PCT[9], casts: 2, noSkin: false, guildPct: 0 };
  const res = E.optimizeExact(index, w10, opts);
  if (!res) { console.warn(`⚠️ ải ${st.id}: optimizeExact null`); continue; }
  const polished = E.polishExact(index, w10, opts, res);
  app.state.outfit = polished.outfit.map((it) => ({ ...it, score: app.scoreItem(it, w10) }));

  /* GỌI ĐÚNG HÀM RENDER CỦA APP */
  try {
    app.renderScores();
  } catch (err) {
    fail++;
    FAILS.push(`ải ${st.id}: renderScores() ném lỗi — ${err.message}`);
    continue;
  }

  /* Đọc lại nội dung các ô HTML */
  const normalTxt = byId.get("valNormalScore").textContent;
  const maxTxt = byId.get("valMaxScore2").textContent;
  const maxB = byId.get("valMaxScore2b").textContent;
  const baseTxt = byId.get("valBaseScore").textContent;
  const gainTxt = byId.get("lblMatchGain").textContent;
  const targetHtml = byId.get("skillTargetCards").innerHTML;
  const partHtml = byId.get("skillPartTable").innerHTML;
  const realBadge = byId.get("lblRealBadge").textContent;

  const nBase = num(normalTxt), nMax = num(maxTxt), nMaxB = num(maxB), nValBase = num(baseTxt);

  const problems = [];
  if (!Number.isFinite(nBase) || nBase <= 0) problems.push(`#valNormalScore = "${normalTxt}"`);
  if (!Number.isFinite(nMax) || nMax <= 0) problems.push(`#valMaxScore2 = "${maxTxt}"`);
  if (!Number.isFinite(nMaxB) || nMaxB <= 0) problems.push(`#valMaxScore2b = "${maxB}"`);
  if (nMax !== nMaxB) problems.push(`MAX lệch nhau: ${nMax} vs ${nMaxB}`);
  if (nMax < nBase) problems.push(`MAX (${nMax}) < Gốc (${nBase})`);
  if (!/target-card/.test(targetHtml)) problems.push("#skillTargetCards KHÔNG render thẻ thuộc tính");
  if (!/skill-step/.test(partHtml)) problems.push("#skillPartTable KHÔNG render bảng cộng dồn");
  if (!/Điểm thật/.test(realBadge)) problems.push(`#lblRealBadge = "${realBadge}"`);

  if (problems.length) {
    fail++;
    FAILS.push(`ải ${st.id} "${st.name}": ` + problems.join(" · "));
  } else {
    pass++;
    console.log(
      `✓ ải ${String(st.id).padEnd(8)} gốc=${normalTxt.padStart(9)} → MAX=${maxTxt.padStart(10)}` +
      ` · ${polished.outfit.length} món · thẻ=${/target-card/.test(targetHtml) ? "OK" : "X"}` +
      ` · bảng=${/skill-step/.test(partHtml) ? "OK" : "X"}`
    );
    console.log(`   ${gainTxt}`);
    /* Trích tên 2 thuộc tính đích đã render để xem bằng mắt */
    const names = [...targetHtml.matchAll(/class="tc-name"[^>]*>([^<]+)</g)].map((m) => m[1]);
    console.log(`   🎯 Thuộc tính đích: ${names.join("  +  ") || "(không đọc được)"}`);
  }
}

console.log("\n──────────────── KẾT QUẢ ────────────────");
console.log(`Ải hiển thị điểm ĐẦY ĐỦ : ${pass}/${pass + fail}`);
if (FAILS.length) {
  console.log(`❌ HỎNG ${FAILS.length}:`);
  for (const f of FAILS) console.log("   - " + f);
  process.exit(1);
}
console.log("✅ MỌI Ô ĐIỂM TRÊN GIAO DIỆN ĐỀU ĐƯỢC GHI SỐ THẬT (không còn trắng/NaN)");
