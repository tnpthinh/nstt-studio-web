/* ==========================================================================
   NGÔI SAO THỜI TRANG STUDIO — Client-Side NikkiCalc × Annie Pro Engine
   100% Static / GitHub Pages Ready · Zero CORS · <5ms Instant Calculation
   ========================================================================== */

const ATTRS = [
  { key: "gorgeous", vn: "Hoa Lệ",       color: "#d97706", bg: "rgba(217,119,6,0.14)" },
  { key: "simple",   vn: "Đơn Giản",     color: "#0284c7", bg: "rgba(2,132,199,0.14)" },
  { key: "elegant",  vn: "Thanh Lịch",   color: "#7c3aed", bg: "rgba(124,58,237,0.14)" },
  { key: "lively",   vn: "Năng Động",    color: "#ea580c", bg: "rgba(234,88,12,0.14)" },
  { key: "mature",   vn: "Trưởng Thành", color: "#4f46e5", bg: "rgba(79,70,229,0.14)" },
  { key: "cute",     vn: "Dễ Thương",    color: "#db2777", bg: "rgba(219,39,119,0.14)" },
  { key: "sexy",     vn: "Gợi Cảm",      color: "#e11d48", bg: "rgba(225,29,72,0.14)" },
  { key: "pure",     vn: "Trong Sáng",   color: "#059669", bg: "rgba(5,150,105,0.14)" },
  { key: "warm",     vn: "Giữ Ấm",       color: "#b45309", bg: "rgba(180,83,9,0.14)" },
  { key: "cool",     vn: "Mát Mẻ",       color: "#0891b2", bg: "rgba(8,145,178,0.14)" }
];

const GRADE_VAL = { SSS: 3200, SS: 2612, S: 2089, A: 1690, B: 1309, C: 817 };
const SMILE_PCT = [0, 0.15, 0.17, 0.19, 0.20, 0.22, 0.24, 0.25, 0.26, 0.27];
const CHARM_PCT = [0, 0.24, 0.26, 0.28, 0.30, 0.32, 0.34, 0.36, 0.38, 0.40];

const CORE_SLOTS = new Set(["hair", "dress", "coat", "top", "bottom", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"]);

const SLOT_META = {
  hair_hair:                     { slot: "hair",               cat: "hair",      vn: "Tóc",           w: 0.50 },
  dress_dress:                   { slot: "dress",              cat: "dress",     vn: "Đầm",           w: 2.00 },
  coat_coat:                     { slot: "coat",               cat: "coat",      vn: "Khoác",         w: 0.30 },
  top_top:                       { slot: "top",                cat: "top",       vn: "Áo",            w: 1.00 },
  bottom_bottom:                 { slot: "bottom",             cat: "bottom",    vn: "Quần",          w: 1.00 },
  hosiery_hosiery:               { slot: "hosiery",            cat: "hosiery",   vn: "Vớ",            w: 0.30 },
  hosiery_leglet:                { slot: "leglet",             cat: "hosiery",   vn: "PK Chân",       w: 0.30 },
  shoes_shoes:                   { slot: "shoes",              cat: "shoes",     vn: "Giày",          w: 0.40 },
  makeup_makeup:                 { slot: "makeup",             cat: "makeup",    vn: "Mặt",           w: 0.20 },
  accessory_hair_ornament:       { slot: "hair_ornament",      cat: "accessory", vn: "PK Tóc",        w: 0.20 },
  accessory_veil:                { slot: "veil",               cat: "accessory", vn: "Khăn Trùm",     w: 0.20 },
  accessory_hairpin:             { slot: "hairpin",            cat: "accessory", vn: "Kẹp Tóc",       w: 0.20 },
  accessory_ear:                 { slot: "ear",                cat: "accessory", vn: "Tai",           w: 0.20 },
  accessory_earring:             { slot: "earring",            cat: "accessory", vn: "Hoa Tai",       w: 0.20 },
  accessory_earrings:            { slot: "earring",            cat: "accessory", vn: "Hoa Tai",       w: 0.20 },
  accessory_scarf:               { slot: "scarf",              cat: "accessory", vn: "Khăn Choàng",   w: 0.20 },
  accessory_necklace:            { slot: "necklace",           cat: "accessory", vn: "Dây Chuyền",    w: 0.20 },
  accessory_right_hand_ornament: { slot: "right_hand",         cat: "accessory", vn: "Vòng Phải",     w: 0.20 },
  accessory_left_hand_ornament:  { slot: "left_hand",          cat: "accessory", vn: "Vòng Trái",     w: 0.20 },
  accessory_gloves:              { slot: "gloves",             cat: "accessory", vn: "Găng Tay",      w: 0.20 },
  accessory_right_handheld:      { slot: "right_holding",      cat: "accessory", vn: "Cầm Phải",      w: 0.20 },
  accessory_left_handheld:       { slot: "left_holding",       cat: "accessory", vn: "Cầm Trái",      w: 0.20 },
  accessory_both_handheld:       { slot: "both_hand",          cat: "accessory", vn: "Cầm 2 Tay",     w: 0.20 },
  accessory_waist_decoration:    { slot: "waist",              cat: "accessory", vn: "Dây Lưng",      w: 0.20 },
  accessory_face:                { slot: "face",               cat: "accessory", vn: "Mặt Nạ",        w: 0.20 },
  accessory_brooch:              { slot: "brooch",             cat: "accessory", vn: "Cài Áo",        w: 0.20 },
  accessory_tattoo:              { slot: "tattoo",             cat: "accessory", vn: "Hình Xăm",      w: 0.20 },
  accessory_wing:                { slot: "wing",               cat: "accessory", vn: "Cánh",          w: 0.20 },
  accessory_wings:               { slot: "wing",               cat: "accessory", vn: "Cánh",          w: 0.20 },
  accessory_tail:                { slot: "tail",               cat: "accessory", vn: "Đuôi",          w: 0.20 },
  accessory_foreground:          { slot: "foreground",         cat: "accessory", vn: "Tiền Cảnh",     w: 0.20 },
  accessory_background:          { slot: "background",         cat: "accessory", vn: "Hậu Cảnh",      w: 0.20 },
  accessory_head_ornament:       { slot: "head_ornament",      cat: "accessory", vn: "Đỉnh Đầu",      w: 0.20 },
  accessory_ground:              { slot: "ground",             cat: "accessory", vn: "Mặt Đất",       w: 0.20 },
  accessory_skin:                { slot: "skin",               cat: "accessory", vn: "Da",            w: 0.20 }
};

const state = {
  stages: [],
  items: [],
  itemsBySlot: new Map(),
  ownedIds: null, // Set<number> or null (Top 1 Server)
  wardrobeName: "",
  activeCategory: "⚔️ Đấu Hội",
  isCustomMode: false,
  currentStage: null,
  currentWeights: [0, 30, 35, 0, 0, 10, 0, 25, 10, 0],
  outfit: [],          // current equipped slots
  rankingsBySlot: new Map(),
  selectedItem: null,
  activeWTab: "outfit",
  activeCatRibbon: "all",
  lastSim: null
};

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n || 0).toLocaleString("vi-VN");
const iconUrl = (id) => `https://hoaithaoo.github.io/annie-nikki.homes-items/items-icon/${id}.png`;
const fullUrl = (id) => `https://hoaithaoo.github.io/annie-nikki.homes-items/items/${id}_full.png`;

function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(showToast._tm);
  showToast._tm = setTimeout(() => t.classList.add("hidden"), 2600);
}

