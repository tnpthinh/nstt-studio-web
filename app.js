/* ==========================================================================
   NGÔI SAO THỜI TRANG • STYLIST STUDIO (Stylist Encyclopedia × NikkiCalc × Annie)
   100% Static Client-Side Engine · 7 Nation Themes · 3,044 VN Stages
   ========================================================================== */

const ATTRS = [
  { key: "gorgeous", vn: "Quý Phái",     color: "#d97706", bg: "rgba(217,119,6,0.13)" },
  { key: "simple",   vn: "Đơn Giản",     color: "#0284c7", bg: "rgba(2,132,199,0.13)" },
  { key: "elegant",  vn: "Thanh Lịch",   color: "#7c3aed", bg: "rgba(124,58,237,0.13)" },
  { key: "lively",   vn: "Năng Động",    color: "#ea580c", bg: "rgba(234,88,12,0.13)" },
  { key: "mature",   vn: "Trưởng Thành", color: "#4f46e5", bg: "rgba(79,70,229,0.13)" },
  { key: "cute",     vn: "Dễ Thương",    color: "#db2777", bg: "rgba(219,39,119,0.13)" },
  { key: "sexy",     vn: "Gợi Cảm",      color: "#e11d48", bg: "rgba(225,29,72,0.13)" },
  { key: "pure",     vn: "Trong Sáng",   color: "#059669", bg: "rgba(5,150,105,0.13)" },
  { key: "warm",     vn: "Giữ Ấm",       color: "#b45309", bg: "rgba(180,83,9,0.13)" },
  { key: "cool",     vn: "Mát Mẻ",       color: "#0891b2", bg: "rgba(8,145,178,0.13)" }
];

