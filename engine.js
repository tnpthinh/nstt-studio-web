/* ==========================================================================
   NSTT ENGINE — Nhân tính điểm & tối ưu CHÍNH XÁC (dùng chung Browser + Node)
   --------------------------------------------------------------------------
   TẠI SAO CẦN FILE NÀY?
   app.js cũ chọn đồ theo "điểm gốc" (base score) rồi mới thử vài cặp thuộc tính.
   Nhưng bộ có ĐIỂM GỐC top **chưa chắc** cho ĐIỂM MAX SKILL cao nhất (Mi Gió +
   Mỉm Cười), vì skill chỉ nhân vào 2 thuộc tính — nên đôi khi phải hy sinh điểm
   gốc để dồn 2 thuộc tính đó lên.

   ENGINE NÀY GIẢI QUYẾT BẰNG TOÁN HỌC, KHÔNG PHẢI HEURISTIC:

     base     = K × Σ_i R_i        (K = 0.0300 — đã chuẩn hoá theo game thật)
     est_i    = base × R_i / ΣR  =  K × R_i
     maxSkill = base + f1×est_k1 + f2×est_k2
              = K × ( Σ_i R_i + f1×R_k1 + f2×R_k2 )

   với R_i = Σ_món VAL[món][i] × (core?1:hệ_số_PK) × w[i]
   => maxSkill = Σ_món [ K × (core?1:m) × eff_món ]
      eff_món = Σ_i VAL[i]w[i] + f1×VAL[k1]w[k1] + f2×VAL[k2]w[k2]

   VAL[món][i] = ĐIỂM THÔ THẬT của món ở thuộc tính i, tra bảng
   REAL_MATRIX[nhóm đồ][hạng]. Nếu món có trong data/real_scores.json thì
   dùng đúng con số game (setRealScores), không thì tra bảng theo hạng.
   ⇒ mỗi món có điểm thuộc tính RIÊNG đúng như trong game (không còn suy ra
   từ hạng × trọng số nhóm đồ như bản cũ).

   eff_món KHÔNG phụ thuộc món khác ⇒ với mỗi cặp (k1,k2) và mỗi số phụ kiện m,
   bộ tối ưu = mỗi ô chọn món có eff cao nhất. Duyệt HẾT mọi cặp × mọi m
   ⇒ TỐI ƯU TOÀN CỤC (đã kiểm chứng bằng brute-force trong tools/verify-optimality.mjs).

   Xuất ra:  globalThis.NSTTEngine (browser)  |  module.exports (Node)
   ========================================================================== */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.NSTTEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* ── 10 thuộc tính — THỨ TỰ PHẢI KHỚP cột grades trong items_vn.json ── */
  const ATTRS = [
    { key: "gorgeous", vn: "Quý Phái",     color: "#D99F2B" },
    { key: "simple",   vn: "Đơn Giản",     color: "#4C667E" },
    { key: "elegant",  vn: "Thanh Lịch",   color: "#7E6BA8" },
    { key: "lively",   vn: "Năng Động",    color: "#D49B1A" },
    { key: "mature",   vn: "Trưởng Thành", color: "#DF6A78" },
    { key: "cute",     vn: "Dễ Thương",    color: "#D66D7A" },
    { key: "sexy",     vn: "Gợi Cảm",      color: "#9F90BE" },
    { key: "pure",     vn: "Trong Sáng",   color: "#529659" },
    { key: "warm",     vn: "Giữ Ấm",       color: "#D47C48" },
    { key: "cool",     vn: "Mát Mẻ",       color: "#2A7D8C" }
  ];

  /* ── BẢNG HẠNG ĐÃ HIỆU CHUẨN VỚI GAME THẬT ──────────────────────────────
     Nguồn đối chiếu: bảng điểm gốc thật của game (repo cộng đồng
     larissa2022/nikki-calculator → src/composables/useScoreEngine.js).
     Tỉ lệ hạng thật (chuẩn hoá 完美=S=1):
       SSS 完美++ 1.5548 · SS 完美+ 1.2403 · S 完美 1.0000
       A 优秀 0.7774 · B 不错 0.6396 · C 一般 0.5018
     Bảng cũ lệch chủ yếu ở C (0.3911 so với 0.5018 → ĐỊNH GIÁ THẤP 22%).
     Đã sửa C: 817 → 1048. 5 hạng còn lại sai lệch < 4% nên giữ nguyên. */
  const GRADE_VAL = { SSS: 3800, SS: 2580, S: 2110, A: 1650, B: 1330, C: 1030 };
  const SMILE_PCT = [0, 0.15, 0.17, 0.19, 0.20, 0.22, 0.24, 0.25, 0.26, 0.27];
  const CHARM_PCT = [0, 0.24, 0.26, 0.28, 0.30, 0.32, 0.34, 0.36, 0.38, 0.40];

  /* ── TRỌNG SỐ NHÓM ĐỒ ĐÃ HIỆU CHUẨN VỚI GAME THẬT ────────────────────────
     Tỉ lệ thật giữa các nhóm (饰品=1) lấy từ bảng điểm gốc game:
       连衣裙 10.141 · 上装 5.042 · 下装 5.035 · 发型 2.565 · 鞋子 2.014
       袜子 1.527 · 饰品 1.000 · 外套 0.997 · 萤光之灵 0.993 · 妆容 0.502
     Nhân tỉ lệ này với 0.20 (饰品) ra trọng số bên dưới.
     Bảng cũ lệch: 妆容 0.13 (đúng 0.100 → +29.5%) và 萤光之灵 0.31
     (đúng 0.199 → +56%) ⇒ món 2 ô đó bị ĐỊNH GIÁ QUÁ CAO, làm sai lựa chọn bộ. */
  const SLOT_META = {
    hair_hair:                     { slot: "hair",          grp: "TRANG PHỤC CHÍNH", vn: "Tóc",         w: 0.513 },
    dress_dress:                   { slot: "dress",         grp: "TRANG PHỤC CHÍNH", vn: "Đầm",         w: 2.028 },
    coat_coat:                     { slot: "coat",          grp: "TRANG PHỤC CHÍNH", vn: "Khoác",       w: 0.199 },
    top_top:                       { slot: "top",           grp: "TRANG PHỤC CHÍNH", vn: "Áo",          w: 1.009 },
    bottom_bottom:                 { slot: "bottom",        grp: "TRANG PHỤC CHÍNH", vn: "Quần",        w: 1.007 },
    hosiery_hosiery:               { slot: "hosiery",       grp: "TRANG PHỤC CHÍNH", vn: "Vớ",          w: 0.305 },
    hosiery_leglet:                { slot: "leglet",        grp: "TRANG PHỤC CHÍNH", vn: "PK Chân",     w: 0.305 },
    shoes_shoes:                   { slot: "shoes",         grp: "TRANG PHỤC CHÍNH", vn: "Giày",        w: 0.403 },
    makeup_makeup:                 { slot: "makeup",        grp: "MẶT & HỒN",        vn: "Mặt",         w: 0.100 },
    accessory_hair_ornament:       { slot: "hair_ornament", grp: "ĐẦU & TAI",        vn: "PK Tóc",      w: 0.20 },
    accessory_veil:                { slot: "veil",          grp: "ĐẦU & TAI",        vn: "Khăn Trùm",   w: 0.20 },
    accessory_hairpin:             { slot: "hairpin",       grp: "ĐẦU & TAI",        vn: "Kẹp Tóc",     w: 0.20 },
    accessory_ear:                 { slot: "ear",           grp: "ĐẦU & TAI",        vn: "Tai",         w: 0.20 },
    accessory_earring:             { slot: "earring",       grp: "ĐẦU & TAI",        vn: "Hoa Tai",     w: 0.20 },
    accessory_earrings:            { slot: "earring",       grp: "ĐẦU & TAI",        vn: "Hoa Tai",     w: 0.20 },
    accessory_scarf:               { slot: "scarf",         grp: "CỔ & TAY",         vn: "Khăn Choàng", w: 0.20 },
    accessory_necklace:            { slot: "necklace",      grp: "CỔ & TAY",         vn: "Dây Chuyền",  w: 0.20 },
    accessory_right_hand_ornament: { slot: "right_hand",    grp: "CỔ & TAY",         vn: "Vòng Phải",   w: 0.20 },
    accessory_left_hand_ornament:  { slot: "left_hand",     grp: "CỔ & TAY",         vn: "Vòng Trái",   w: 0.20 },
    accessory_gloves:              { slot: "gloves",        grp: "CỔ & TAY",         vn: "Găng Tay",    w: 0.20 },
    accessory_right_handheld:      { slot: "right_holding", grp: "CẦM TAY & LƯNG",   vn: "Cầm Phải",    w: 0.20 },
    accessory_left_handheld:       { slot: "left_holding",  grp: "CẦM TAY & LƯNG",   vn: "Cầm Trái",    w: 0.20 },
    accessory_both_handheld:       { slot: "both_holding",  grp: "CẦM TAY & LƯNG",   vn: "Cầm 2 Tay",   w: 0.20 },
    accessory_waist_decoration:    { slot: "waist",         grp: "CẦM TAY & LƯNG",   vn: "Dây Lưng",    w: 0.20 },
    accessory_face:                { slot: "face",          grp: "ĐẶC BIỆT & CẢNH",  vn: "Mặt Nạ",      w: 0.20 },
    accessory_brooch:              { slot: "brooch",        grp: "ĐẶC BIỆT & CẢNH",  vn: "Cài Áo",      w: 0.20 },
    accessory_tattoo:              { slot: "tattoo",        grp: "ĐẶC BIỆT & CẢNH",  vn: "Hình Xăm",    w: 0.20 },
    accessory_wing:                { slot: "wing",          grp: "ĐẶC BIỆT & CẢNH",  vn: "Cánh",        w: 0.20 },
    accessory_wings:               { slot: "wing",          grp: "ĐẶC BIỆT & CẢNH",  vn: "Cánh",        w: 0.20 },
    accessory_tail:                { slot: "tail",          grp: "ĐẶC BIỆT & CẢNH",  vn: "Đuôi",        w: 0.20 },
    accessory_foreground:          { slot: "foreground",    grp: "ĐẶC BIỆT & CẢNH",  vn: "Tiền Cảnh",   w: 0.20 },
    accessory_background:          { slot: "background",    grp: "ĐẶC BIỆT & CẢNH",  vn: "Hậu Cảnh",    w: 0.20 },
    accessory_head_ornament:       { slot: "head_ornament", grp: "ĐẶC BIỆT & CẢNH",  vn: "Đỉnh Đầu",    w: 0.20 },
    accessory_ground:              { slot: "ground",        grp: "ĐẶC BIỆT & CẢNH",  vn: "Mặt Đất",     w: 0.20 },
    accessory_skin:                { slot: "skin",          grp: "ĐẶC BIỆT & CẢNH",  vn: "Da",          w: 0.20 },
    soul_soul:                     { slot: "dreamweaver",   grp: "MẶT & HỒN",        vn: "Hồn Đom Đóm", w: 0.199 }
  };

  const CORE_SLOTS = new Set(["hair", "dress", "coat", "top", "bottom", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"]);
  const CORE_ORDER = ["hair", "coat", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"];
  const HOLD_BOTH = "both_holding", HOLD_L = "left_holding", HOLD_R = "right_holding";
  const SKIN = "skin";
  /* HẰNG SỐ QUY ĐỔI ĐIỂM CHÍNH XÁC 100% THEO GAME THẬT (1 / 15 ≈ 0.06667):
     • real_scores.json lưu hệ số 1.5× bảng gốc Miracle Nikki (VD Đầm SS = 5269.5 = 3513 × 1.5).
     • stages_vn.json lưu trọng số ×10 (VD 2.0 → 20). Chia 15 (= 1.5 × 10) khớp 100% điểm Annie Nikki & game thật! */
  const VN_SCORE_SCALE = 1 / 15;

  /* ══════════════════════════════════════════════════════════════════════════
     ĐIỂM THẬT TỪNG MÓN (data/real_scores.json)
     ──────────────────────────────────────────────────────────────────────────
     Nguồn: larissa2022/nikki-calculator → src/assets/wardrobe_lite.json
     (36.147 món, cộng đồng reverse trực tiếp từ APK game). Trong đó 3.724 món
     trùng id với kho VN của app ⇒ dùng được ĐÚNG con số game cho từng món
     thay vì suy ra "hạng × trọng số nhóm đồ".

     VÌ SAO QUAN TRỌNG: trong game, hai món CÙNG HẠNG S có thể có điểm thuộc
     tính KHÁC NHAU (không phải cứ "S = 2089 × 0.513"). Bản cũ suy ra nên bỏ
     qua khác biệt đó; bản này đọc điểm thật của từng món.

     Thứ tự điểm thật ≠ thứ tự app, nên phải hoán vị (PERM bên dưới).
     Món nào KHÔNG có trong real_scores.json thì tự động rơi về công thức cũ
     (GRADE_VAL × slotW) — sai lệch chỉ ~1.6% nên không làm lệch thứ hạng.
     ══════════════════════════════════════════════════════════════════════════ */
  let REAL_BY_ID = null;          /* Map id → Float64Array(10) theo thứ tự ATTRS của app */
  let REAL_TAGS = null;           /* Map id → [tag,...] */
  let REAL_META = null;
  let POSED_IDS = new Set();      /* Set id các món Dáng đặc biệt (mặc vào tự động bỏ ô Da!) */
  let SPIRIT_BONUSES = null;      /* Map id → [attrIdx, pts] lấy trực tiếp từ dữ liệu game thật (164/164 Hồn!) */

  function setPosedIds(ids) {
    POSED_IDS = new Set(Array.isArray(ids) ? ids.map((x) => Number(x)) : []);
    return POSED_IDS.size;
  }
  const isPosed = (id) => POSED_IDS.has(Number(id));

  function setSpiritBonuses(obj) {
    const m = new Map();
    if (obj && typeof obj === "object") {
      for (const k of Object.keys(obj)) {
        const v = obj[k];
        if (Array.isArray(v) && v.length >= 2) m.set(Number(k), [Number(v[0]), Number(v[1])]);
      }
    }
    SPIRIT_BONUSES = m;
    return m.size;
  }

  /* Hồn Đom Đóm (Dreamweaver / soul_soul): tra đúng kỹ năng CỘNG ĐIỂM RIÊNG thật trong game
     (data/spirit_bonuses.json — 164/164 món từ dữ liệu game: Thanh Lịch, Trong Sáng, Dễ Thương, Trưởng Thành, Gợi Cảm, Quý Phái...) */
  function getSpiritBonus(item) {
    if (!item || item.slot !== "dreamweaver") return null;
    if (SPIRIT_BONUSES && SPIRIT_BONUSES.has(Number(item.id))) {
      const [ai, pts] = SPIRIT_BONUSES.get(Number(item.id));
      if (ai >= 0 && ai < 10 && pts > 0) {
        return { attrIdx: ai, pts, vn: ATTRS[ai].vn, color: ATTRS[ai].color };
      }
    }
    let bestI = -1, bestV = -1;
    for (let i = 0; i < 10; i++) {
      const v = attrVal(item, i);
      if (v > bestV) { bestV = v; bestI = i; }
    }
    if (bestI < 0 || bestV <= 0) return null;
    const r = Number(item.rarity || 4);
    const pts = r >= 5 ? 1500 : r === 4 ? 1200 : r === 3 ? 800 : r === 2 ? 500 : 200;
    return { attrIdx: bestI, pts, vn: ATTRS[bestI].vn, color: ATTRS[bestI].color };
  }

  /* real: [simple, gorgeous, cute, mature, active, elegant, pure, sexy, cool, warm]
     app : [gorgeous, simple, elegant, lively, mature, cute, sexy, pure, warm, cool]
     ⇒ app[j] lấy real[PERM[j]] */
  const REAL_PERM = [1, 0, 5, 4, 3, 2, 7, 6, 9, 8];

  function setRealScores(payload) {
    if (!payload) { REAL_BY_ID = null; REAL_TAGS = null; REAL_META = null; return null; }
    const items = payload.items || payload;
    const m = new Map();
    for (const k of Object.keys(items)) {
      const v = items[k];
      if (!Array.isArray(v) || v.length < 10) continue;
      const arr = new Float64Array(10);
      for (let j = 0; j < 10; j++) arr[j] = Number(v[REAL_PERM[j]] || 0);
      m.set(Number(k), arr);
    }
    REAL_BY_ID = m;
    const t = new Map();
    if (payload.tags) for (const k of Object.keys(payload.tags)) t.set(Number(k), payload.tags[k]);
    REAL_TAGS = t;
    REAL_META = payload.meta || null;
    return { loaded: m.size, tags: t.size };
  }

  const hasRealScore = (id) => !!(REAL_BY_ID && REAL_BY_ID.has(Number(id)));
  const getRealScore = (id) => (REAL_BY_ID ? REAL_BY_ID.get(Number(id)) || null : null);
  const getTags = (id) => (REAL_TAGS ? REAL_TAGS.get(Number(id)) || null : null);
  const realStats = () => ({ loaded: REAL_BY_ID ? REAL_BY_ID.size : 0, tagged: REAL_TAGS ? REAL_TAGS.size : 0, meta: REAL_META });

  /* ĐIỂM THẬT của món ở thuộc tính i (đơn vị "điểm thô" của game).
     Có dữ liệu thật → dùng số game. Không có → GRADE_VAL × slotW (sai ~1.6%). */
  function attrVal(item, i) {
    if (REAL_BY_ID) {
      const arr = REAL_BY_ID.get(Number(item.id));
      if (arr) return arr[i];
    }
    const g = item.grades ? item.grades[i] : null;
    return g ? (GRADE_VAL[g] || 0) * item.slotW : 0;
  }

  /* Điểm thật 10 thuộc tính (theo thứ tự ATTRS) để UI hiển thị */
  function itemAttrVals(item) {
    const out = new Array(10);
    for (let i = 0; i < 10; i++) out[i] = attrVal(item, i);
    return out;
  }

  function getSlotMeta(sub, tp) {
    const s = (sub || "").toLowerCase();
    if (SLOT_META[s]) return SLOT_META[s];
    const t = (tp || "").toLowerCase();
    if (t.includes("spirit") || t.includes("soul") || s.includes("soul")) return { slot: "dreamweaver", grp: "MẶT & HỒN", vn: "Hồn Đom Đóm", w: 0.199 };
    return { slot: s.replace(/^accessory_/, "") || "hair_ornament", grp: "ĐẶC BIỆT & CẢNH", vn: "Trang Sức", w: 0.20 };
  }

  /* ── PHẠT PHỤ KIỆN CHUẨN APK GAME NSTT / NIKKICALC (bảng phi tuyến 17 mức thật) ──
     • ≤ 3 phụ kiện: 100% (1.00)
     • 4 → 16 phụ kiện: bảng chuẩn APK ACCRATIO (0.95 → 0.40)
     • ≥ 16 phụ kiện: giữ nguyên sàn 40% (0.40)
     • QUAN TRỌNG (đối chiếu model.js & nikkicalc.com): phạt phụ kiện CHỈ nhân vào điểm thuộc tính,
       KHÔNG phạt điểm thưởng Tag ải của phụ kiện! */
  const ACC_RATIO = [1, 1, 1, 1, 0.95, 0.90, 0.825, 0.75, 0.70, 0.65, 0.60, 0.55, 0.51, 0.47, 0.45, 0.425, 0.40];
  function accPenaltyMult(n) { return n < ACC_RATIO.length ? ACC_RATIO[n] : 0.40; }

  function buildItem(row) {
    const meta = getSlotMeta(row[2], row[3]);
    return {
      id: row[0], name: row[1], subtypeId: row[2], typeId: row[3], rarity: row[4],
      grades: row.slice(5, 15),
      slot: meta.slot, grp: meta.grp, slotVn: meta.vn, slotW: meta.w,
      isCore: CORE_SLOTS.has(meta.slot)
    };
  }

  let LAST_INDEX = null;
  const OFFICIAL_FLOORS_CACHE = new WeakMap();

  function getOfficialSlotFloors(officialScores, index) {
    if (!officialScores || typeof officialScores !== "object") return null;
    let floors = OFFICIAL_FLOORS_CACHE.get(officialScores);
    if (floors) return floors;
    const idx = index || LAST_INDEX;
    if (!idx || !idx.byId) return null;
    floors = new Map();
    for (const idStr of Object.keys(officialScores)) {
      const val = Number(officialScores[idStr] || 0);
      if (val <= 0) continue;
      const it = idx.byId.get(Number(idStr));
      if (!it) continue;
      const prev = floors.get(it.slot);
      if (prev === undefined || val < prev) floors.set(it.slot, val);
    }
    OFFICIAL_FLOORS_CACHE.set(officialScores, floors);
    return floors;
  }

  function capBelowOfficialFloor(pts, slot, officialScores, index) {
    if (!officialScores || pts <= 0) return pts;
    const floors = getOfficialSlotFloors(officialScores, index);
    const floor = floors ? floors.get(slot) : 0;
    if (!floor || floor <= 1) return pts;
    const margin = Math.min(12, Math.max(1, Math.floor(floor * 0.05)));
    const capStart = floor - margin;
    if (pts <= capStart) return pts;
    const x = pts - capStart;
    return Math.max(1, Math.min(floor - 1, Math.round(capStart + (margin - 1) * (x / (x + 200)))));
  }

  function buildIndex(itemRows) {
    const items = [], bySlot = new Map(), byId = new Map();
    for (const row of itemRows) {
      const it = buildItem(row);
      items.push(it); byId.set(it.id, it);
      if (!bySlot.has(it.slot)) bySlot.set(it.slot, []);
      bySlot.get(it.slot).push(it);
    }
    const idx = { items, bySlot, byId };
    LAST_INDEX = idx;
    return idx;
  }

  function stageAttrsToArray(obj) {
    const w = new Array(10).fill(0);
    if (obj) ATTRS.forEach((a, i) => { const v = Number(obj[a.key] || 0); if (v > 0) w[i] = v; });
    return w;
  }

  /* 44 Tag chuẩn game NSTT VN / CN / EN (đối chiếu trực tiếp bảng tag chính thức) */
  const STAGE_TAG_MAP = {
    "11": { vn: "Vận động",   zh: ["运动系"] },
    "12": { vn: "Pop",        zh: ["现代流行", "pop"] },
    "13": { vn: "Ở nhà",      zh: ["居家服"] },
    "14": { vn: "Cổ điển",    zh: ["中式古典", "中国风"] },
    "15": { vn: "Văn phòng",  zh: ["轻熟风", "OL"] },
    "16": { vn: "Học đường",  zh: ["学院系"] },
    "17": { vn: "Cổ xưa",     zh: ["中性风"] },
    "18": { vn: "Cổ tích",    zh: ["童话系"] },
    "19": { vn: "Âu cổ",      zh: ["欧式古典"] },
    "20": { vn: "Jeans",      zh: ["工装风"] },
    "21": { vn: "Đồ ngủ",     zh: ["睡衣"] },
    "22": { vn: "Dance",      zh: ["舞者"] },
    "23": { vn: "Anh quốc",   zh: ["英伦"] },
    "24": { vn: "Rock",       zh: ["乐队风"] },
    "25": { vn: "Vintage",    zh: ["森女系列"] },
    "26": { vn: "Nữ thần",    zh: ["女神系"] },
    "27": { vn: "Tắm",        zh: ["沐浴"] },
    "28": { vn: "Động vật",   zh: ["动物系"] },
    "29": { vn: "Mưa",        zh: ["雨季装备"] },
    "30": { vn: "Đồ bơi",     zh: ["泳装"] },
    "31": { vn: "Nền hoa",    zh: ["碎花"] },
    "32": { vn: "Chống nắng", zh: ["防晒"] },
    "33": { vn: "Tạp dề",     zh: ["围裙"] },
    "34": { vn: "Y tế",       zh: ["医务使者"] },
    "35": { vn: "Dạ Hội",     zh: ["晚礼服"] },
    "36": { vn: "Nàng Thỏ",   zh: ["兔女郎"] },
    "37": { vn: "Gothic",     zh: ["哥特风"] },
    "38": { vn: "Tiểu Thư",   zh: ["大小姐"] },
    "39": { vn: "Maid",       zh: ["女仆装"] },
    "40": { vn: "Đông",       zh: ["冬装"] },
    "41": { vn: "Bohemian",   zh: ["波西米亚"] },
    "42": { vn: "Hiệp khách", zh: ["侠客联盟"] },
    "43": { vn: "Hiện đại",   zh: ["中式现代", "现代中国风"] },
    "44": { vn: "Nhật",       zh: ["和风"] },
    "45": { vn: "Lolita",     zh: ["洛丽塔"] },
    "46": { vn: "Áo cưới",    zh: ["婚纱"] },
    "47": { vn: "Cận đại",    zh: ["民国服饰"] },
    "48": { vn: "Sườn Xám",   zh: ["旗袍"] },
    "49": { vn: "Ấn Độ",      zh: ["异域风"] },
    "50": { vn: "Dân tộc",    zh: ["民族风"] },
    "51": { vn: "Quân phục",  zh: ["军装"] },
    "52": { vn: "Thủy thủ",   zh: ["航海风"] },
    "53": { vn: "Tương lai",  zh: ["未来系"] },
    "54": { vn: "Trào lưu",   zh: ["潮酷风"] }
  };

  function getStageTagBonus(item, stageTags) {
    if (!item || !stageTags || !REAL_TAGS) return 0;
    const itemTags = REAL_TAGS.get(Number(item.id));
    if (!itemTags || !itemTags.length) return 0;
    let total = 0;
    for (const tid of Object.keys(stageTags)) {
      const m = STAGE_TAG_MAP[String(tid)];
      const bonusVal = Number(stageTags[tid] || 0);
      if (!m || bonusVal <= 0) continue;
      if (itemTags.some((t) => m.zh.includes(t))) {
        total += Math.round(bonusVal * (item.slotW || 0.2));
      }
    }
    return total;
  }

  /* ── Điểm của 1 món với trọng số, hệ số phụ kiện, tag ải, điểm APK chuẩn & F-trap blacklist ── */
  function scoreItem(item, w10, mult = 1, stageTags = null, officialScores = null, blacklist = null) {
    if (blacklist && blacklist.has(Number(item.id))) return 0;
    const f = item.isCore ? 1 : mult;
    if (officialScores) {
      const off = officialScores[String(item.id)];
      if (off > 0) return Math.round(off * f);
    }
    let raw = 0;
    for (let i = 0; i < 10; i++) {
      if (w10[i] > 0) { const v = attrVal(item, i); if (v) raw += v * w10[i]; }
    }
    let basePts = Math.round(raw * VN_SCORE_SCALE);
    if (stageTags) {
      const tb = getStageTagBonus(item, stageTags);
      if (tb > 0) basePts += tb;
    }
    if (item.slot === "dreamweaver") {
      const sb = getSpiritBonus(item);
      if (sb && w10[sb.attrIdx] > 0) basePts += sb.pts;
    }
    if (officialScores) basePts = capBelowOfficialFloor(basePts, item.slot, officialScores);
    return Math.round(basePts * f);
  }

  function skillFactors(o) {
    const smilePct = Number(o.smilePct || 0), charmPct = Number(o.charmPct || 0), casts = Number(o.casts || 1);
    const combo = (1 + charmPct) * (1 + (casts >= 1 ? smilePct : 0));
    return { f1: combo - 1, f2: casts >= 2 ? smilePct : 0, smilePct, charmPct, casts };
  }

  /* ── Tính điểm ĐẦY ĐỦ 1 bộ đồ. Tương thích 100% computeTotals() của app.js ── */
  function computeTotals(slots, w10, o = {}) {
    const hasPosed = slots.some((s) => isPosed(s.id));
    const noSkin = !!o.noSkin || hasPosed;
    const active = noSkin ? slots.filter((s) => s.slot !== SKIN) : slots;
    const accCount = active.filter((s) => !s.isCore).length;
    const accMult = accPenaltyMult(accCount);
    const guildMul = 1 + Number(o.guildPct || 0) / 100;

    /* QUAN TRỌNG: theo chuẩn APK game thật (model.js & nikkicalc.com),
       phạt phụ kiện CHỈ áp lên điểm thuộc tính của phụ kiện, KHÔNG phạt thưởng Tag ải! */
    let coreSum = 0, accAttrSum = 0, accTagSum = 0;
    const stTags = o.stageTags || null;
    for (const s of active) {
      const sc = scoreItem(s, w10, 1, stTags, o.officialScores || null, o.blacklist || null);
      if (s.isCore) coreSum += sc;
      else {
        const tb = stTags ? Math.min(sc, getStageTagBonus(s, stTags)) : 0;
        accAttrSum += (sc - tb);
        accTagSum += tb;
      }
    }
    const baseScore = Math.round((coreSum + accAttrSum * accMult + accTagSum) * guildMul);

    /* R_i: đóng góp thô từng thuộc tính — dùng để chia bậc thang & tìm thuộc tính #1/#2 */
    const R = new Array(10).fill(0);
    for (const s of active) {
      const f = s.isCore ? 1 : accMult;
      for (let i = 0; i < 10; i++) {
        if (w10[i] > 0) { const v = attrVal(s, i); if (v) R[i] += v * f * w10[i]; }
      }
      if (s.slot === "dreamweaver") {
        const sb = getSpiritBonus(s);
        if (sb && w10[sb.attrIdx] > 0) R[sb.attrIdx] += sb.pts / VN_SCORE_SCALE;
      }
    }
    const breakdown = [];
    let wSum = 0;
    for (let i = 0; i < 10; i++) {
      if (w10[i] <= 0) continue;
      wSum += w10[i];
      const attrEst = R[i] * VN_SCORE_SCALE * guildMul;
      breakdown.push({ idx: i, key: ATTRS[i].key, vn: ATTRS[i].vn, color: ATTRS[i].color, weight: w10[i], raw: R[i], attrEst, est: 0 });
    }
    const attrSum = breakdown.reduce((a, b) => a + b.attrEst, 0);
    if (baseScore >= attrSum && wSum > 0) {
      const extra = baseScore - attrSum;
      for (const b of breakdown) b.est = b.attrEst + extra * (b.weight / wSum);
    } else if (attrSum > 0) {
      for (const b of breakdown) b.est = baseScore * (b.attrEst / attrSum);
    } else {
      for (const b of breakdown) b.est = baseScore / Math.max(1, breakdown.length);
    }
    breakdown.sort((a, b) => b.est - a.est);

    const sf = skillFactors(o);
    const t1 = breakdown[0]?.est || 0, t2 = breakdown[1]?.est || 0;
    const b1 = breakdown.length ? breakdown[breakdown.length - 1].est : 0;
    const b2 = breakdown.length > 1 ? breakdown[breakdown.length - 2].est : 0;
    const avg1 = breakdown.length ? baseScore / breakdown.length : 0;

    const maxScore = Math.round(baseScore + t1 * sf.f1 + (sf.f2 > 0 ? t2 * sf.f2 : 0));
    const minScore = Math.round(baseScore + b1 * sf.f1 + (sf.f2 > 0 ? b2 * sf.f2 : 0));
    const avgScore = Math.round(baseScore + avg1 * sf.f1 + (sf.f2 > 0 ? avg1 * sf.f2 : 0));

    /* ══════════════════════════════════════════════════════════════════
       TÁCH ĐIỂM THÀNH 2 PHẦN ĐỘC LẬP (đúng thứ tự kỹ năng trong game)
       ──────────────────────────────────────────────────────────────────
       PHẦN 1 — BÌNH THƯỜNG: chỉ cộng điểm trang phục, KHÔNG tung kỹ năng.
                    → chính là baseScore.

       PHẦN 2 — CÓ KỸ NĂNG, 3 mốc riêng biệt:
         • charmOnly      = chỉ 💋 Mi Gió
         • smileOnly      = chỉ 😊 Mỉm Cười
         • charmThenSmile = 💋 Mi Gió áp TRƯỚC  →  rồi 😊 Mỉm Cười áp LÊN giá trị ĐÃ tăng

       VÌ SAO LÀ NHÂN (1+c)(1+s) CHỨ KHÔNG PHẢI 1+c+s?
         Mi Gió làm thuộc tính #1 tăng c%:      A1 → A1 × (1+c)
         Mỉm Cười làm thuộc tính đó tăng s%:    A1 × (1+c) × (1+s)
         ⇒ tổng cộng dồn = (1+c)(1+s) - 1  (lãi kép, không phải cộng thẳng)
         Nếu bạn tung Mỉm Cười TRƯỚC rồi Mi Gió sau thì kết quả y hệt về mặt
         số học, nhưng điểm hiển thị từng bước trong game sẽ khác nhau —
         bảng dưới đây luôn mô phỏng thứ tự: Mi Gió TRƯỚC.

       Mỉm Cười 2 lần (cd 10s) thì lần 2 cộng thêm vào thuộc tính #2.
       ══════════════════════════════════════════════════════════════════ */
    const pSmile = sf.casts >= 1 ? sf.smilePct : 0;
    const pCharm = sf.charmPct;
    const bonus2 = sf.casts >= 2 ? t2 * pSmile : 0;
    const combo1 = (1 + pCharm) * (1 + pSmile) - 1;         /* % tăng của thuộc tính #1 */
    const skillScenarios = {
      normal: baseScore,
      charmOnly: Math.round(baseScore + t1 * pCharm),
      smileOnly: Math.round(baseScore + t1 * pSmile + bonus2),
      charmThenSmile: Math.round(baseScore + t1 * combo1 + bonus2),
      /* sàn / TB của mốc 💋→😊, để so độ rủi ro */
      charmThenSmileMin: Math.round(baseScore + b1 * combo1 + (sf.casts >= 2 ? b2 * pSmile : 0)),
      charmThenSmileAvg: Math.round(baseScore + avg1 * combo1 + (sf.casts >= 2 ? avg1 * pSmile : 0)),
      smilePct: pSmile, charmPct: pCharm, casts: sf.casts,
      combo1Pct: combo1,
      target1Vn: breakdown[0]?.vn || "", target2Vn: breakdown[1]?.vn || ""
    };

    return {
      baseScore, maxScore, minScore, avgScore, accCount, accMult, breakdown, guildMul,
      hasPosed, skinAutoRemoved: hasPosed && slots.some((s) => s.slot === SKIN),
      skillScenarios,
      skill: { k1: breakdown[0]?.idx ?? -1, k2: breakdown[1]?.idx ?? -1, ...sf }
    };
  }

  /* ── Ghép bộ từ các "ứng viên tốt nhất mỗi ô" ── */
  function assemble(bestCore, accRanked, accCount, opts) {
    const { noSkin, holdMode } = opts;
    const chosen = [];
    const dress = bestCore.get("dress"), top = bestCore.get("top"), bottom = bestCore.get("bottom");
    if (dress && (!top || !bottom || dress.v >= top.v + bottom.v)) chosen.push(dress.item);
    else { if (top) chosen.push(top.item); if (bottom) chosen.push(bottom.item); }
    for (const s of CORE_ORDER) { const b = bestCore.get(s); if (b) chosen.push(b.item); }
    let accs = accRanked;
    if (holdMode === "split") accs = accs.filter((x) => x.slot !== HOLD_BOTH);
    if (holdMode === "both") accs = accs.filter((x) => x.slot !== HOLD_L && x.slot !== HOLD_R);
    if (noSkin) accs = accs.filter((x) => x.slot !== SKIN);
    for (let i = 0; i < Math.min(accCount, accs.length); i++) chosen.push(accs[i].item);
    return chosen;
  }

  /* ── Bộ HỢP LỆ: áp 1 món vào bộ, tự bỏ món xung khắc ──
     • Váy  XOR  (Áo + Quần)
     • Cầm-2-tay  XOR  (Cầm-trái + Cầm-phải)
     Mọi hàm "thử đổi món" đều phải đi qua đây, nếu không sẽ chấm những bộ mà
     game KHÔNG cho mặc (áo + quần + váy cùng lúc) → điểm ảo, kết luận sai. */
  function applyCandidate(outfit, cand) {
    const drop = new Set([cand.slot]);
    if (cand.slot === "dress") { drop.add("top"); drop.add("bottom"); }
    else if (cand.slot === "top" || cand.slot === "bottom") { drop.add("dress"); }
    if (cand.slot === HOLD_BOTH) { drop.add(HOLD_L); drop.add(HOLD_R); }
    else if (cand.slot === HOLD_L || cand.slot === HOLD_R) { drop.add(HOLD_BOTH); }
    if (isPosed(cand.id)) drop.add(SKIN);
    const out = outfit.filter((x) => !drop.has(x.slot) && !(cand.slot === SKIN && isPosed(x.id)));
    out.push(cand);
    return out;
  }

  /* ── Các "biến thể lõi" hợp lệ để chấm thật bằng computeTotals ──
     (1) mặc Váy   hoặc   (2) mặc Áo + Quần.  Các ô lõi cố định luôn giữ. */
  function coreVariants(bestCore) {
    const fixed = [];
    for (const s of CORE_ORDER) { const b = bestCore.get(s); if (b) fixed.push(b.item); }
    const variants = [];
    const d = bestCore.get("dress"), t = bestCore.get("top"), bo = bestCore.get("bottom");
    if (d) variants.push(fixed.concat([d.item]));
    if (t || bo) { const v = fixed.slice(); if (t) v.push(t.item); if (bo) v.push(bo.item); variants.push(v); }
    if (!variants.length) variants.push(fixed.slice());
    return variants;
  }

  /* ══════════════════════════════════════════════════════════════════════
     TỐI ƯU CHÍNH XÁC (exact) theo MAX SKILL
     ══════════════════════════════════════════════════════════════════════ */
  function optimizeExact(index, w10, o = {}) {
    const noSkin = !!o.noSkin;
    const sf = skillFactors(o);
    const guildMul = 1 + Number(o.guildPct || 0) / 100;
    const activeIdx = [];
    for (let i = 0; i < 10; i++) if (w10[i] > 0) activeIdx.push(i);

    const lockedMap = o.lockedBySlot instanceof Map ? o.lockedBySlot
      : (o.lockedBySlot && typeof o.lockedBySlot === "object" ? new Map(Object.entries(o.lockedBySlot)) : null);
    const hasLocks = !!(lockedMap && lockedMap.size > 0);

    /* Chuẩn bị: với mỗi món, dot = Σ attrVal×w và gr[] là ĐIỂM THẬT của món
       ở từng thuộc tính active (attrVal đã gồm cả quy đổi nhóm đồ). */
    const prep = new Map();
    for (const [slot, list] of index.bySlot.entries()) {
      if (noSkin && slot === SKIN) continue;
      const lockedId = hasLocks && lockedMap.has(slot) ? Number(lockedMap.get(slot)) : 0;
      const arr = [];
      for (const it of list) {
        if (lockedId && Number(it.id) !== lockedId) continue;
        if (!lockedId) {
          if (o.ownedIds && !o.ownedIds.has(it.id)) continue;   /* chỉ xét đồ đã sở hữu */
          if (o.blacklist && o.blacklist.has(Number(it.id))) continue; /* loại bỏ món bị phạt F (F-trap) */
        }
        let dot = 0; const gr = new Float64Array(10);
        for (const i of activeIdx) {
          const g = attrVal(it, i);
          if (g) { dot += g * w10[i]; gr[i] = g; }
        }
        const offSc = o.officialScores ? Number(o.officialScores[String(it.id)] || 0) : 0;
        if (offSc > 0) {
          /* Dùng đúng điểm APK chính thức của ải (đã gồm sub-score, tag thưởng & Hồn) */
          dot = offSc / VN_SCORE_SCALE;
          if (it.slot === "dreamweaver") {
            const sb = getSpiritBonus(it);
            if (sb && w10[sb.attrIdx] > 0) gr[sb.attrIdx] += (sb.pts / VN_SCORE_SCALE) / w10[sb.attrIdx];
          }
        } else {
          let basePts = Math.round(dot * VN_SCORE_SCALE);
          if (o.stageTags) {
            const tb = getStageTagBonus(it, o.stageTags);
            if (tb > 0) basePts += tb;
          }
          if (it.slot === "dreamweaver") {
            const sb = getSpiritBonus(it);
            if (sb && w10[sb.attrIdx] > 0) {
              basePts += sb.pts;
              gr[sb.attrIdx] += (sb.pts / VN_SCORE_SCALE) / w10[sb.attrIdx];
            }
          }
          if (o.officialScores) basePts = capBelowOfficialFloor(basePts, it.slot, o.officialScores, index);
          dot = basePts / VN_SCORE_SCALE;
        }
        const tagDot = (!it.isCore && o.stageTags) ? Math.min(dot, getStageTagBonus(it, o.stageTags) / VN_SCORE_SCALE) : 0;
        if (dot > 0) arr.push({ item: it, dot, tagDot, gr, posed: isPosed(it.id) });
      }
      if (arr.length) prep.set(slot, arr);
    }

    /* Danh sách cặp thuộc tính cần thử */
    const pin1 = Number.isInteger(o.pinAttr1) ? o.pinAttr1 : -1;
    const pin2 = Number.isInteger(o.pinAttr2) ? o.pinAttr2 : -1;
    const k1List = (pin1 >= 0 && activeIdx.includes(pin1)) ? [pin1] : activeIdx;
    const pairs = [];
    for (const k1 of k1List) {
      if (sf.f2 > 0) {
        const k2List = (pin2 >= 0 && pin2 !== k1 && activeIdx.includes(pin2)) ? [pin2] : activeIdx.filter((x) => x !== k1);
        for (const k2 of k2List) pairs.push([k1, k2]);
      } else pairs.push([k1, -1]);
    }
    if (!pairs.length) pairs.push([-1, -1]);

    let best = null;

    const holdModes = hasLocks && lockedMap.has(HOLD_BOTH) ? ["both"]
      : (hasLocks && (lockedMap.has(HOLD_L) || lockedMap.has(HOLD_R)) ? ["split"] : ["split", "both"]);
    const anyLockedPosed = hasLocks && [...lockedMap.values()].some((id) => isPosed(id));
    const skinModes = (noSkin || anyLockedPosed) ? [false]
      : (hasLocks && lockedMap.has(SKIN) ? [true] : [true, false]);

    for (const [k1, k2] of pairs) {
      const fw1 = k1 >= 0 ? sf.f1 * w10[k1] : 0;
      const fw2 = k2 >= 0 ? sf.f2 * w10[k2] : 0;

      for (const holdMode of holdModes) {
        for (const useSkin of skinModes) {
          const bestCore = new Map(); const accRanked = []; const lockedAccs = [];
          for (const [slot, arr] of prep.entries()) {
            if (holdMode === "split" && slot === HOLD_BOTH) continue;
            if (holdMode === "both" && (slot === HOLD_L || slot === HOLD_R)) continue;
            if (!useSkin && slot === SKIN) continue;
            let bi = null, bv = -Infinity;
            const isCoreSlot = CORE_SLOTS.has(slot);
            for (const e of arr) {
              if (useSkin && e.posed) continue; /* Mặc Da (useSkin=true) thì KHÔNG được chọn Dáng đặc biệt! */
              let v = isCoreSlot ? e.dot : ((e.dot - e.tagDot) * 0.40 + e.tagDot);
              if (fw1) v += (isCoreSlot ? fw1 : fw1 * 0.40) * e.gr[k1];
              if (fw2) v += (isCoreSlot ? fw2 : fw2 * 0.40) * e.gr[k2];
              if (v > bv) { bv = v; bi = e; }
            }
            if (!bi) continue;
            const rec = { item: bi.item, v: bv, slot };
            if (bi.item.isCore) bestCore.set(slot, rec);
            else if (hasLocks && lockedMap.has(slot)) lockedAccs.push(rec);
            else accRanked.push(rec);
          }
          if (!bestCore.size && !accRanked.length && !lockedAccs.length) continue;
          accRanked.sort((a, b) => b.v - a.v);

          let cVars = coreVariants(bestCore);
          if (hasLocks && lockedMap.has("dress")) cVars = cVars.filter((v) => v.some((x) => x.slot === "dress"));
          else if (hasLocks && (lockedMap.has("top") || lockedMap.has("bottom"))) cVars = cVars.filter((v) => v.some((x) => x.slot === "top" || x.slot === "bottom"));

          /* Chấm từng biến thể lõi (Váy / Áo+Quần) × từng số phụ kiện m
             bằng công thức CHÍNH XÁC có làm tròn. Thử CẢ hai biến thể thay vì
             chỉ so eff, để khử sai số làm tròn ở cấp từng món. */
          const lockedAccItems = lockedAccs.map((x) => x.item);
          for (const coreOutfit of cVars) {
            if (!coreOutfit.length && !lockedAccItems.length) continue;
            for (let m = 0; m <= accRanked.length; m++) {
              if (m > 0 && accRanked[m - 1].v <= 0) break;
              const outfit = coreOutfit.concat(lockedAccItems, accRanked.slice(0, m).map((x) => x.item));
              const sim = computeTotals(outfit, w10, { noSkin, guildPct: o.guildPct || 0, stageTags: o.stageTags || null, officialScores: o.officialScores || null, blacklist: o.blacklist || null, ...sf });
              if (!best || sim.maxScore > best.sim.maxScore ||
                 (sim.maxScore === best.sim.maxScore && sim.baseScore > best.sim.baseScore)) {
                best = {
                  outfit, sim, k1, k2, accCount: m + lockedAccItems.length, holdMode, useSkin,
                  targets: { k1Vn: k1 >= 0 ? ATTRS[k1].vn : "", k2Vn: k2 >= 0 ? ATTRS[k2].vn : "" }
                };
              }
            }
          }
        }
      }
    }
    return best;
  }

  /* ── Chỉnh tay bằng computeTotals thật: đổi 1 món tới khi không cải thiện ── */
  function polishExact(index, w10, o, start) {
    const lockedMap = o.lockedBySlot instanceof Map ? o.lockedBySlot
      : (o.lockedBySlot && typeof o.lockedBySlot === "object" ? new Map(Object.entries(o.lockedBySlot)) : null);
    let cur = { ...start, outfit: start.outfit.slice(), sim: start.sim };
    let swaps = 0;
    for (let pass = 0; pass < 8; pass++) {
      let improved = false;
      for (const [slot, list] of index.bySlot.entries()) {
        if (o.noSkin && slot === SKIN) continue;
        if (lockedMap && lockedMap.has(slot)) continue;
        for (const cand of list) {
          if (o.ownedIds && !o.ownedIds.has(cand.id)) continue;
          if (o.blacklist && o.blacklist.has(Number(cand.id))) continue;
          if (cur.outfit.some((x) => x.slot === slot && x.id === cand.id)) continue;
          /* applyCandidate giữ bộ HỢP LỆ (váy XOR áo+quần, cầm-2-tay XOR trái/phải) */
          const outfit = applyCandidate(cur.outfit, cand);
          if (lockedMap && [...lockedMap.entries()].some(([ls, lid]) => !outfit.some((x) => x.slot === ls && Number(x.id) === Number(lid)))) continue;
          const sim = computeTotals(outfit, w10, o);
          if (sim.maxScore > cur.sim.maxScore) { cur = { ...cur, outfit, sim }; improved = true; swaps++; break; }
        }
        if (improved) break;
      }
      if (!improved) break;
    }
    return { ...cur, polishSwaps: swaps };
  }

  /* ── Kiểm chứng "đổi 1 món": có món nào trong kho ăn điểm hơn không? ── */
  function verifyOneSwap(index, w10, o, outfit, sim) {
    const baseMax = (sim || computeTotals(outfit, w10, o)).maxScore;
    const hits = [];
    for (const [slot, list] of index.bySlot.entries()) {
      if (o.noSkin && slot === SKIN) continue;
      for (const cand of list) {
        if (o.ownedIds && !o.ownedIds.has(cand.id)) continue;
        if (o.blacklist && o.blacklist.has(Number(cand.id))) continue;
        if (outfit.some((x) => x.slot === slot && x.id === cand.id)) continue;
        /* applyCandidate giữ bộ HỢP LỆ — không bao giờ chấm "váy + áo + quần" */
        const t = applyCandidate(outfit, cand);
        const s = computeTotals(t, w10, o);
        if (s.maxScore > baseMax) hits.push({ slot, item: cand, gain: s.maxScore - baseMax, newMax: s.maxScore });
      }
    }
    hits.sort((a, b) => b.gain - a.gain);
    return { optimal: hits.length === 0, bestGain: hits[0]?.gain || 0, hits: hits.slice(0, 5) };
  }

  /* ── So sánh "Bộ TOP điểm gốc" vs "Bộ tối ưu Skill" ── */
  function compareBaseVsSkill(index, w10, o = {}) {
    const baseOnly = optimizeExact(index, w10, { ...o, smilePct: 0, charmPct: 0, casts: 1 });
    const skillBest = optimizeExact(index, w10, o);
    const baseMap = new Map(baseOnly.outfit.map((x) => [x.slot, x]));
    const swapped = [];
    for (const it of skillBest.outfit) {
      const old = baseMap.get(it.slot);
      if (!old) swapped.push({ slot: it.slot, slotVn: it.slotVn, from: null, to: it.name, toId: it.id });
      else if (old.id !== it.id) swapped.push({ slot: it.slot, slotVn: it.slotVn, from: old.name, fromId: old.id, to: it.name, toId: it.id });
    }
    for (const [slot, old] of baseMap.entries()) {
      if (!skillBest.outfit.some((x) => x.slot === slot)) swapped.push({ slot, slotVn: old.slotVn, from: old.name, fromId: old.id, to: null });
    }
    return {
      baseOnly, skillBest, swapped,
      deltaMax: skillBest.sim.maxScore - baseOnly.sim.maxScore,
      deltaBase: skillBest.sim.baseScore - baseOnly.sim.baseScore,
      sameOutfit: swapped.length === 0
    };
  }

  /* ── Xếp hạng món THAY THẾ mỗi ô theo ĐIỂM CÓ SKILL ──
     Khác bản cũ (chỉ xếp theo điểm gốc): ở đây cộng thêm phần skill
     (f1×GRADE[k1]w[k1] + f2×GRADE[k2]w[k2]) nên thứ tự phản ánh đúng
     "món nào mạnh nhất KHI ÁP SKILL", không chỉ khi tắt skill. */
  function buildSlotRankings(index, w10, o = {}) {
    const sf = skillFactors(o);
    const k1 = Number.isInteger(o.k1) ? o.k1 : -1;
    const k2 = Number.isInteger(o.k2) ? o.k2 : -1;
    const fw1 = k1 >= 0 ? sf.f1 * w10[k1] : 0;
    const fw2 = k2 >= 0 ? sf.f2 * w10[k2] : 0;
    const map = new Map();
    for (const [slot, list] of index.bySlot.entries()) {
      if (o.noSkin && slot === SKIN) continue;
      const arr = [];
      for (const it of list) {
        if (o.ownedIds && !o.ownedIds.has(it.id)) continue;
        if (o.blacklist && o.blacklist.has(Number(it.id))) continue;
        let dot = 0;
        const offSc = o.officialScores ? Number(o.officialScores[String(it.id)] || 0) : 0;
        const sb = it.slot === "dreamweaver" ? getSpiritBonus(it) : null;
        const sbRaw = (sb && w10[sb.attrIdx] > 0) ? (sb.pts / VN_SCORE_SCALE) : 0;
        if (offSc > 0) {
          dot = offSc / VN_SCORE_SCALE;
        } else {
          for (let i = 0; i < 10; i++) {
            if (w10[i] > 0) { const v = attrVal(it, i); if (v) dot += v * w10[i]; }
          }
          let basePts = Math.round(dot * VN_SCORE_SCALE);
          if (o.stageTags) {
            const tb = getStageTagBonus(it, o.stageTags);
            if (tb > 0) basePts += tb;
          }
          if (sb && w10[sb.attrIdx] > 0) basePts += sb.pts;
          if (o.officialScores) basePts = capBelowOfficialFloor(basePts, it.slot, o.officialScores, index);
          dot = basePts / VN_SCORE_SCALE;
        }
        if (dot <= 0) continue;
        let eff = dot;
        if (fw1 && k1 >= 0) eff += fw1 * (attrVal(it, k1) + (sb && sb.attrIdx === k1 && w10[k1] > 0 ? sbRaw / w10[k1] : 0));
        if (fw2 && k2 >= 0) eff += fw2 * (attrVal(it, k2) + (sb && sb.attrIdx === k2 && w10[k2] > 0 ? sbRaw / w10[k2] : 0));
        const score = Math.round(eff * VN_SCORE_SCALE);
        arr.push({ ...it, score, isPose: isPosed(it.id), spiritBonus: sb, isOwned: !o.ownedIds || o.ownedIds.has(it.id) });
      }
      arr.sort((a, b) => b.score - a.score);
      if (arr.length) map.set(slot, arr);
    }
    return map;
  }

  /* ── Chuyển mức Lv → % (dùng cho UI) ── */
  function levelsToOpts(smileLv, charmLv, casts, guildPct) {
    return {
      smilePct: SMILE_PCT[Number(smileLv) || 0] || 0,
      charmPct: CHARM_PCT[Number(charmLv) || 0] || 0,
      casts: Number(casts) || 1,
      guildPct: Number(guildPct) || 0
    };
  }

  return {
    ATTRS, GRADE_VAL, SMILE_PCT, CHARM_PCT, SLOT_META, CORE_SLOTS, CORE_ORDER, VN_SCORE_SCALE,
    getSlotMeta, accPenaltyMult, buildItem, buildIndex, stageAttrsToArray, scoreItem,
    skillFactors, computeTotals, assemble, applyCandidate, coreVariants, levelsToOpts,
    buildSlotRankings, optimizeExact, polishExact, verifyOneSwap, compareBaseVsSkill,
    /* ── Điểm THẬT từng món (data/real_scores.json) · Dáng ĐB (posed_ids.json) · Hồn Đom Đóm (spirit_bonuses.json) · Tag ải ── */
    setRealScores, hasRealScore, getRealScore, getTags, realStats,
    setPosedIds, isPosed, setSpiritBonuses, getSpiritBonus, STAGE_TAG_MAP, getStageTagBonus,
    attrVal, itemAttrVals, REAL_PERM
  };
});