function getSlotMeta(subtypeId, typeId) {
  const s = (subtypeId || "").toLowerCase();
  if (SLOT_META[s]) return SLOT_META[s];
  if ((typeId || "").toLowerCase().includes("spirit")) {
    return { slot: "dreamweaver", cat: "spirit", vn: "Hồn Đom Đóm", w: 0.20 };
  }
  return { slot: s.replace(/^accessory_/, "") || "hair_ornament", cat: "accessory", vn: "Trang Sức", w: 0.20 };
}

function accPenaltyMult(n) {
  if (n <= 3) return 1.0;
  if (n >= 16) return 0.4;
  return Math.max(0.4, 1.0 - (n - 3) * (0.6 / 13.0));
}

function mapCategoryName(vName) {
  const v = (vName || "").trim();
  if (v.startsWith("Đấu Hội")) return "⚔️ Đấu Hội";
  if (v.startsWith("Khu Thi Đấu")) return "🏆 Khu Thi Đấu";
  if (v.startsWith("Hội Stylist")) return "🤝 Hội Stylist (Ủy Thác)";
  if (v.startsWith("Quyển 1")) return "📖 Quyển 1";
  if (v.startsWith("Quyển 2")) return "📖 Quyển 2";
  if (v.startsWith("Quyển 3")) return "📖 Quyển 3";
  if (v.startsWith("Hội Dệt Giấc Mơ")) return "✨ Hội Dệt Giấc Mơ";
  return "🎪 Sự kiện & Khác";
}

function stageAttrsToArray(attrObj) {
  const w = new Array(10).fill(0);
  if (!attrObj) return w;
  ATTRS.forEach((a, idx) => {
    const val = Number(attrObj[a.key] || 0);
    if (val > 0) w[idx] = val;
  });
  return w;
}

function scoreItem(item, weights10) {
  let raw = 0;
  for (let i = 0; i < 10; i++) {
    const w = weights10[i];
    if (w <= 0) continue;
    const g = item.grades[i];
    if (g) raw += (GRADE_VAL[g] || 0) * w;
  }
  return Math.round(raw * item.slotW * 0.105);
}