const GRADE_VAL = { SSS: 3200, SS: 2612, S: 2089, A: 1690, B: 1309, C: 817 };
const SMILE_PCT = [0, 0.15, 0.17, 0.19, 0.20, 0.22, 0.24, 0.25, 0.26, 0.27];
const CHARM_PCT = [0, 0.24, 0.26, 0.28, 0.30, 0.32, 0.34, 0.36, 0.38, 0.40];
const CORE_SLOTS = new Set(["hair", "dress", "coat", "top", "bottom", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"]);

const SLOT_META = {
  hair_hair:                     { slot: "hair",          cat: "hair",      vn: "Tóc",         w: 0.50 },
  dress_dress:                   { slot: "dress",         cat: "dress",     vn: "Đầm",         w: 2.00 },
  coat_coat:                     { slot: "coat",          cat: "coat",      vn: "Khoác",       w: 0.30 },
  top_top:                       { slot: "top",           cat: "top",       vn: "Áo",          w: 1.00 },
  bottom_bottom:                 { slot: "bottom",        cat: "bottom",    vn: "Quần",        w: 1.00 },
  hosiery_hosiery:               { slot: "hosiery",       cat: "hosiery",   vn: "Vớ",          w: 0.30 },
  hosiery_leglet:                { slot: "leglet",        cat: "hosiery",   vn: "PK Chân",     w: 0.30 },
  shoes_shoes:                   { slot: "shoes",         cat: "shoes",     vn: "Giày",        w: 0.40 },
  makeup_makeup:                 { slot: "makeup",        cat: "makeup",    vn: "Mặt",         w: 0.20 },
  accessory_hair_ornament:       { slot: "hair_ornament", cat: "accessory", vn: "PK Tóc",      w: 0.20 },
  accessory_veil:                { slot: "veil",          cat: "accessory", vn: "Khăn Trùm",   w: 0.20 },
  accessory_hairpin:             { slot: "hairpin",       cat: "accessory", vn: "Kẹp Tóc",     w: 0.20 },
  accessory_ear:                 { slot: "ear",           cat: "accessory", vn: "Tai",         w: 0.20 },
  accessory_earring:             { slot: "earring",       cat: "accessory", vn: "Hoa Tai",     w: 0.20 },
  accessory_earrings:            { slot: "earring",       cat: "accessory", vn: "Hoa Tai",     w: 0.20 },
  accessory_scarf:               { slot: "scarf",         cat: "accessory", vn: "Khăn Choàng", w: 0.20 },
  accessory_necklace:            { slot: "necklace",      cat: "accessory", vn: "Dây Chuyền",  w: 0.20 },
  accessory_right_hand_ornament: { slot: "right_hand",    cat: "accessory", vn: "Vòng Phải",   w: 0.20 },
  accessory_left_hand_ornament:  { slot: "left_hand",     cat: "accessory", vn: "Vòng Trái",   w: 0.20 },
  accessory_gloves:              { slot: "gloves",        cat: "accessory", vn: "Găng Tay",    w: 0.20 },
  accessory_right_handheld:      { slot: "right_holding", cat: "accessory", vn: "Cầm Phải",    w: 0.20 },
  accessory_left_handheld:       { slot: "left_holding",  cat: "accessory", vn: "Cầm Trái",    w: 0.20 },
  accessory_both_handheld:       { slot: "both_hand",     cat: "accessory", vn: "Cầm 2 Tay",   w: 0.20 },
  accessory_waist_decoration:    { slot: "waist",         cat: "accessory", vn: "Dây Lưng",    w: 0.20 },
  accessory_face:                { slot: "face",          cat: "accessory", vn: "Mặt Nạ",      w: 0.20 },
  accessory_brooch:              { slot: "brooch",        cat: "accessory", vn: "Cài Áo",      w: 0.20 },
  accessory_tattoo:              { slot: "tattoo",        cat: "accessory", vn: "Hình Xăm",    w: 0.20 },
  accessory_wing:                { slot: "wing",          cat: "accessory", vn: "Cánh",        w: 0.20 },
  accessory_wings:               { slot: "wing",          cat: "accessory", vn: "Cánh",        w: 0.20 },
  accessory_tail:                { slot: "tail",          cat: "accessory", vn: "Đuôi",        w: 0.20 },
  accessory_foreground:          { slot: "foreground",    cat: "accessory", vn: "Tiền Cảnh",   w: 0.20 },
  accessory_background:          { slot: "background",    cat: "accessory", vn: "Hậu Cảnh",    w: 0.20 },
  accessory_head_ornament:       { slot: "head_ornament", cat: "accessory", vn: "Đỉnh Đầu",    w: 0.20 },
  accessory_ground:              { slot: "ground",        cat: "accessory", vn: "Mặt Đất",     w: 0.20 },
  accessory_skin:                { slot: "skin",          cat: "accessory", vn: "Da",          w: 0.20 }
};

const state = {
  stages: [],
  items: [],
  itemsBySlot: new Map(),
  ownedIds: null,
  wardrobeName: "",
  activeCategory: "⚔️ Đấu Hội",
  currentStage: null,
  currentWeights: [0, 30, 35, 0, 0, 10, 0, 25, 10, 0],
  outfit: [],
  rankingsBySlot: new Map(),
  selectedItem: null,
  outfitFilter: "all",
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
  showToast._tm = setTimeout(() => t.classList.add("hidden"), 2500);
}

function getSlotMeta(sub, tp) {
  const s = (sub || "").toLowerCase();
  if (SLOT_META[s]) return SLOT_META[s];
  if ((tp || "").toLowerCase().includes("spirit")) return { slot: "dreamweaver", cat: "spirit", vn: "Hồn Đom Đóm", w: 0.20 };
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
  ATTRS.forEach((a, i) => { const v = Number(attrObj[a.key] || 0); if (v > 0) w[i] = v; });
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
    return ownedSet ? (arr.find((x) => x.isOwned) || null) : (arr[0] || null);
  };
  const dress = pickBest("dress"), top = pickBest("top"), bottom = pickBest("bottom");
  const chosen = [];
  if ((dress?.score || 0) >= (top?.score || 0) + (bottom?.score || 0) && dress) {
    chosen.push(dress);
  } else {
    if (top) chosen.push(top);
    if (bottom) chosen.push(bottom);
  }
  for (const s of ["hair", "coat", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"]) {
    const b = pickBest(s); if (b) chosen.push(b);
  }
  for (const slot of rankings.keys()) {
    if (CORE_SLOTS.has(slot)) continue;
    const b = pickBest(slot); if (b) chosen.push(b);
  }
  return { slots: chosen, rankings };
}

function computeTotals(slots, weights10, noSkin = false) {
  const active = noSkin ? slots.filter((s) => s.slot !== "skin") : slots;
  let sumMain = 0, sumAccRaw = 0, accCount = 0;
  for (const s of active) {
    if (CORE_SLOTS.has(s.slot)) sumMain += s.score;
    else { sumAccRaw += s.score; accCount++; }
  }
  const mult = accPenaltyMult(accCount);
  const guildPct = Number($("selGuildBonus").value || 0);
  const baseScore = Math.round((sumMain + sumAccRaw * mult) * (1 + guildPct / 100));

  const breakdown = [];
  let rawSum = 0;
  for (let i = 0; i < 10; i++) {
    const w = weights10[i];
    if (w <= 0) continue;
    let r = 0;
    for (const s of active) {
      const g = s.grades[i];
      if (!g) continue;
      r += (GRADE_VAL[g] || 0) * (CORE_SLOTS.has(s.slot) ? s.slotW : s.slotW * mult) * w;
    }
    if (r <= 0) r = w * 1000;
    rawSum += r;
    breakdown.push({ idx: i, ...ATTRS[i], weight: w, raw: r, est: 0 });
  }
  for (const b of breakdown) b.est = rawSum > 0 ? baseScore * (b.raw / rawSum) : baseScore / Math.max(1, breakdown.length);
  breakdown.sort((a, b) => b.est - a.est);

  const sLv = Number($("selSmileLv").value || 9);
  const cLv = Number($("selCharmLv").value || 9);
  const sCasts = Number($("selSmileCasts").value || 2);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;
  const combo = (1 + cPct) * (1 + (sCasts >= 1 ? sPct : 0));

  const t1 = breakdown[0]?.est || 0, t2 = breakdown[1]?.est || 0;
  const b1 = breakdown[breakdown.length - 1]?.est || 0, b2 = breakdown[breakdown.length - 2]?.est || 0;
  const avg1 = breakdown.length ? baseScore / breakdown.length : 0;

  const bonus1 = t1 * (combo - 1), bonus2 = sCasts >= 2 ? t2 * sPct : 0;
  const maxScore = Math.round(baseScore + bonus1 + bonus2);
  const minScore = Math.round(baseScore + b1 * (combo - 1) + (sCasts >= 2 ? b2 * sPct : 0));
  const avgScore = Math.round(baseScore + avg1 * (combo - 1) + (sCasts >= 2 ? avg1 * sPct : 0));

  const parts = [];
  if (breakdown[0] && (cPct > 0 || sPct > 0)) {
    const lbl = cPct > 0 && sPct > 0 ? "💋 Mi Gió + 😊 Mỉm Cười #1" : cPct > 0 ? "💋 Mi Gió" : "😊 Mỉm Cười #1";
    parts.push(`${lbl} → [${breakdown[0].vn}] (+${fmt(bonus1)}đ)`);
  }
  if (breakdown[1] && bonus2 > 0) parts.push(`😊 Mỉm Cười #2 → [${breakdown[1].vn}] (+${fmt(bonus2)}đ)`);

  const skinItem = slots.find((s) => s.slot === "skin");
  const skinLoss = skinItem ? Math.round(skinItem.score * accPenaltyMult(slots.filter((x) => !CORE_SLOTS.has(x.slot)).length)) : 0;
  const poseAdvice = !skinItem
    ? "Bộ này chưa đeo ô Da — mặc Dáng đặc biệt không mất điểm."
    : (noSkin
        ? `Đang bật Bỏ Da (-${fmt(skinLoss)}đ của [${skinItem.name}], giữ nguyên phụ kiện khác).`
        : `Bỏ Da [${skinItem.name}] mất ~${fmt(skinLoss)}đ → Dáng ĐB hơn đồ thường > ${fmt(skinLoss)}đ thì LỜI!`);

  return {
    baseScore, maxScore, minScore, avgScore, accCount, accMult: mult, breakdown, poseAdvice,
    timingGuide: parts.length ? parts.join("  |  ") : "Chưa bật kỹ năng Mi Gió / Mỉm Cười"
  };
}

/* ═══ RENDERERS ═══ */
function renderGems(w10) {
  const wrap = $("attrGemsWrap");
  wrap.innerHTML = "";
  w10.forEach((w, i) => {
    if (w <= 0) return;
    const a = ATTRS[i];
    const s = document.createElement("span");
    s.className = "attr-gem";
    s.style.color = a.color; s.style.background = a.bg;
    s.textContent = `${a.vn} ×${w}`;
    wrap.appendChild(s);
  });
}

function renderScorePanel() {
  const sim = computeTotals(state.outfit, state.currentWeights, $("chkNoSkin").checked);
  state.lastSim = sim;

  $("valBaseScore").textContent = fmt(sim.baseScore);
  $("valAccMeta").textContent = `${state.outfit.length} món · ${sim.accCount} PK (${sim.accMult.toFixed(2)}×)`;
  $("valMaxScore").textContent = `${fmt(sim.maxScore)} đ`;
  $("valSkillSub").textContent = `Sàn: ${fmt(sim.minScore)} · Trung bình: ${fmt(sim.avgScore)}`;
  $("lblPoseAdvice").textContent = sim.poseAdvice;
  $("lblTimingGuide").textContent = `🎯 ${sim.timingGuide}`;
  $("cntOutfit").textContent = state.outfit.length;

  const bars = $("attrScoreBars");
  bars.innerHTML = "";
  const maxEst = sim.breakdown[0]?.est || 1;
  sim.breakdown.forEach((b, idx) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const ico = idx === 0 ? "🔥 " : idx === 1 ? "😊 " : "• ";
    row.innerHTML = `
      <span style="color:${b.color}">${ico}${b.vn}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (b.est / maxEst) * 100)}%;background:${b.color}"></div></div>
      <span style="text-align:right;color:${b.color}">${fmt(b.est)}</span>
    `;
    bars.appendChild(row);
  });
  updateVerdict();
}

function updateVerdict() {
  const v = Number($("txtEnemyScore").value || 0);
  const el = $("lblWinVerdict");
  if (!v || !state.lastSim) { el.textContent = ""; return; }
  if (state.lastSim.baseScore >= v) {
    el.textContent = `✅ CHẮC THẮNG (+${fmt(state.lastSim.baseScore - v)})`;
    el.style.color = "var(--emerald)";
  } else if (state.lastSim.maxScore >= v) {
    el.textContent = `🔥 THẮNG SKILL (+${fmt(v - state.lastSim.baseScore)})`;
    el.style.color = "var(--gold)";
  } else {
    el.textContent = `⚠️ THIẾU ${fmt(v - state.lastSim.maxScore)}`;
    el.style.color = "#ef4444";
  }
}

function showPreviewAndAlts(item) {
  if (!item) return;
  state.selectedItem = item;
  const img = $("imgHeroArtwork");
  img.src = fullUrl(item.id);
  img.onerror = () => { img.onerror = null; img.src = iconUrl(item.id); };

  $("lblPreviewSlot").textContent = item.slotVn;
  $("lblPreviewName").textContent = item.name;
  $("lblPreviewMeta").textContent = `${"♥".repeat(Math.min(6, item.rarity || 0))} · Mã #${item.id} · +${fmt(item.score)}đ`;

  const aw = $("wrapPreviewAttrs");
  aw.innerHTML = "";
  ATTRS.forEach((a, i) => {
    if (!item.grades[i]) return;
    const sp = document.createElement("span");
    sp.className = "attr-mini";
    sp.style.color = a.color;
    sp.textContent = `${a.vn} ${item.grades[i]}`;
    aw.appendChild(sp);
  });

  renderAltList();
}

function renderOutfitList() {
  const box = $("outfitList");
  box.innerHTML = "";
  const noSkin = $("chkNoSkin").checked;
  const list = state.outfit.filter((it) => {
    if (noSkin && it.slot === "skin") return false;
    if (state.outfitFilter === "core" && !CORE_SLOTS.has(it.slot)) return false;
    if (state.outfitFilter === "acc" && CORE_SLOTS.has(it.slot)) return false;
    return true;
  });

  const frag = document.createDocumentFragment();
  list.forEach((it) => {
    const row = document.createElement("div");
    row.className = "item-row" + (state.selectedItem?.id === it.id ? " selected" : "");
    row.innerHTML = `
      <div class="thumb"><img src="${iconUrl(it.id)}" loading="lazy" alt="" /><span class="thumb-check">✔</span></div>
      <div class="row-meta">
        <div class="row-top"><span class="slot-badge">${it.slotVn}</span><span class="hearts">${"♥".repeat(Math.min(6, it.rarity || 0))}</span></div>
        <div class="row-name">${it.name}</div>
      </div>
      <div class="row-right"><span class="score-tag">+${fmt(it.score)}</span></div>
    `;
    row.addEventListener("click", () => {
      box.querySelectorAll(".item-row.selected").forEach((x) => x.classList.remove("selected"));
      row.classList.add("selected");
      showPreviewAndAlts(it);
    });
    frag.appendChild(row);
  });
  box.appendChild(frag);
}

function renderAltList() {
  const box = $("altList");
  box.innerHTML = "";
  const sel = state.selectedItem || state.outfit[0];
  if (!sel) return;
  $("lblAltTitle").textContent = `🏆 Top 20 Thay Thế [${sel.slotVn}]`;
  const onlyOwned = $("chkAltOwned").checked && state.ownedIds;
  const alts = (state.rankingsBySlot.get(sel.slot) || []).filter((x) => !onlyOwned || x.isOwned).slice(0, 20);
  const eqIds = new Set(state.outfit.map((x) => x.id));

  const frag = document.createDocumentFragment();
  alts.forEach((it, idx) => {
    const isEq = eqIds.has(it.id);
    const own = state.ownedIds ? (it.isOwned ? "✅ " : "❌ ") : "";
    const row = document.createElement("div");
    row.className = "item-row" + (isEq ? " selected" : "");
    row.innerHTML = `
      <div class="thumb"><img src="${iconUrl(it.id)}" loading="lazy" alt="" />${isEq ? '<span class="thumb-check">✔</span>' : ''}</div>
      <div class="row-meta">
        <div class="row-top"><span class="slot-badge">#${idx + 1}</span><span class="stars">${"★".repeat(Math.min(6, it.rarity || 0))}</span></div>
        <div class="row-name">${own}${it.name}</div>
      </div>
      <div class="row-right">
        <span class="score-tag">+${fmt(it.score)}</span>
        ${!isEq ? '<button class="btn-swap">Đổi</button>' : ''}
      </div>
    `;
    row.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-swap")) {
        e.stopPropagation();
        const i = state.outfit.findIndex((x) => x.slot === it.slot);
        if (i >= 0) state.outfit[i] = it; else state.outfit.push(it);
        renderScorePanel();
        renderOutfitList();
        showPreviewAndAlts(it);
        showToast(`🔄 Đã đổi [${it.slotVn}] → ${it.name}`);
        return;
      }
      showPreviewAndAlts(it);
    });
    frag.appendChild(row);
  });
  box.appendChild(frag);
}