function optimizeForWeights(weights10, ownedSet = state.ownedIds) {
  const rankings = new Map();
  for (const [slot, list] of state.itemsBySlot.entries()) {
    const scored = [];
    for (const it of list) {
      const sc = scoreItem(it, weights10);
      if (sc > 0) scored.push({ ...it, score: sc, isOwned: !ownedSet || ownedSet.has(it.id) });
    }
    scored.sort((a, b) => b.score - a.score);
    rankings.set(slot, scored.slice(0, 25));
  }

  const pickBest = (slot) => {
    const arr = rankings.get(slot) || [];
    if (!ownedSet) return arr[0] || null;
    return arr.find((x) => x.isOwned) || null;
  };

  // Compare Dress vs (Top + Bottom)
  const dress = pickBest("dress");
  const top = pickBest("top");
  const bottom = pickBest("bottom");
  const dressScore = dress ? dress.score : 0;
  const tbScore = (top ? top.score : 0) + (bottom ? bottom.score : 0);

  const chosen = [];
  const coreOrder = ["hair", "coat", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"];
  if (dressScore >= tbScore && dress) {
    chosen.push(dress);
  } else {
    if (top) chosen.push(top);
    if (bottom) chosen.push(bottom);
  }
  for (const s of coreOrder) {
    const best = pickBest(s);
    if (best) chosen.push(best);
  }

  // Accessories
  for (const slot of rankings.keys()) {
    if (CORE_SLOTS.has(slot)) continue;
    const best = pickBest(slot);
    if (best) chosen.push(best);
  }

  return { slots: chosen, rankings };
}

function computeOutfitTotals(slots, weights10, noSkin = false) {
  const active = noSkin ? slots.filter((s) => s.slot !== "skin") : slots;
  let sumMain = 0;
  let sumAccRaw = 0;
  let accCount = 0;
  for (const s of active) {
    if (CORE_SLOTS.has(s.slot)) sumMain += s.score;
    else { sumAccRaw += s.score; accCount++; }
  }
  const mult = accPenaltyMult(accCount);
  const baseScore = Math.round(sumMain + sumAccRaw * mult);

  // Per-attribute share
  const breakdown = [];
  let rawSum = 0;
  for (let i = 0; i < 10; i++) {
    const w = weights10[i];
    if (w <= 0) continue;
    let r = 0;
    for (const s of active) {
      const g = s.grades[i];
      if (!g) continue;
      const effW = CORE_SLOTS.has(s.slot) ? s.slotW : s.slotW * mult;
      r += (GRADE_VAL[g] || 0) * effW * w;
    }
    if (r <= 0) r = w * 1000;
    rawSum += r;
    breakdown.push({ idx: i, ...ATTRS[i], weight: w, raw: r, est: 0 });
  }
  const guildPct = Number($("selGuildBonus").value || 0);
  const effBase = Math.round(baseScore * (1 + guildPct / 100));
  for (const b of breakdown) b.est = rawSum > 0 ? effBase * (b.raw / rawSum) : effBase / Math.max(1, breakdown.length);
  breakdown.sort((a, b) => b.est - a.est);

  const sLv = Number($("selSmileLv").value || 9);
  const cLv = Number($("selCharmLv").value || 9);
  const sCasts = Number($("selSmileCasts").value || 2);
  const sPct = SMILE_PCT[sLv] || 0;
  const cPct = CHARM_PCT[cLv] || 0;
  const comboMult = (1 + cPct) * (1 + (sCasts >= 1 ? sPct : 0));

  const top1 = breakdown[0] ? breakdown[0].est : 0;
  const top2 = breakdown[1] ? breakdown[1].est : 0;
  const bot1 = breakdown.length ? breakdown[breakdown.length - 1].est : 0;
  const bot2 = breakdown.length >= 2 ? breakdown[breakdown.length - 2].est : 0;
  const avg1 = breakdown.length ? effBase / breakdown.length : 0;

  const b1 = top1 * (comboMult - 1);
  const b2 = sCasts >= 2 ? top2 * sPct : 0;
  const maxScore = Math.round(effBase + b1 + b2);
  const minScore = Math.round(effBase + bot1 * (comboMult - 1) + (sCasts >= 2 ? bot2 * sPct : 0));
  const avgScore = Math.round(effBase + avg1 * (comboMult - 1) + (sCasts >= 2 ? avg1 * sPct : 0));

  const parts = [];
  if (breakdown[0] && (cPct > 0 || sPct > 0)) {
    const lbl = cPct > 0 && sPct > 0 ? "💋 Mi Gió + 😊 Mỉm Cười #1" : cPct > 0 ? "💋 Mi Gió" : "😊 Mỉm Cười #1";
    parts.push(`${lbl} → [${breakdown[0].vn}] (+${fmt(b1)}đ)`);
  }
  if (breakdown[1] && b2 > 0) parts.push(`😊 Mỉm Cười #2 → [${breakdown[1].vn}] (+${fmt(b2)}đ)`);

  // Pose vs Skin (Da) break-even advice
  const skinItem = slots.find((s) => s.slot === "skin");
  const skinLoss = skinItem ? Math.round(skinItem.score * accPenaltyMult(slots.filter((x) => !CORE_SLOTS.has(x.slot)).length)) : 0;
  let poseAdvice = "🧬 Bộ này chưa đeo ô Da — mặc Dáng đặc biệt thoải mái không mất điểm!";
  if (skinItem) {
    poseAdvice = noSkin
      ? `🧬 Đang bật Bỏ Da (đã trừ -${fmt(skinLoss)}đ của [${skinItem.name}], giữ nguyên mọi phụ kiện khác)`
      : `🧬 Bỏ Da [${skinItem.name}] mất ~${fmt(skinLoss)}đ (Gốc ${fmt(skinItem.score)} × ${mult.toFixed(2)}) → Dáng ĐB hơn đồ thường > ${fmt(skinLoss)}đ thì LỜI!`;
  }

  return {
    baseScore: effBase, maxScore, minScore, avgScore,
    skillGain: maxScore - effBase,
    accCount, accMult: mult,
    breakdown, poseAdvice,
    timingGuide: parts.length ? parts.join("  |  ") : "Chưa bật kỹ năng Mi Gió / Mỉm Cười"
  };
}

/* ═══ RENDER FUNCTIONS ═══ */
function renderAttributeGems(weights10) {
  const wrap = $("attrGemsWrap");
  wrap.innerHTML = "";
  const active = [];
  weights10.forEach((w, i) => { if (w > 0) active.push({ ...ATTRS[i], w }); });
  active.sort((a, b) => b.w - a.w);
  for (const a of active) {
    const el = document.createElement("span");
    el.className = "attr-gem";
    el.style.color = a.color;
    el.style.background = a.bg;
    el.textContent = `${a.vn} ×${a.w}`;
    wrap.appendChild(el);
  }
}

function renderScoreAndBars() {
  const noSkin = $("chkNoSkin").checked;
  const sim = computeOutfitTotals(state.outfit, state.currentWeights, noSkin);
  state.lastSim = sim;

  $("valBaseScore").textContent = fmt(sim.baseScore);
  $("valAccMeta").textContent = `${state.outfit.length} món · ${sim.accCount} PK (${sim.accMult.toFixed(2)}×)`;
  $("valMaxScore").textContent = `${fmt(sim.maxScore)} đ`;
  $("valSkillSub").textContent = `Sàn: ${fmt(sim.minScore)} · TB: ${fmt(sim.avgScore)}`;
  $("lblPoseAdvice").textContent = sim.poseAdvice;
  $("lblTimingGuide").textContent = `🎯 ${sim.timingGuide}`;
  $("cntOutfit").textContent = state.outfit.length;

  // 5-Attribute Visual Bars
  const bars = $("attrScoreBars");
  bars.innerHTML = "";
  const maxEst = sim.breakdown[0] ? sim.breakdown[0].est : 1;
  sim.breakdown.forEach((b, idx) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const icon = idx === 0 ? "🔥 " : idx === 1 ? "😊 " : "• ";
    const pct = Math.min(100, (b.est / maxEst) * 100);
    row.innerHTML = `
      <span style="color:${b.color}">${icon}${b.vn}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${b.color}"></div></div>
      <span style="text-align:right;color:${b.color}">${fmt(b.est)}</span>
    `;
    bars.appendChild(row);
  });

  updateEnemyVerdict();
}

function updateEnemyVerdict() {
  const v = Number($("txtEnemyScore").value || 0);
  const el = $("lblWinVerdict");
  if (!v || !state.lastSim) { el.textContent = ""; return; }
  if (state.lastSim.baseScore >= v) {
    el.textContent = `✅ CHẮC THẮNG (+${fmt(state.lastSim.baseScore - v)})`;
    el.style.color = "var(--emerald)";
  } else if (state.lastSim.maxScore >= v) {
    el.textContent = `🔥 THẮNG SKILL (Cần +${fmt(v - state.lastSim.baseScore)})`;
    el.style.color = "var(--gold)";
  } else {
    el.textContent = `⚠️ THIẾU ${fmt(v - state.lastSim.maxScore)} (Đổi địch!)`;
    el.style.color = "#ef4444";
  }
}

function showItemPreview(item) {
  if (!item) return;
  state.selectedItem = item;
  const img = $("imgHeroArtwork");
  img.src = fullUrl(item.id);
  img.onerror = () => { img.onerror = null; img.src = iconUrl(item.id); };

  $("lblPreviewSlot").textContent = item.slotVn;
  $("lblPreviewName").textContent = item.name;
  const stars = "★".repeat(Math.min(6, item.rarity || 0));
  $("lblPreviewMeta").textContent = `${stars} · Mã #${item.id} · +${fmt(item.score || 0)} điểm`;

  const aw = $("wrapPreviewAttrs");
  aw.innerHTML = "";
  ATTRS.forEach((a, i) => {
    const g = item.grades[i];
    if (!g) return;
    const chip = document.createElement("span");
    chip.className = "cap-attr-chip";
    chip.style.color = a.color;
    chip.textContent = `${a.vn} ${g}`;
    aw.appendChild(chip);
  });
}