function renderArena17View() {
  const arena = state.stages.filter((s) => s.category === "🏆 Khu Thi Đấu");
  const rows = arena.map((st) => {
    const opt = optimizeForWeights(st.weights, state.ownedIds);
    const sim = computeTotals(opt.slots, st.weights, $("chkNoSkin").checked);
    return { name: st.name, base: sim.baseScore, min: sim.minScore, max: sim.maxScore, guide: sim.timingGuide };
  }).sort((a, b) => b.max - a.max);

  const avgBase = Math.round(rows.reduce((s, r) => s + r.base, 0) / Math.max(1, rows.length));
  const avgMax = Math.round(rows.reduce((s, r) => s + r.max, 0) / Math.max(1, rows.length));
  $("lblArena17Meta").textContent = `Tủ đồ: ${state.wardrobeName || "Full Top 1 Server"} · TB Gốc: ${fmt(avgBase)}đ · 🔥 TB MAX: ${fmt(avgMax)}đ`;

  const tbody = $("arena17Body");
  tbody.innerHTML = rows.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${r.name}</strong></td>
      <td>${fmt(r.base)}</td>
      <td>${fmt(r.min)}</td>
      <td class="max-col">${fmt(r.max)}</td>
      <td class="muted">${r.guide}</td>
    </tr>
  `).join("");

  window._arena17Report = [
    `🏆 BẢNG ĐIỂM 17 CHỦ ĐỀ KHU THI ĐẤU (${state.wardrobeName || "Full Top 1"})`,
    `TB Gốc: ${fmt(avgBase)}đ | 🔥 TB MAX: ${fmt(avgMax)}đ`,
    ...rows.map((r, i) => `${i + 1}. ${r.name} | Gốc: ${fmt(r.base)} | Sàn: ${fmt(r.min)} | MAX: ${fmt(r.max)} | ${r.guide}`)
  ].join("\n");
}

function renderBrowseGallery() {
  const grid = $("browseGrid");
  const q = $("txtBrowseSearch").value.trim().toLowerCase();
  const cat = $("selBrowseCat").value;
  const onlyOwned = $("chkBrowseOwned").checked && state.ownedIds;
  const list = [];
  for (const it of state.items) {
    if (cat !== "all" && it.cat !== cat) continue;
    if (onlyOwned && !state.ownedIds.has(it.id)) continue;
    if (q && !it.name.toLowerCase().includes(q) && !String(it.id).includes(q)) continue;
    list.push(it);
    if (list.length >= 96) break;
  }
  grid.innerHTML = "";
  const frag = document.createDocumentFragment();
  list.forEach((it) => {
    const isOwn = state.ownedIds ? state.ownedIds.has(it.id) : false;
    const card = document.createElement("div");
    card.className = "gal-card" + (isOwn ? " owned" : "");
    card.innerHTML = `
      <img src="${iconUrl(it.id)}" loading="lazy" alt="" />
      <span class="slot-badge">${it.slotVn} · ${"★".repeat(Math.min(6, it.rarity || 0))}</span>
      <div class="gal-name">${state.ownedIds ? (isOwn ? "✅ " : "⬜ ") : "➕ "}${it.name}</div>
      <div class="muted">#${it.id}</div>
    `;
    card.addEventListener("click", () => {
      if (!state.ownedIds) state.ownedIds = new Set();
      if (state.ownedIds.has(it.id)) state.ownedIds.delete(it.id);
      else state.ownedIds.add(it.id);
      saveOwnedToStorage();
      updateWardrobeLabels();
      renderBrowseGallery();
    });
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

/* ═══ NIKKI DIARY: DIAMOND PLANNER, DAILY CHECKLIST & SAVED OUTFITS ═══ */
const DAILY_TASKS = [
  { id: "checkin", label: "📅 Điểm danh nhận thưởng ngày", reward: "+Vàng/KC" },
  { id: "daily65", label: "⭐ Hoàn thành Nhiệm vụ hàng ngày", reward: "+65 KC" },
  { id: "arena5",  label: "🏆 Đấu 5 lượt Khu Thi Đấu", reward: "+25 Xu Sao" },
  { id: "guild5",  label: "🤝 Làm 5 lượt Hội Stylist (Ủy Thác)", reward: "+Xu Hội" },
  { id: "tym",     label: "💖 Nhận & Tặng Tim bạn bè", reward: "+50 Tim" },
  { id: "kbc",     label: "🗳️ Bình chọn Khu Bình Chọn (KBC)", reward: "+KC/Vàng" },
  { id: "pav",     label: "🎁 Rút miễn phí các Lầu Mê Huyền", reward: "Free" }
];

function saveOwnedToStorage() {
  try {
    if (state.ownedIds && state.ownedIds.size > 0) {
      localStorage.setItem("nstt_owned_ids", JSON.stringify([...state.ownedIds]));
      localStorage.setItem("nstt_wardrobe_name", state.wardrobeName || `Tủ tự tích (${state.ownedIds.size} món)`);
    } else {
      localStorage.removeItem("nstt_owned_ids");
      localStorage.removeItem("nstt_wardrobe_name");
    }
  } catch {}
}

function updateWardrobeLabels() {
  if (state.ownedIds && state.ownedIds.size > 0) {
    $("lblSidebarWardrobe").textContent = `Tủ: ${fmt(state.ownedIds.size)} món`;
    $("lblWardrobePill").textContent = `👗 Tủ đồ: ${fmt(state.ownedIds.size)} món`;
    $("btnClearWardrobe").classList.remove("hidden");
  } else {
    $("lblSidebarWardrobe").textContent = "Nạp clothes_date";
    $("lblWardrobePill").textContent = "🏆 Full Đồ Top 1";
    $("btnClearWardrobe").classList.add("hidden");
  }
}

function defaultFutureIso(daysAhead) {
  const dt = new Date(Date.now() + daysAhead * 86400000);
  dt.setHours(23, 59, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T23:59`;
}