function renderWardrobeList() {
  const container = $("wardrobeList");
  container.innerHTML = "";
  const q = $("txtItemSearch").value.trim().toLowerCase();
  const onlyOwned = $("chkOnlyOwned").checked && state.ownedIds;
  const cat = state.activeCatRibbon;
  const noSkin = $("chkNoSkin").checked;

  let list = [];
  if (state.activeWTab === "outfit") {
    list = state.outfit.filter((it) => !(noSkin && it.slot === "skin"));
  } else if (state.activeWTab === "alts") {
    const targetSlot = state.selectedItem ? state.selectedItem.slot : (state.outfit[0]?.slot || "hair");
    $("tabBtnAlts").textContent = `🏆 Top 20 [${state.selectedItem ? state.selectedItem.slotVn : "Tóc"}]`;
    list = (state.rankingsBySlot.get(targetSlot) || []).slice(0, 20);
  } else {
    list = state.items.map((it) => ({ ...it, score: scoreItem(it, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(it.id) }));
    list.sort((a, b) => b.score - a.score);
  }

  const equippedIds = new Set(state.outfit.map((x) => x.id));
  const filtered = [];
  for (const it of list) {
    if (cat !== "all" && it.cat !== cat && state.activeWTab !== "alts") continue;
    if (onlyOwned && !it.isOwned) continue;
    if (q && !it.name.toLowerCase().includes(q) && !String(it.id).includes(q) && !it.slotVn.toLowerCase().includes(q)) continue;
    filtered.push(it);
    if (filtered.length >= 120) break;
  }

  if (!filtered.length) {
    container.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-sub);font-size:12px">Không tìm thấy món đồ nào khớp bộ lọc.</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  filtered.forEach((it, idx) => {
    const isEq = equippedIds.has(it.id);
    const card = document.createElement("div");
    card.className = "nstt-item-card" + (state.selectedItem && state.selectedItem.id === it.id ? " selected" : "");
    const hearts = "♥".repeat(Math.min(6, it.rarity || 0));
    const rankPrefix = state.activeWTab === "alts" ? `#${idx + 1} ` : "";
    const ownBadge = state.ownedIds ? (it.isOwned ? "✅ " : "❌ ") : "";

    card.innerHTML = `
      <div class="item-thumb-wrap">
        <img src="${iconUrl(it.id)}" loading="lazy" alt="" />
        ${isEq ? '<span class="check-badge">✔</span>' : ''}
      </div>
      <div class="item-info">
        <div class="item-slot-row">
          <span class="slot-pill">${rankPrefix}${it.slotVn}</span>
          <span class="hearts">${hearts}</span>
        </div>
        <div class="item-name">${ownBadge}${it.name}</div>
      </div>
      <div class="item-right">
        <span class="score-pill">+${fmt(it.score)}</span>
        ${state.activeWTab !== "outfit" && !isEq ? '<button class="swap-btn">🔄 Mặc</button>' : ''}
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("swap-btn")) {
        e.stopPropagation();
        swapItemIntoOutfit(it);
        return;
      }
      showItemPreview(it);
      container.querySelectorAll(".nstt-item-card.selected").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      if (state.activeWTab === "outfit") {
        $("tabBtnAlts").textContent = `🏆 Top 20 [${it.slotVn}]`;
      }
    });

    frag.appendChild(card);
  });
  container.appendChild(frag);
}

function swapItemIntoOutfit(newItem) {
  const idx = state.outfit.findIndex((x) => x.slot === newItem.slot);
  if (idx >= 0) state.outfit[idx] = newItem;
  else state.outfit.push(newItem);
  showItemPreview(newItem);
  renderScoreAndBars();
  renderWardrobeList();
  showToast(`🔄 Đã đổi [${newItem.slotVn}] → ${newItem.name} (+${fmt(newItem.score)}đ)`);
}

function runCurrentStageOptimization() {
  const res = optimizeForWeights(state.currentWeights, state.ownedIds);
  state.outfit = res.slots;
  state.rankingsBySlot = res.rankings;
  renderAttributeGems(state.currentWeights);
  renderScoreAndBars();
  if (state.outfit.length) showItemPreview(state.outfit[0]);
  renderWardrobeList();
}

/* ═══ STAGE DROPDOWNS & SEARCH ═══ */
function populateChaptersAndStages() {
  const q = $("txtStageSearch").value.trim().toLowerCase();
  const isGlobal = q.length > 0;
  const selCh = $("selChapter");
  const selSt = $("selStage");

  if (!isGlobal) {
    const inCat = state.stages.filter((s) => s.category === state.activeCategory);
    const chapters = [...new Set(inCat.map((s) => s.chapter))];
    const prevCh = selCh.value;
    selCh.innerHTML = `<option value="__ALL__">📂 Tất cả chặng (${inCat.length} ải)</option>` +
      chapters.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (chapters.includes(prevCh)) selCh.value = prevCh;
  }

  const chVal = selCh.value || "__ALL__";
  const matched = state.stages.filter((s) => {
    if (isGlobal) return s.searchKey.includes(q);
    if (s.category !== state.activeCategory) return false;
    if (chVal !== "__ALL__" && s.chapter !== chVal) return false;
    return true;
  });

  $("lblMatchCount").textContent = isGlobal ? `Tìm thấy ${matched.length} ải` : `${matched.length} ải`;
  const sliced = matched.slice(0, 450);
  selSt.innerHTML = sliced.map((s) => `<option value="${s.id}">${isGlobal ? s.category + " · " : ""}${s.display}</option>`).join("");

  if (sliced.length) {
    selectStageById(sliced[0].id);
  }
}

function selectStageById(id) {
  const st = state.stages.find((s) => s.id === id);
  if (!st) return;
  state.currentStage = st;
  state.currentWeights = st.weights;
  $("lblStageNameHero").textContent = `${st.stageNum ? st.stageNum + " · " : ""}${st.name}`;
  runCurrentStageOptimization();
}

/* ═══ CLOTHES_DATE CLIENT-SIDE DECODER ═══ */
function parseClothesDateBuffer(buf) {
  const bytes = new Uint8Array(buf);
  const text = new TextDecoder("latin1").decode(bytes);
  const ids = new Set();
  // Support standard NSTT clothes_date (comma/colon/whitespace separated numeric IDs >= 10000)
  const matches = text.match(/\b\d{4,6}\b/g);
  if (matches) {
    for (const m of matches) {
      const n = Number(m);
      if (n >= 1000 && n <= 999999) ids.add(n);
    }
  }
  return ids;
}

/* ═══ 17-THEME KHU THI ĐẤU BATCH MODAL ═══ */
function openArena17Modal() {
  const arenaStages = state.stages.filter((s) => s.category === "🏆 Khu Thi Đấu");
  const tbody = $("arena17Body");
  tbody.innerHTML = "";
  const rows = [];

  arenaStages.forEach((st) => {
    const opt = optimizeForWeights(st.weights, state.ownedIds);
    const sim = computeOutfitTotals(opt.slots, st.weights, $("chkNoSkin").checked);
    rows.push({ name: st.name, base: sim.baseScore, min: sim.minScore, max: sim.maxScore, guide: sim.timingGuide });
  });
  rows.sort((a, b) => b.max - a.max);

  const avgBase = Math.round(rows.reduce((s, r) => s + r.base, 0) / Math.max(1, rows.length));
  const avgMax = Math.round(rows.reduce((s, r) => s + r.max, 0) / Math.max(1, rows.length));
  $("lblArena17Meta").textContent = `Tủ đồ: ${state.wardrobeName || "Top 1 Server"} · TB Gốc: ${fmt(avgBase)}đ · 🔥 TB MAX: ${fmt(avgMax)}đ`;

  rows.forEach((r, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td><strong>${r.name}</strong></td>
      <td class="num">${fmt(r.base)}</td>
      <td>${fmt(r.min)}</td>
      <td class="max-col">${fmt(r.max)}</td>
      <td style="font-size:11px;color:var(--text-sub)">${r.guide}</td>
    `;
    tbody.appendChild(tr);
  });

  window._lastArena17Text = [
    `🏆 BẢNG ĐIỂM 17 CHỦ ĐỀ KHU THI ĐẤU (${state.wardrobeName || "Top 1 Server"})`,
    `TB Gốc: ${fmt(avgBase)}đ | 🔥 TB MAX: ${fmt(avgMax)}đ`,
    "------------------------------------------------------------",
    ...rows.map((r, i) => `${i + 1}. ${r.name} | Gốc: ${fmt(r.base)} | Sàn: ${fmt(r.min)} | MAX: ${fmt(r.max)} | ${r.guide}`)
  ].join("\n");

  $("modalArena17").classList.remove("hidden");
}