function formatCountdownMs(ms) {
  if (ms <= 0) return "Đã kết thúc";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  if (d > 0) return `${d} ngày ${pad(h)}g ${pad(m)}p ${pad(sec)}s`;
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

function tickLiveCountdowns() {
  const now = new Date();
  // 1) Next 05:00 AM Vietnam Time (UTC+7) Server Reset
  const nextReset = new Date(now);
  nextReset.setHours(5, 0, 0, 0);
  if (nextReset <= now) nextReset.setDate(nextReset.getDate() + 1);
  const resetEl = $("cdServerReset");
  if (resetEl) resetEl.textContent = formatCountdownMs(nextReset - now);

  // 2) Active Event Countdowns in Top Banner
  const strip = $("cdEventsStrip");
  if (!strip) return;
  const d = loadDiaryState();
  const withDates = d.goals.filter((g) => g.endAt).sort((a, b) => new Date(a.endAt) - new Date(b.endAt));
  if (!withDates.length) {
    strip.innerHTML = `<span class="muted" style="margin:0;font-size:12px">Chưa có sự kiện đếm ngược — bấm <strong>+ Đếm ngược SK</strong> để thêm!</span>`;
    return;
  }
  strip.innerHTML = "";
  withDates.slice(0, 3).forEach((g) => {
    const rem = new Date(g.endAt).getTime() - now.getTime();
    const urgent = rem > 0 && rem < 86400000;
    const pill = document.createElement("div");
    pill.className = "cd-event-pill" + (urgent ? " urgent" : "");
    pill.title = `Hết hạn: ${g.endAt.replace("T", " ")} · Mục tiêu: ${fmt(g.cost)} KC (Click để quản lý)`;
    pill.innerHTML = `
      <span class="cd-ev-name">${urgent ? "⚠️ " : "⏳ "}${g.name}</span>
      <span class="cd-ev-time">${formatCountdownMs(rem)}</span>
    `;
    pill.addEventListener("click", () => switchView("diary"));
    strip.appendChild(pill);
  });

  // Update inline countdown spans inside Diary view if visible
  document.querySelectorAll("[data-cd-end]").forEach((el) => {
    const rem = new Date(el.dataset.cdEnd).getTime() - now.getTime();
    el.textContent = rem > 0 ? `⏳ Còn ${formatCountdownMs(rem)}` : "⌛ Đã kết thúc";
  });
}

function loadDiaryState() {
  try {
    const d = JSON.parse(localStorage.getItem("nstt_diary_v1") || "{}");
    const defaultGoals = [
      { id: 1, name: "Sự Kiện Đang Mở (Đổi Bộ)", cost: 3800, endAt: defaultFutureIso(5) },
      { id: 2, name: "Sự Kiện Lớn (Hell Event)", cost: 10000, endAt: defaultFutureIso(12) }
    ];
    const goals = Array.isArray(d.goals) ? d.goals.map((g, i) => ({ ...g, endAt: g.endAt || defaultFutureIso(6 + i * 7) })) : defaultGoals;
    return {
      diamonds: Number(d.diamonds ?? 3500),
      daily65: d.daily65 !== false,
      monthly60: Boolean(d.monthly60),
      share15: d.share15 !== false,
      goals,
      dailyDate: d.dailyDate || "",
      dailyDone: Array.isArray(d.dailyDone) ? d.dailyDone : [],
      savedOutfits: Array.isArray(d.savedOutfits) ? d.savedOutfits : []
    };
  } catch {
    return { diamonds: 3500, daily65: true, monthly60: false, share15: true, goals: [], dailyDate: "", dailyDone: [], savedOutfits: [] };
  }
}

function saveDiaryState(d) {
  try { localStorage.setItem("nstt_diary_v1", JSON.stringify(d)); } catch {}
}

function renderDiaryView() {
  const d = loadDiaryState();
  const today = new Date().toISOString().slice(0, 10);
  if (d.dailyDate !== today) { d.dailyDate = today; d.dailyDone = []; saveDiaryState(d); }

  $("txtMyDiamonds").value = d.diamonds;
  $("chkDaily65").checked = d.daily65;
  $("chkMonthly60").checked = d.monthly60;
  $("chkShare15").checked = d.share15;

  const perDay = (d.daily65 ? 65 : 0) + (d.monthly60 ? 60 : 0) + (d.share15 ? 15 : 0);
  $("lblDiaPerDay").textContent = `+${fmt(perDay)} KC / ngày`;
  $("lblDiaPerWeek").textContent = `≈ ${fmt(perDay * 7)} KC / tuần · ${fmt(perDay * 30)} KC / tháng`;

  // Event Goals with Live Countdown + Deadline KC Sufficiency Check
  const gWrap = $("eventGoalsList");
  gWrap.innerHTML = "";
  const nowMs = Date.now();
  d.goals.forEach((g) => {
    const need = Math.max(0, g.cost - d.diamonds);
    const pct = Math.min(100, Math.round((d.diamonds / Math.max(1, g.cost)) * 100));
    const daysNeed = perDay > 0 ? Math.ceil(need / perDay) : 999;
    const remMs = g.endAt ? (new Date(g.endAt).getTime() - nowMs) : 0;
    const remDays = remMs > 0 ? Math.floor(remMs / 86400000) : 0;
    const projKC = d.diamonds + remDays * perDay;
    let deadlineStatus = need === 0 ? "✅ ĐÃ ĐỦ KIM CƯƠNG!" : `⏳ Thiếu ${fmt(need)} KC (~${daysNeed} ngày cày)`;
    if (g.endAt && remMs > 0 && need > 0) {
      deadlineStatus = projKC >= g.cost
        ? `✅ Kịp trước khi hết SK (Dự kiến dư +${fmt(projKC - g.cost)} KC)`
        : `⚠️ Thiếu ${fmt(g.cost - projKC)} KC trước ngày hết hạn!`;
    }
    const card = document.createElement("div");
    card.className = "goal-card";
    card.innerHTML = `
      <div class="goal-top">
        <span>🎀 ${g.name}</span>
        <div>
          ${g.endAt ? `<span class="cd-ev-time" data-cd-end="${g.endAt}" style="margin-right:8px">⏳ ${formatCountdownMs(remMs)}</span>` : ""}
          <span style="color:var(--gold)">${fmt(g.cost)} KC</span>
          <button class="goal-del" title="Xóa">✕</button>
        </div>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:var(--accent)"></div></div>
      <div class="goal-meta"><span>${deadlineStatus}</span><span>${pct}%</span></div>
    `;
    card.querySelector(".goal-del").addEventListener("click", () => {
      d.goals = d.goals.filter((x) => x.id !== g.id);
      saveDiaryState(d); renderDiaryView(); tickLiveCountdowns();
    });
    gWrap.appendChild(card);
  });

  // Daily Checklist
  const dl = $("dailyChecklist");
  dl.innerHTML = "";
  const doneSet = new Set(d.dailyDone);
  $("lblDailyProgress").textContent = `Đã xong ${doneSet.size}/${DAILY_TASKS.length} việc hôm nay (${today})`;
  DAILY_TASKS.forEach((t) => {
    const isDone = doneSet.has(t.id);
    const row = document.createElement("div");
    row.className = "daily-item" + (isDone ? " done" : "");
    row.innerHTML = `
      <div class="daily-left"><span>${isDone ? "✅" : "⬜"}</span><span class="daily-text">${t.label}</span></div>
      <span class="daily-reward">${t.reward}</span>
    `;
    row.addEventListener("click", () => {
      if (doneSet.has(t.id)) doneSet.delete(t.id); else doneSet.add(t.id);
      d.dailyDone = [...doneSet];
      saveDiaryState(d); renderDiaryView();
    });
    dl.appendChild(row);
  });

  // Saved Outfits
  const so = $("savedOutfitsList");
  so.innerHTML = "";
  if (!d.savedOutfits.length) {
    so.innerHTML = `<div class="muted" style="padding:14px 4px">Chưa lưu bộ đồ nào. Ở trang Phối Đồ, bấm <strong>⭐ Lưu vào Sổ</strong> để lưu nhanh!</div>`;
    return;
  }
  d.savedOutfits.forEach((sv) => {
    const row = document.createElement("div");
    row.className = "item-row";
    row.style.gridTemplateColumns = "1fr auto";
    row.innerHTML = `
      <div class="row-meta">
        <div class="row-name">⭐ ${sv.title}</div>
        <div class="muted">Gốc: ${fmt(sv.base)} · 🔥 MAX: ${fmt(sv.max)} · ${sv.count} món</div>
      </div>
      <div class="row-right">
        <button class="btn-swap">Mở</button>
        <button class="goal-del">✕</button>
      </div>
    `;
    row.querySelector(".btn-swap").addEventListener("click", (e) => {
      e.stopPropagation();
      state.currentWeights = sv.weights;
      $("lblStageEyebrow").textContent = "⭐ BỘ ĐỒ ĐÃ LƯU TRONG SỔ";
      $("lblStageTitle").textContent = sv.title;
      switchView("optimizer");
      runOptimization();
      showToast(`📂 Đã mở lại "${sv.title}"!`);
    });
    row.querySelector(".goal-del").addEventListener("click", (e) => {
      e.stopPropagation();
      d.savedOutfits = d.savedOutfits.filter((x) => x.id !== sv.id);
      saveDiaryState(d); renderDiaryView();
    });
    so.appendChild(row);
  });
}

function runOptimization() {
  const res = optimizeForWeights(state.currentWeights, state.ownedIds);
  state.outfit = res.slots;
  state.rankingsBySlot = res.rankings;
  renderGems(state.currentWeights);
  renderScorePanel();
  renderOutfitList();
  if (state.outfit.length) showPreviewAndAlts(state.outfit[0]);
}

function populateStages() {
  const q = $("txtGlobalSearch").value.trim().toLowerCase();
  const isGlobal = q.length > 0;
  const selCh = $("selChapter"), selSt = $("selStage");

  if (!isGlobal) {
    const inCat = state.stages.filter((s) => s.category === state.activeCategory);
    const chs = [...new Set(inCat.map((s) => s.chapter))];
    const prev = selCh.value;
    selCh.innerHTML = `<option value="__ALL__">📂 Tất cả chặng (${inCat.length} ải)</option>` + chs.map((c) => `<option value="${c}">${c}</option>`).join("");
    if (chs.includes(prev)) selCh.value = prev;
  }

  const chVal = selCh.value || "__ALL__";
  const matched = state.stages.filter((s) => {
    if (isGlobal) return s.searchKey.includes(q);
    if (s.category !== state.activeCategory) return false;
    if (chVal !== "__ALL__" && s.chapter !== chVal) return false;
    return true;
  });

  const sliced = matched.slice(0, 450);
  selSt.innerHTML = sliced.map((s) => `<option value="${s.id}">${isGlobal ? s.category + " · " : ""}${s.display}</option>`).join("");
  if (sliced.length) selectStage(sliced[0].id);
}

function selectStage(id) {
  const st = state.stages.find((s) => s.id === id);
  if (!st) return;
  state.currentStage = st;
  state.currentWeights = st.weights;
  $("lblStageEyebrow").textContent = `${st.category} · ${st.chapter}`;
  $("lblStageTitle").textContent = `${st.stageNum ? st.stageNum + " — " : ""}${st.name}`;
  runOptimization();
}

function switchView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-item[data-view]").forEach((b) => b.classList.remove("active"));
  $(`view-${name}`)?.classList.add("active");
  document.querySelector(`.nav-item[data-view="${name}"]`)?.classList.add("active");
  $("sidebar").classList.remove("open");
  if (name === "arena17") renderArena17View();
  if (name === "wardrobe") renderBrowseGallery();
  if (name === "diary") renderDiaryView();
}

function initUI() {
  // Populate Lv 9..0
  for (let lv = 9; lv >= 0; lv--) {
    const s = document.createElement("option");
    s.value = lv; s.textContent = lv === 0 ? "😊 Mỉm Cười: Tắt" : `😊 Mỉm Cười Lv.${lv} (+${Math.round(SMILE_PCT[lv] * 100)}%)`;
    $("selSmileLv").appendChild(s);
    const c = document.createElement("option");
    c.value = lv; c.textContent = lv === 0 ? "💋 Mi Gió: Tắt" : `💋 Mi Gió Lv.${lv} (+${Math.round(CHARM_PCT[lv] * 100)}%)`;
    $("selCharmLv").appendChild(c);
  }
  $("selSmileLv").value = "9";
  $("selCharmLv").value = "9";

  // Sidebar Navigation
  document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  $("btnMenuToggle").addEventListener("click", () => $("sidebar").classList.toggle("open"));

  // 7 Nation Themes + Nikki Diary Mint
  const nationClasses = ["nation-diary", "nation-apple", "nation-lilith", "nation-cloud", "nation-pigeon", "nation-north", "nation-wasteland"];
  const applyNation = (cls) => {
    nationClasses.forEach((c) => document.body.classList.remove(c));
    if (cls) document.body.classList.add(cls);
    document.querySelectorAll(".nation-dot").forEach((d) => d.classList.toggle("active", d.dataset.nation === cls));
    localStorage.setItem("nstt_nation", cls || "");
  };
  $("nationGrid").addEventListener("click", (e) => {
    const d = e.target.closest(".nation-dot");
    if (d) applyNation(d.dataset.nation);
  });
  applyNation(localStorage.getItem("nstt_nation") || "");

  // Dark Mode
  const setDark = (on) => {
    document.body.classList.toggle("dark", on);
    $("btnDarkToggle").textContent = on ? "☀️ Chế độ Sáng Anh Đào" : "🌙 Chế độ Đêm Tinh Tú";
    localStorage.setItem("nstt_dark", on ? "1" : "0");
  };
  $("btnDarkToggle").addEventListener("click", () => setDark(!document.body.classList.contains("dark")));
  setDark(localStorage.getItem("nstt_dark") === "1");

  // Category Chips & Stage Pickers
  $("catChips").addEventListener("click", (e) => {
    const ch = e.target.closest(".chip");
    if (!ch) return;
    document.querySelectorAll("#catChips .chip").forEach((x) => x.classList.remove("active"));
    ch.classList.add("active");
    state.activeCategory = ch.dataset.cat;
    $("txtGlobalSearch").value = "";
    populateStages();
  });
  $("txtGlobalSearch").addEventListener("input", () => {
    if (!$("view-optimizer").classList.contains("active")) switchView("optimizer");
    populateStages();
  });
  $("selChapter").addEventListener("change", populateStages);
  $("selStage").addEventListener("change", (e) => selectStage(e.target.value));

  // Skills, Pose/Da, Enemy Check, Filters
  ["selSmileLv", "selCharmLv", "selSmileCasts", "selGuildBonus"].forEach((id) => $(id).addEventListener("change", renderScorePanel));
  $("chkNoSkin").addEventListener("change", () => { renderScorePanel(); renderOutfitList(); });
  $("txtEnemyScore").addEventListener("input", updateVerdict);
  $("chkAltOwned").addEventListener("change", renderAltList);

  $("outfitFilterGroup").addEventListener("click", (e) => {
    const b = e.target.closest(".seg");
    if (!b) return;
    document.querySelectorAll("#outfitFilterGroup .seg").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    state.outfitFilter = b.dataset.f;
    renderOutfitList();
  });

  // Accessory Optimizer
  $("btnOptAcc").addEventListener("click", () => {
    const core = state.outfit.filter((s) => CORE_SLOTS.has(s.slot));
    const accs = state.outfit.filter((s) => !CORE_SLOTS.has(s.slot)).sort((a, b) => b.score - a.score);
    const sumMain = core.reduce((s, x) => s + x.score, 0);
    const orig = Math.round(sumMain + accs.reduce((s, x) => s + x.score, 0) * accPenaltyMult(accs.length));
    let bestK = accs.length, bestTot = orig, run = 0;
    for (let k = 1; k <= accs.length; k++) {
      run += accs[k - 1].score;
      const tot = Math.round(sumMain + run * accPenaltyMult(k));
      if (tot > bestTot) { bestTot = tot; bestK = k; }
    }
    if (bestK < accs.length && bestTot > orig) {
      state.outfit = [...core, ...accs.slice(0, bestK)];
      renderScorePanel(); renderOutfitList();
      showToast(`🔥 Đã bỏ ${accs.length - bestK} PK yếu → +${fmt(bestTot - orig)}đ!`);
    } else {
      showToast(`✅ Số phụ kiện (${accs.length} món · ${accPenaltyMult(accs.length).toFixed(2)}×) đã tối ưu!`);
    }
  });

  // Custom Weights
  $("btnCalcCustom").addEventListener("click", () => {
    const w = new Array(10).fill(0);
    for (let i = 0; i < 5; i++) {
      const idx = Number($(`cwPair${i}`).value);
      const val = Number($(`cwVal${i}`).value || 0);
      if (val > 0) w[idx] = val;
    }
    state.currentWeights = w;
    $("lblStageEyebrow").textContent = "🎚️ NIKKICALC · TỰ NHẬP TRỌNG SỐ";
    $("lblStageTitle").textContent = "Ải Tùy Chỉnh (Custom Stage)";
    switchView("optimizer");
    runOptimization();
    showToast("✨ Đã tính xong bộ đồ cho Ải Tự Nhập!");
  });

  // Copy Report & Arena 17
  $("btnCopyReport").addEventListener("click", () => {
    const sim = state.lastSim;
    const txt = [
      `=== 👗 ${$("lblStageTitle").textContent} ===`,
      `📊 Điểm Gốc: ${fmt(sim.baseScore)} | Sàn: ${fmt(sim.minScore)} | 🔥 MAX Skill: ${fmt(sim.maxScore)}`,
      `🎯 ${sim.timingGuide}`,
      sim.poseAdvice,
      "----------------------------------------",
      ...state.outfit.map((s) => `[${s.slotVn}] ${s.name} (#${s.id} · ${s.rarity}★ · +${fmt(s.score)})`)
    ].join("\n");
    navigator.clipboard.writeText(txt);
    showToast("📋 Đã copy báo cáo + toàn bộ bộ đồ!");
  });
  $("btnCopyArena17").addEventListener("click", () => {
    if (window._arena17Report) { navigator.clipboard.writeText(window._arena17Report); showToast("📋 Đã copy bảng điểm 17 chủ đề Khu Thi Đấu!"); }
  });

  // Browse Wardrobe
  $("txtBrowseSearch").addEventListener("input", renderBrowseGallery);
  $("selBrowseCat").addEventListener("change", renderBrowseGallery);
  $("chkBrowseOwned").addEventListener("change", renderBrowseGallery);

  // Save Outfit to Nikki Diary
  $("btnSaveOutfitDiary").addEventListener("click", () => {
    const d = loadDiaryState();
    const sim = state.lastSim || { baseScore: 0, maxScore: 0 };
    const title = $("lblStageTitle").textContent;
    d.savedOutfits.unshift({ id: Date.now(), title, base: sim.baseScore, max: sim.maxScore, count: state.outfit.length, weights: [...state.currentWeights] });
    d.savedOutfits = d.savedOutfits.slice(0, 30);
    saveDiaryState(d);
    showToast(`⭐ Đã lưu "${title}" vào Sổ của tôi!`);
  });

  // Diary Diamond Planner & Daily Checklist events
  const syncDiaryInputs = () => {
    const d = loadDiaryState();
    d.diamonds = Math.max(0, Number($("txtMyDiamonds").value || 0));
    d.daily65 = $("chkDaily65").checked;
    d.monthly60 = $("chkMonthly60").checked;
    d.share15 = $("chkShare15").checked;
    saveDiaryState(d);
    renderDiaryView();
  };
  ["txtMyDiamonds", "chkDaily65", "chkMonthly60", "chkShare15"].forEach((id) => $(id).addEventListener("change", syncDiaryInputs));
  $("btnJumpAddEvent").addEventListener("click", () => {
    switchView("diary");
    $("txtEventName").focus();
  });
  if ($("txtEventEnd")) $("txtEventEnd").value = defaultFutureIso(7);

  $("btnAddEventGoal").addEventListener("click", () => {
    const nm = $("txtEventName").value.trim() || "Sự kiện mới";
    const cost = Math.max(0, Number($("txtEventCost").value || 0));
    const endAt = $("txtEventEnd").value || defaultFutureIso(7);
    const d = loadDiaryState();
    d.goals.unshift({ id: Date.now(), name: nm, cost, endAt });
    saveDiaryState(d);
    $("txtEventName").value = "";
    renderDiaryView();
    tickLiveCountdowns();
    showToast(`⏳ Đã bật đếm ngược cho "${nm}"!`);
  });
  tickLiveCountdowns();
  setInterval(tickLiveCountdowns, 1000);
  $("btnResetDaily").addEventListener("click", () => {
    const d = loadDiaryState(); d.dailyDone = []; saveDiaryState(d); renderDiaryView();
  });

  // Export Wardrobe JSON
  $("btnExportWardrobe").addEventListener("click", () => {
    const ids = state.ownedIds ? [...state.ownedIds] : [];
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), count: ids.length, ownedIds: ids }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nstt_wardrobe_${ids.length}.json`;
    a.click();
    showToast(`💾 Đã xuất tủ đồ (${fmt(ids.length)} món)!`);
  });

  // Restore saved wardrobe from localStorage on startup
  try {
    const savedIds = JSON.parse(localStorage.getItem("nstt_owned_ids") || "null");
    if (Array.isArray(savedIds) && savedIds.length > 0) {
      state.ownedIds = new Set(savedIds);
      state.wardrobeName = localStorage.getItem("nstt_wardrobe_name") || `${savedIds.length} món`;
      updateWardrobeLabels();
    }
  } catch {}

// Exact 1:1 port of NSTT clothes_date Base64 + RC4("ELPSsYasdaKONGROO") decoder + JSON/text fallback
function decryptClothesDateText(rawText) {
  const ids = new Set();
  const trimmed = (rawText || "").trim();
  if (!trimmed) return ids;

  // 1) Try JSON export format first ({ ownedIds: [...] } or [...])
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.ownedIds) ? parsed.ownedIds : []);
      for (const x of arr) { const n = Number(x); if (n > 0) ids.add(n); }
      if (ids.size >= 5) return ids;
    } catch {}
  }

  // 2) Authentic NSTT clothes_date: Base64 -> RC4("ELPSsYasdaKONGROO") -> regex \[(\d+)\]
  try {
    const cleanB64 = trimmed.replace(/\s+/g, "");
    const binStr = atob(cleanB64);
    const data = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) data[i] = binStr.charCodeAt(i);

    const keyStr = "ELPSsYasdaKONGROO";
    const s = new Uint8Array(256);
    for (let i = 0; i < 256; i++) s[i] = i;
    let j = 0;
    for (let i = 0; i < 256; i++) {
      j = (j + s[i] + keyStr.charCodeAt(i % keyStr.length)) & 255;
      const tmp = s[i]; s[i] = s[j]; s[j] = tmp;
    }
    let ii = 0, jj = 0;
    const dec = new Uint8Array(data.length);
    for (let k = 0; k < data.length; k++) {
      ii = (ii + 1) & 255;
      jj = (jj + s[ii]) & 255;
      const tmp = s[ii]; s[ii] = s[jj]; s[jj] = tmp;
      dec[k] = data[k] ^ s[(s[ii] + s[jj]) & 255];
    }
    const decoded = new TextDecoder("latin1").decode(dec);
    const matches = decoded.matchAll(/\[(\d+)\]/g);
    for (const m of matches) {
      const n = Number(m[1]);
      if (n > 0) ids.add(n);
    }
    if (ids.size >= 5) return ids;
  } catch (err) {
    console.warn("RC4 clothes_date decode fallback:", err);
  }

  // 3) Plain text IDs fallback
  for (const m of (trimmed.match(/\b\d{4,6}\b/g) || [])) {
    const n = Number(m);
    if (n >= 1000 && n <= 999999) ids.add(n);
  }
  return ids;
}

  // Upload clothes_date (supports encrypted NSTT clothes_date* AND exported JSON!)
  $("fileClothesDate").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const rawText = await file.text();
    const ids = decryptClothesDateText(rawText);
    e.target.value = "";
    if (ids.size < 5) {
      showToast("⚠️ Không giải mã được file! Hãy chọn đúng file clothes_date từ game hoặc JSON.");
      return;
    }
    state.ownedIds = ids;
    state.wardrobeName = `${file.name} (${fmt(ids.size)} món)`;
    saveOwnedToStorage();
    updateWardrobeLabels();
    runOptimization();
    showToast(`✅ Giải mã thành công ${file.name} (${fmt(ids.size)} món đồ)!`);
  });
  $("btnClearWardrobe").addEventListener("click", () => {
    state.ownedIds = null; state.wardrobeName = "";
    saveOwnedToStorage();
    updateWardrobeLabels();
    runOptimization();
    showToast("🏆 Đã quay lại chế độ Full Đồ Top 1 Server!");
  });
}

async function boot() {
  initUI();
  try {
    const [stRes, itRes] = await Promise.all([
      fetch("data/stages_vn.json").then((r) => r.json()),
      fetch("data/items_vn.json").then((r) => r.json())
    ]);
    for (const vol of stRes.volumes || []) {
      const cat = mapCategoryName(vol.name);
      for (const ch of vol.chapters || []) {
        const chNum = String(ch.chapter_num || ""), chName = String(ch.name || "").trim();
        const chLbl = chName && chName !== chNum ? (chNum ? `Ch.${chNum} — ${chName}` : chName) : (chNum ? `Chặng ${chNum}` : "Chung");
        for (const st of ch.stages || []) {
          const display = `[${chLbl}] ${st.stage_num || ""} — ${st.name || ""}`.replace(/\s+/g, " ").trim();
          state.stages.push({
            id: String(st.id), stageNum: String(st.stage_num || ""), name: String(st.name || ""),
            category: cat, chapter: chLbl, display,
            searchKey: `${cat} ${display} ${st.id}`.toLowerCase(),
            weights: stageAttrsToArray(st.attributes)
          });
        }
      }
    }
    for (const row of itRes) {
      const meta = getSlotMeta(row[2], row[3]);
      const it = {
        id: row[0], name: row[1], subtypeId: row[2], typeId: row[3], rarity: row[4],
        grades: row.slice(5, 15), slot: meta.slot, cat: meta.cat, slotVn: meta.vn, slotW: meta.w
      };
      state.items.push(it);
      if (!state.itemsBySlot.has(it.slot)) state.itemsBySlot.set(it.slot, []);
      state.itemsBySlot.get(it.slot).push(it);
    }
    $("lblSidebarStats").textContent = `${fmt(state.stages.length)} ải VN · ${fmt(state.items.length)} món Top`;
    populateStages();
  } catch (err) {
    console.error(err);
    showToast("⚠️ Lỗi nạp dữ liệu JSON!");
  }
}

boot();