/* ═══ INIT & EVENTS ═══ */
function initSkillDropdowns() {
  const sSel = $("selSmileLv");
  const cSel = $("selCharmLv");
  for (let lv = 9; lv >= 0; lv--) {
    const so = document.createElement("option");
    so.value = lv; so.textContent = lv === 0 ? "Tắt (0%)" : `Lv.${lv} (+${Math.round(SMILE_PCT[lv] * 100)}%)`;
    sSel.appendChild(so);
    const co = document.createElement("option");
    co.value = lv; co.textContent = lv === 0 ? "Tắt (0%)" : `Lv.${lv} (+${Math.round(CHARM_PCT[lv] * 100)}%)`;
    cSel.appendChild(co);
  }
  sSel.value = "9";
  cSel.value = "9";
}

function bindEvents() {
  // Mode Ribbon
  $("modeRibbon").addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-pill");
    if (!btn) return;
    document.querySelectorAll(".mode-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.cat;
    if (cat === "__CUSTOM__") {
      state.isCustomMode = true;
      $("stagePickerWrap").classList.add("hidden");
      $("customWeightsWrap").classList.remove("hidden");
      $("lblStageNameHero").textContent = "🎚️ NikkiCalc · Ải Tự Nhập";
      $("btnCalcCustom").click();
    } else {
      state.isCustomMode = false;
      state.activeCategory = cat;
      $("customWeightsWrap").classList.add("hidden");
      $("stagePickerWrap").classList.remove("hidden");
      $("txtStageSearch").value = "";
      populateChaptersAndStages();
    }
  });

  $("txtStageSearch").addEventListener("input", populateChaptersAndStages);
  $("selChapter").addEventListener("change", populateChaptersAndStages);
  $("selStage").addEventListener("change", (e) => selectStageById(e.target.value));

  // Custom Weights
  $("btnCalcCustom").addEventListener("click", () => {
    const w = new Array(10).fill(0);
    for (let i = 0; i < 5; i++) {
      const idx = Number($(`cwPair${i}`).value);
      const val = Number($(`cwVal${i}`).value || 0);
      if (val > 0) w[idx] = val;
    }
    state.currentWeights = w;
    runCurrentStageOptimization();
    showToast("✨ Đã tính xong bộ đồ cho Ải Tự Nhập!");
  });

  // Skills & Pose/Da & Enemy Win Check
  ["selSmileLv", "selCharmLv", "selSmileCasts", "selGuildBonus"].forEach((id) => {
    $(id).addEventListener("change", renderScoreAndBars);
  });
  $("chkNoSkin").addEventListener("change", () => { renderScoreAndBars(); renderWardrobeList(); });
  $("txtEnemyScore").addEventListener("input", updateEnemyVerdict);

  // Accessory Penalty Optimizer
  $("btnOptAcc").addEventListener("click", () => {
    const core = state.outfit.filter((s) => CORE_SLOTS.has(s.slot));
    const accs = state.outfit.filter((s) => !CORE_SLOTS.has(s.slot)).sort((a, b) => b.score - a.score);
    const sumMain = core.reduce((s, x) => s + x.score, 0);
    const origTot = Math.round(sumMain + accs.reduce((s, x) => s + x.score, 0) * accPenaltyMult(accs.length));
    let bestK = accs.length, bestTot = origTot, run = 0;
    for (let k = 1; k <= accs.length; k++) {
      run += accs[k - 1].score;
      const tot = Math.round(sumMain + run * accPenaltyMult(k));
      if (tot > bestTot) { bestTot = tot; bestK = k; }
    }
    if (bestK < accs.length && bestTot > origTot) {
      state.outfit = [...core, ...accs.slice(0, bestK)];
      renderScoreAndBars();
      renderWardrobeList();
      showToast(`🔥 Đã bỏ ${accs.length - bestK} PK yếu → +${fmt(bestTot - origTot)}đ!`);
    } else {
      showToast(`✅ Số phụ kiện (${accs.length} món · ${accPenaltyMult(accs.length).toFixed(2)}×) đã tối ưu nhất!`);
    }
  });

  // Wardrobe Tabs & 10-Category Ribbon
  document.querySelectorAll(".w-tab").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".w-tab").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.activeWTab = b.dataset.wtab;
      renderWardrobeList();
    });
  });
  $("catRibbon").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    document.querySelectorAll(".cat-btn").forEach((x) => x.classList.remove("active"));
    btn.classList.add("active");
    state.activeCatRibbon = btn.dataset.cat;
    renderWardrobeList();
  });
  $("txtItemSearch").addEventListener("input", renderWardrobeList);
  $("chkOnlyOwned").addEventListener("change", renderWardrobeList);

  // Copy Report & Reset
  $("btnCopyReport").addEventListener("click", () => {
    const sim = state.lastSim;
    const lines = [
      `=== 👗 ${$("lblStageNameHero").textContent} ===`,
      `📊 Điểm Gốc: ${fmt(sim.baseScore)} | Sàn: ${fmt(sim.minScore)} | 🔥 MAX Skill: ${fmt(sim.maxScore)}`,
      `🎯 ${sim.timingGuide}`,
      sim.poseAdvice,
      "----------------------------------------",
      ...state.outfit.map((s) => `[${s.slotVn}] ${s.name} (#${s.id} · ${s.rarity}★ · +${fmt(s.score)})`)
    ];
    navigator.clipboard.writeText(lines.join("\n"));
    showToast("📋 Đã copy báo cáo + toàn bộ bộ đồ!");
  });
  $("btnResetOutfit").addEventListener("click", () => {
    runCurrentStageOptimization();
    showToast("↺ Đã khôi phục bộ đồ tối ưu gốc!");
  });

  // Upload clothes_date
  $("fileClothesDate").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    const ids = parseClothesDateBuffer(buf);
    if (ids.size < 10) {
      showToast("⚠️ File không phải clothes_date hợp lệ!");
      return;
    }
    state.ownedIds = ids;
    state.wardrobeName = `${file.name} (${fmt(ids.size)} món)`;
    $("hudWardrobeLabel").textContent = `👗 ${fmt(ids.size)} món`;
    $("btnClearWardrobe").classList.remove("hidden");
    runCurrentStageOptimization();
    showToast(`✅ Đã nạp tủ đồ ${file.name} (${fmt(ids.size)} món)!`);
  });
  $("btnClearWardrobe").addEventListener("click", () => {
    state.ownedIds = null;
    state.wardrobeName = "";
    $("hudWardrobeLabel").textContent = "Nạp clothes_date";
    $("btnClearWardrobe").classList.add("hidden");
    runCurrentStageOptimization();
    showToast("🏆 Đã chuyển về chế độ Full Đồ Top 1 Server!");
  });

  // 17 Arena Themes Modal
  $("btnArena17Modal").addEventListener("click", openArena17Modal);
  $("btnCloseArena17").addEventListener("click", () => $("modalArena17").classList.add("hidden"));
  $("btnCopyArena17").addEventListener("click", () => {
    if (window._lastArena17Text) {
      navigator.clipboard.writeText(window._lastArena17Text);
      showToast("📋 Đã copy bảng điểm 17 chủ đề Khu Thi Đấu!");
    }
  });

  // Theme Toggle (Sakura Cream vs Starry Night)
  $("btnThemeToggle").addEventListener("click", () => {
    const isNight = document.body.classList.toggle("theme-night");
    $("btnThemeToggle").textContent = isNight ? "☀️ Sáng" : "🌙 Đêm";
    localStorage.setItem("nstt_theme", isNight ? "night" : "sakura");
  });
  if (localStorage.getItem("nstt_theme") === "night") {
    document.body.classList.add("theme-night");
    $("btnThemeToggle").textContent = "☀️ Sáng";
  }
}

async function boot() {
  initSkillDropdowns();
  bindEvents();
  try {
    const [stRes, itRes] = await Promise.all([
      fetch("data/stages_vn.json").then((r) => r.json()),
      fetch("data/items_vn.json").then((r) => r.json())
    ]);

    // Flatten 3,044 VN stages
    const stages = [];
    for (const vol of stRes.volumes || []) {
      const cat = mapCategoryName(vol.name);
      for (const ch of vol.chapters || []) {
        const chNum = String(ch.chapter_num || "");
        const chName = String(ch.name || "").trim();
        const chLbl = chName && chName !== chNum ? (chNum ? `Ch.${chNum} — ${chName}` : chName) : (chNum ? `Chặng ${chNum}` : "Chung");
        for (const st of ch.stages || []) {
          const display = `[${chLbl}] ${st.stage_num || ""} — ${st.name || ""}`.replace(/\s+/g, " ").trim();
          stages.push({
            id: String(st.id),
            stageNum: String(st.stage_num || ""),
            name: String(st.name || ""),
            category: cat,
            chapter: chLbl,
            display,
            searchKey: `${cat} ${display} ${st.id}`.toLowerCase(),
            weights: stageAttrsToArray(st.attributes)
          });
        }
      }
    }
    state.stages = stages;

    // Parse compact items array
    const items = [];
    for (const row of itRes) {
      const meta = getSlotMeta(row[2], row[3]);
      const it = {
        id: row[0], name: row[1], subtypeId: row[2], typeId: row[3], rarity: row[4],
        grades: row.slice(5, 15),
        slot: meta.slot, cat: meta.cat, slotVn: meta.vn, slotW: meta.w
      };
      items.push(it);
      if (!state.itemsBySlot.has(it.slot)) state.itemsBySlot.set(it.slot, []);
      state.itemsBySlot.get(it.slot).push(it);
    }
    state.items = items;

    $("hudStageTotal").textContent = `${fmt(stages.length)} ải VN`;
    $("hudItemTotal").textContent = `${fmt(items.length)} món Top`;
    populateChaptersAndStages();
  } catch (err) {
    console.error(err);
    showToast("⚠️ Lỗi nạp dữ liệu! Hãy mở qua Live Server / GitHub Pages.");
  }
}

boot();
