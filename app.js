/* ==========================================================================
   NGÔI SAO THỜI TRANG • PHÒNG THAY ĐỒ (v5 — Gọn Nhóm Mục · Chuẩn Game NSTT)
   ========================================================================== */

const ATTRS = [
  { key: "gorgeous", vn: "Quý Phái",     color: "#FFFFFF", textColor: "#C48A34", bg: "#EEB464" },
  { key: "simple",   vn: "Đơn Giản",     color: "#546C80", textColor: "#546C80", bg: "#E3EBF0" },
  { key: "elegant",  vn: "Thanh Lịch",   color: "#8878B5", textColor: "#8878B5", bg: "#F5F3FF" },
  { key: "lively",   vn: "Năng Động",    color: "#C4861C", textColor: "#C4861C", bg: "#FFE683" },
  { key: "mature",   vn: "Trưởng Thành", color: "#FFFFFF", textColor: "#D65E6E", bg: "#E87584" },
  { key: "cute",     vn: "Dễ Thương",    color: "#DB787E", textColor: "#DB787E", bg: "#FFE4E0" },
  { key: "sexy",     vn: "Gợi Cảm",      color: "#FFFFFF", textColor: "#857BA8", bg: "#AEA7CD" },
  { key: "pure",     vn: "Trong Sáng",   color: "#5C9E62", textColor: "#5C9E62", bg: "#EDF9E8" },
  { key: "warm",     vn: "Giữ Ấm",       color: "#A85E32", textColor: "#A85E32", bg: "#FAD4B8" },
  { key: "cool",     vn: "Mát Mẻ",       color: "#3A8A96", textColor: "#3A8A96", bg: "#D2F3F7" }
];

/* Bảng hạng — đã hiệu chuẩn với bảng điểm gốc thật của game (xem engine.js).
   Chỉ hạng C bị định giá thấp trước đây (817 → 1048, chuẩn thật 0.5018). */
const GRADE_VAL = { SSS: 3200, SS: 2612, S: 2089, A: 1690, B: 1309, C: 1048 };
const SMILE_PCT = [0, 0.15, 0.17, 0.19, 0.20, 0.22, 0.24, 0.25, 0.26, 0.27];
const CHARM_PCT = [0, 0.24, 0.26, 0.28, 0.30, 0.32, 0.34, 0.36, 0.38, 0.40];
const CORE_SLOTS = new Set(["hair", "dress", "coat", "top", "bottom", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"]);

const SLOT_META = {
  /* w đã hiệu chuẩn theo tỉ lệ trọng số nhóm đồ THẬT của game (饰品 = 0.20).
     Sửa lớn: makeup 0.13→0.100 (đang cao hơn thật 29.5%), spirit 0.31→0.199 (+56%). */
  hair_hair:                     { slot: "hair",          cat: "hair",      grp: "TRANG PHỤC CHÍNH", vn: "Tóc",         w: 0.513 },
  dress_dress:                   { slot: "dress",         cat: "dress",     grp: "TRANG PHỤC CHÍNH", vn: "Đầm",         w: 2.028 },
  coat_coat:                     { slot: "coat",          cat: "coat",      grp: "TRANG PHỤC CHÍNH", vn: "Khoác",       w: 0.199 },
  top_top:                       { slot: "top",           cat: "top",       grp: "TRANG PHỤC CHÍNH", vn: "Áo",          w: 1.009 },
  bottom_bottom:                 { slot: "bottom",        cat: "bottom",    grp: "TRANG PHỤC CHÍNH", vn: "Quần",        w: 1.007 },
  hosiery_hosiery:               { slot: "hosiery",       cat: "hosiery",   grp: "TRANG PHỤC CHÍNH", vn: "Vớ",          w: 0.305 },
  hosiery_leglet:                { slot: "leglet",        cat: "hosiery",   grp: "TRANG PHỤC CHÍNH", vn: "PK Chân",     w: 0.305 },
  shoes_shoes:                   { slot: "shoes",         cat: "shoes",     grp: "TRANG PHỤC CHÍNH", vn: "Giày",        w: 0.403 },
  makeup_makeup:                 { slot: "makeup",        cat: "makeup",    grp: "MẶT & HỒN",        vn: "Mặt",         w: 0.100 },
  accessory_hair_ornament:       { slot: "hair_ornament", cat: "accessory", grp: "ĐẦU & TAI",        vn: "PK Tóc",      w: 0.20 },
  accessory_veil:                { slot: "veil",          cat: "accessory", grp: "ĐẦU & TAI",        vn: "Khăn Trùm",   w: 0.20 },
  accessory_hairpin:             { slot: "hairpin",       cat: "accessory", grp: "ĐẦU & TAI",        vn: "Kẹp Tóc",     w: 0.20 },
  accessory_ear:                 { slot: "ear",           cat: "accessory", grp: "ĐẦU & TAI",        vn: "Tai",         w: 0.20 },
  accessory_earring:             { slot: "earring",       cat: "accessory", grp: "ĐẦU & TAI",        vn: "Hoa Tai",     w: 0.20 },
  accessory_earrings:            { slot: "earring",       cat: "accessory", grp: "ĐẦU & TAI",        vn: "Hoa Tai",     w: 0.20 },
  accessory_scarf:               { slot: "scarf",         cat: "accessory", grp: "CỔ & TAY",         vn: "Khăn Choàng", w: 0.20 },
  accessory_necklace:            { slot: "necklace",      cat: "accessory", grp: "CỔ & TAY",         vn: "Dây Chuyền",  w: 0.20 },
  accessory_right_hand_ornament: { slot: "right_hand",    cat: "accessory", grp: "CỔ & TAY",         vn: "Vòng Phải",   w: 0.20 },
  accessory_left_hand_ornament:  { slot: "left_hand",     cat: "accessory", grp: "CỔ & TAY",         vn: "Vòng Trái",   w: 0.20 },
  accessory_gloves:              { slot: "gloves",        cat: "accessory", grp: "CỔ & TAY",         vn: "Găng Tay",    w: 0.20 },
  accessory_right_handheld:      { slot: "right_holding", cat: "accessory", grp: "CẦM TAY & LƯNG",   vn: "Cầm Phải",    w: 0.20 },
  accessory_left_handheld:       { slot: "left_holding",  cat: "accessory", grp: "CẦM TAY & LƯNG",   vn: "Cầm Trái",    w: 0.20 },
  accessory_both_handheld:       { slot: "both_holding",  cat: "accessory", grp: "CẦM TAY & LƯNG",   vn: "Cầm 2 Tay",   w: 0.20 },
  accessory_waist_decoration:    { slot: "waist",         cat: "accessory", grp: "CẦM TAY & LƯNG",   vn: "Dây Lưng",    w: 0.20 },
  accessory_face:                { slot: "face",          cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Mặt Nạ",      w: 0.20 },
  accessory_brooch:              { slot: "brooch",        cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Cài Áo",      w: 0.20 },
  accessory_tattoo:              { slot: "tattoo",        cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Hình Xăm",    w: 0.20 },
  accessory_wing:                { slot: "wing",          cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Cánh",        w: 0.20 },
  accessory_wings:               { slot: "wing",          cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Cánh",        w: 0.20 },
  accessory_tail:                { slot: "tail",          cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Đuôi",        w: 0.20 },
  accessory_foreground:          { slot: "foreground",    cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Tiền Cảnh",   w: 0.20 },
  accessory_background:          { slot: "background",    cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Hậu Cảnh",    w: 0.20 },
  accessory_head_ornament:       { slot: "head_ornament", cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Đỉnh Đầu",    w: 0.20 },
  accessory_ground:              { slot: "ground",        cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Mặt Đất",     w: 0.20 },
  accessory_skin:                { slot: "skin",          cat: "accessory", grp: "ĐẶC BIỆT & CẢNH",  vn: "Da",          w: 0.20 },
  soul_soul:                     { slot: "dreamweaver",   cat: "spirit",    grp: "MẶT & HỒN",        vn: "Hồn Đom Đóm", w: 0.199 }
};

/* Thứ tự 33 ô trang phục CHUẨN HỆT TRONG GAME NSTT:
   Tóc → Đầm → Khoác → Áo → Quần → PK Chân → Vớ → Giày → Phụ Kiện (Đầu·Tai·Cổ·Tay·Cầm·Lưng·Đặc Biệt) → Mặt → Hồn */
const GAME_SLOT_LIST = [
  "hair", "dress", "coat", "top", "bottom", "leglet", "hosiery", "shoes",
  "hair_ornament", "veil", "hairpin", "ear", "earring",
  "scarf", "necklace", "right_hand", "left_hand", "gloves",
  "right_holding", "left_holding", "both_holding", "waist",
  "face", "brooch", "tattoo", "wing", "tail", "foreground", "background", "head_ornament", "ground", "skin",
  "makeup", "dreamweaver"
];
const GAME_SLOT_RANK = new Map(GAME_SLOT_LIST.map((s, i) => [s, i]));
function sortInGameOrder(list) {
  return list.slice().sort((a, b) => (GAME_SLOT_RANK.get(a.slot) ?? 99) - (GAME_SLOT_RANK.get(b.slot) ?? 99));
}

/* Engine = bộ não tính điểm & tối ưu chính xác (engine.js nạp trước app.js) */
const Engine = globalThis.NSTTEngine;

const state = {
  server: localStorage.getItem("nstt_server") || "vn",
  stagesByServer: {}, namesCn: null, namesEn: null, descTop: null, topScoring: null, suitsList: null, suitsMode: false, activeSuitFilter: null, stageBlacklist: {}, officialRankings: {},
  stages: [], items: [], itemsBySlot: new Map(), engineIndex: null,
  ownedIds: null, wardrobeName: "",
  activeCategory: "⚔️ Đấu Hội",
  currentStage: null, currentWeights: [0, 30, 35, 0, 0, 10, 0, 25, 10, 0],
  outfit: [], rankingsBySlot: new Map(),
  selectedItem: null, activeWTab: "outfit", activeCatRibbon: "all", lastSim: null
};

const SERVER_CFG = {
  vn: { label: "🇻🇳 Server VN (NSTT)",        lang: "vi", resetUtcOffset: 7,  resetHour: 5, tzLabel: "Giờ VN (UTC+7)" },
  cn: { label: "🇨🇳 Server Trung (奇迹暖暖)", lang: "zh", resetUtcOffset: 8,  resetHour: 5, tzLabel: "Giờ Bắc Kinh (UTC+8)" },
  en: { label: "🇺🇸 Server Anh (Love Nikki)", lang: "en", resetUtcOffset: -8, resetHour: 5, tzLabel: "Server Time (UTC-8)" }
};

const ARENA_EN_MAP = {
  "Chuyện Ngày Hè": "Summer Story", "Thành Thiếu Nữ": "Cloud Lady", "Tiệc Ven Biển": "Beach Party",
  "Ngôi Sao Văn Phòng": "Office Star", "Đẹp Thanh Tú": "The Queen's Grace", "Đẹp Tuyệt Trần": "Golden Odeum",
  "Xuân Du Ngoạn": "Spring Outing", "Hội Ngộ Giáng Sinh": "Christmas Reunion", "Phiên Dịch Tập Sự": "Intern Translator",
  "Thiếu Nữ Trưởng Thành": "A Growing Lady", "Vũ Hội Hoàng Cung": "Imperial Ball", "Mùa Xuân Ở Đâu": "Where is Spring",
  "Ngọn Lửa Mùa Đông": "Fire in the Winter", "Thể Thao Năng Động": "Ongoing Sports", "Nữ Sĩ Lãng Mạn": "Cloudy Player",
  "Buổi Chiều Vàng": "Golden Afternoon", "Sắc Màu Mùa Hè": "Summer Color"
};

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n || 0).toLocaleString("vi-VN");
/* esc: thoát ký tự HTML khi chèn tên món vào innerHTML (tránh vỡ thẻ/vỡ layout) */
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
function debounce(fn, ms = 90) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }

/* ── SAO CHÉP (clipboard) ─────────────────────────────────────────────────
   navigator.clipboard chỉ chạy trên https/localhost. Nếu mở file:// thì tự
   fallback sang textarea + execCommand để nút 📋 luôn hoạt động. */
function copyText(text, label = "nội dung") {
  const t = String(text == null ? "" : text);
  const ok = () => showToast(`📋 Đã copy ${label}: ${t.length > 46 ? t.slice(0, 46) + "…" : t}`);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).then(ok).catch(() => legacyCopy(t, ok));
  } else legacyCopy(t, ok);
}
function legacyCopy(t, done) {
  try {
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.top = "-9999px";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done();
  } catch { showToast("⚠️ Trình duyệt chặn copy — hãy bôi đen rồi Ctrl+C"); }
}
/* Gắn lên window để dùng được trong inline onclick của HTML */
window.copyText = copyText;
window.nsttCopyReport = () => copyText(window._lastReportText || "", "báo cáo");
/* Nút 📋 mini: KHÔNG nhúng chuỗi vào onclick (dễ vỡ dấu nháy).
   Thay vào đó ghi chuỗi đã mã hoá HTML vào data-copy, rồi 1 listener duy nhất
   trên document đọc dataset.copy → copyText(). An toàn với mọi ký tự. */
function copyBtn(text, title = "Sao chép") {
  const t = String(text == null ? "" : text).replace(/[\r\n]+/g, " ");
  return `<button class="mini-copy" type="button" data-copy="${esc(t)}" title="${esc(title)}">📋</button>`;
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest && e.target.closest(".mini-copy[data-copy]");
  if (!btn) return;
  e.preventDefault(); e.stopPropagation();
  copyText(btn.dataset.copy, "tên");
}, true);
function animateScore(el, target, suffix = "") {
  if (!el) return;
  const to = Math.round(target || 0);
  const from = Number(el.dataset.numVal ?? to);
  el.dataset.numVal = String(to);
  if (from === to || Math.abs(to - from) < 2) { el.textContent = fmt(to) + suffix; return; }
  const start = performance.now(), dur = 240;
  cancelAnimationFrame(el._raf);
  const step = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from) * eased) + suffix;
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}
const iconUrl = (id) => `https://hoaithaoo.github.io/annie-nikki.homes-items/items-icon/${id}.png`;
const fullUrl = (id) => `https://hoaithaoo.github.io/annie-nikki.homes-items/items/${id}_full.png`;
const FALLBACK_SVG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#fce8f1"/><path d="M24 14l8 5 8-5 4 10-6 7 12 21H14l12-21-6-7 4-10z" fill="none" stroke="#ee6c97" stroke-width="3" stroke-linejoin="round"/></svg>');

window.__nsttImgErr = (img, id, isFull) => {
  const step = Number(img.dataset.fb || 0);
  const suitImg = state.itemToSuitImg?.get(Number(id)) || "";
  const chain = isFull
    ? [iconUrl(id), ...(suitImg ? [suitImg] : []), FALLBACK_SVG]
    : [fullUrl(id), ...(suitImg ? [suitImg] : []), FALLBACK_SVG];
  if (step < chain.length) {
    img.dataset.fb = String(step + 1);
    img.src = chain[step];
  } else {
    img.onerror = null;
  }
};

const I18N = {
  vi: {
    attrs: ["Quý Phái","Đơn Giản","Thanh Lịch","Năng Động","Trưởng Thành","Dễ Thương","Gợi Cảm","Trong Sáng","Giữ Ấm","Mát Mẻ"],
    nav: { home:"Trang Chủ", dressing:"Phối Đồ", skills:"Kỹ Năng", custom:"Tự Nhập", arena17:"Bảng Điểm", events:"Sự Kiện", wardrobe:"Tủ Đồ", compare:"So Sánh", weblinks:"Kho Web" },
    cats: { all:"Tất cả", hair:"Tóc", dress:"Đầm", coat:"Khoác", top:"Áo", bottom:"Quần", hosiery:"Vớ", shoes:"Giày", accessory:"T.sức", makeup:"Mặt", spirit:"Hồn" },
    tabs: { outfit:"Mặc", alts:"Đổi", suits:"Bộ", search:"Tìm" },
    btns: { bg:"Nền", opt:"Tối ưu", clear:"Xóa", skills:"Kỹ năng ▸", base:"Gốc", searchStage:"Tìm ải...", searchItem:"Tìm đồ..." }
  },
  en: {
    attrs: ["Gorgeous","Simple","Elegant","Lively","Mature","Cute","Sexy","Pure","Warm","Cool"],
    nav: { home:"Home", dressing:"Dress Up", skills:"Skills", custom:"Custom", arena17:"17 Arena", events:"Events", wardrobe:"Wardrobe", compare:"Compare" },
    cats: { all:"All", hair:"Hair", dress:"Dress", coat:"Coat", top:"Top", bottom:"Bottom", hosiery:"Hosiery", shoes:"Shoes", accessory:"Acc", makeup:"Makeup", spirit:"Spirit" },
    tabs: { outfit:"Worn", alts:"Top 20", suits:"✨ Suits", search:"🔍 Search" },
    btns: { bg:"🖼️ BG", opt:"✨ Best", clear:"🧹 Clear", skills:"Skills & Skin ▸", base:"Base Score", searchStage:"Search 3,044 stages...", searchItem:"Search item or suit name..." }
  },
  zh: {
    attrs: ["华丽","简约","优雅","活泼","成熟","可爱","性感","清纯","保暖","清凉"],
    nav: { home:"主页", dressing:"换装", skills:"技能", custom:"自定义", arena17:"搭配赛", events:"活动", wardrobe:"衣柜", compare:"对比" },
    cats: { all:"全部", hair:"发型", dress:"连衣裙", coat:"外套", top:"上衣", bottom:"下装", hosiery:"袜子", shoes:"鞋子", accessory:"饰品", makeup:"妆容", spirit:"萤光" },
    tabs: { outfit:"已穿", alts:"替换", suits:"✨ 套装", search:"🔍 搜索" },
    btns: { bg:"🖼️ 换背景", opt:"✨ 最优", clear:"🧹 卸下", skills:"技能与肤色 ▸", base:"基础分", searchStage:"搜索 3,044 关卡...", searchItem:"输入服装或套装名称..." }
  }
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.vi;
  state.lang = lang;
  localStorage.setItem("nstt_lang", lang);
  ATTRS.forEach((a, i) => { a.vn = dict.attrs[i]; });
  document.querySelectorAll(".gt-nav .nav-item").forEach((b) => { if (dict.nav[b.dataset.view]) b.textContent = dict.nav[b.dataset.view]; });
  document.querySelectorAll("#catRibbon .r-cat").forEach((b) => { const em = b.querySelector("em"); if (em && dict.cats[b.dataset.cat]) em.textContent = dict.cats[b.dataset.cat]; });
  if ($("tabBtnOutfit")) $("tabBtnOutfit").innerHTML = `${dict.tabs.outfit} (<span id="cntOutfit">${state.outfit.length}</span>)`;
  if ($("tabBtnAlts")) $("tabBtnAlts").textContent = dict.tabs.alts;
  if ($("tabBtnSuits")) $("tabBtnSuits").textContent = dict.tabs.suits;
  if ($("tabBtnSearch")) $("tabBtnSearch").textContent = dict.tabs.search;
  const setSpan = (id, txt) => { const s = $(id)?.querySelector("span"); if (s) s.textContent = txt; else if ($(id)) $(id).textContent = txt; };
  setSpan("btnCycleBg", lang === "en" ? "BG" : lang === "zh" ? "背景" : "Nền");
  setSpan("btnEquipOptimal", lang === "en" ? "Best" : lang === "zh" ? "最优" : "Gợi ý");
  setSpan("btnUnequipAll", lang === "en" ? "Clear" : lang === "zh" ? "卸下" : "Xóa");
  setSpan("btnFloatSearch", lang === "en" ? "Find" : lang === "zh" ? "搜索" : "Tìm");
  setSpan("btnFloatSuits", lang === "en" ? "Suit" : lang === "zh" ? "套装" : "Bộ");
  if ($("btnGoSkills")) $("btnGoSkills").textContent = dict.btns.skills;
  if ($("txtGlobalSearch")) $("txtGlobalSearch").placeholder = dict.btns.searchStage;
  if ($("txtIngameItemSearch")) $("txtIngameItemSearch").placeholder = dict.btns.searchItem;
  const poles = document.querySelectorAll(".nc-slider-row");
  poles.forEach((row, i) => {
    const l = row.querySelector(".nc-pole.left"), r = row.querySelector(".nc-pole.right");
    if (l) l.textContent = dict.attrs[i * 2];
    if (r) r.textContent = dict.attrs[i * 2 + 1];
  });
  const stylePills = document.querySelectorAll("#ingameStylePills .igs-pill");
  stylePills.forEach((btn, i) => { if (dict.attrs[i]) btn.textContent = dict.attrs[i]; });
  document.querySelectorAll("#langPickerBtns button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  if (state.stages.length) {
    renderGems(state.currentWeights);
    renderScores();
    if (state.selectedItem) showPreview(state.selectedItem);
  }
}

function showToast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(showToast._tm); showToast._tm = setTimeout(() => t.classList.add("hidden"), 2600);
}

function getSlotMeta(sub, tp) {
  const s = (sub || "").toLowerCase();
  if (SLOT_META[s]) return SLOT_META[s];
  const t = (tp || "").toLowerCase();
  if (t.includes("spirit") || t.includes("soul") || s.includes("soul")) return { slot: "dreamweaver", cat: "spirit", grp: "MẶT & HỒN", vn: "Hồn Đom Đóm", w: 0.199 };
  return { slot: s.replace(/^accessory_/, "") || "hair_ornament", cat: "accessory", grp: "ĐẶC BIỆT & CẢNH", vn: "Trang Sức", w: 0.20 };
}

/* Phạt phụ kiện chuẩn APK game NSTT / NikkiCalc (bảng phi tuyến 17 mức thật, sàn 40% từ 16 PK). */
const ACC_RATIO = [1, 1, 1, 1, 0.95, 0.90, 0.825, 0.75, 0.70, 0.65, 0.60, 0.55, 0.51, 0.47, 0.45, 0.425, 0.40];
function accPenaltyMult(n) { return n < ACC_RATIO.length ? ACC_RATIO[n] : 0.40; }

function mapCategoryName(vName, srv = state.server, volId = "") {
  const id = String(volId || "").toLowerCase();
  const v = (vName || "").trim();
  if (srv === "cn") {
    if (id === "coop" || (v.includes("联盟") && v.includes("搭配"))) return "⚔️ 联盟搭配战";
    if (id === "arena" || v.includes("竞技场")) return "🏆 搭配竞技场";
    if (id === "association" || v.includes("联盟")) return "🤝 搭配师联盟";
    if (id === "1" || v.includes("卷1") || v.includes("第一卷")) return "📖 第一卷";
    if (id === "2" || v.includes("卷2") || v.includes("第二卷")) return "📖 第二卷";
    if (id === "3" || v.includes("卷3") || v.includes("第三卷")) return "📖 第三卷";
    if (id === "designer" || v.includes("织梦")) return "✨ 织梦人学会";
    if (id === "activity") return "🎪 活动关卡";
    if (id === "three_choice") return "🎯 三选一";
    if (id === "palace") return "🏯 故宫2.0";
    return v ? `🎪 ${v}` : "🎪 活动及其他";
  }
  if (srv === "en") {
    if (id === "coop" || v.startsWith("Đấu Hội")) return "⚔️ Stylist Contest";
    if (id === "arena" || v.startsWith("Khu Thi Đấu")) return "🏆 Stylist Arena";
    if (id === "association" || v.startsWith("Hội Stylist")) return "🤝 Association";
    if (id === "1" || v.startsWith("Quyển 1")) return "📖 Volume 1";
    if (id === "2" || v.startsWith("Quyển 2")) return "📖 Volume 2";
    if (id === "3" || v.startsWith("Quyển 3")) return "📖 Volume 3";
    if (id === "designer" || v.startsWith("Hội Dệt Giấc Mơ")) return "✨ Dreamweaver";
    if (id === "activity") return "🎪 Events";
    if (id === "three_choice") return "🎯 3-Pick-1";
    if (id === "palace") return "🏯 Palace 2.0";
    return "🎪 Events & Other";
  }
  if (id === "coop" || v.startsWith("Đấu Hội")) return "⚔️ Đấu Hội";
  if (id === "arena" || v.startsWith("Khu Thi Đấu")) return "🏆 Khu Thi Đấu";
  if (id === "association" || v.startsWith("Hội Stylist")) return "🤝 Hội Stylist (Ủy Thác)";
  if (id === "1" || v.startsWith("Quyển 1")) return "📖 Quyển 1";
  if (id === "2" || v.startsWith("Quyển 2")) return "📖 Quyển 2";
  if (id === "3" || v.startsWith("Quyển 3")) return "📖 Quyển 3";
  if (id === "designer" || v.startsWith("Hội Dệt Giấc Mơ")) return "✨ Hội Dệt Giấc Mơ";
  if (id === "activity") return "🎪 Sự kiện";
  if (id === "three_choice") return "🎯 3 Chọn 1";
  if (id === "palace") return "🏯 Cố Cung 2.0";
  return "🎪 Sự kiện";
}

function parseStagesForServer(stRes, srv) {
  const out = [];
  for (const vol of stRes.volumes || []) {
    const cat = mapCategoryName(vol.name, srv, vol.id);
    for (const ch of vol.chapters || []) {
      const chNum = String(ch.chapter_num || ""), chName = String(ch.name || "").trim();
      const chLbl = chName && chName !== chNum ? (chNum ? `Ch.${chNum} — ${chName}` : chName) : (chNum ? `Ch.${chNum}` : "General");
      for (const st of ch.stages || []) {
        const w10 = stageAttrsToArray(st.attributes);
        if (w10.reduce((a, b) => a + b, 0) <= 0) continue;
        let sName = String(st.name || "");
        if (srv === "en" && ARENA_EN_MAP[sName]) sName = ARENA_EN_MAP[sName];
        const display = `[${chLbl}] ${st.stage_num || ""} — ${sName}`.replace(/\s+/g, " ").trim();
        const searchKey = normalizeVi(`${cat} ${display} ${st.id}`);
        out.push({ id: String(st.id), volId: String(vol.id || ""), stageNum: String(st.stage_num || ""), name: sName, category: cat, chapter: chLbl, display, searchKey, _q: searchKey, weights: w10, stageTags: st.stage_tags || null });
      }
    }
  }
  return out;
}

function stageAttrsToArray(obj) {
  const w = new Array(10).fill(0);
  if (obj) ATTRS.forEach((a, i) => { const v = Number(obj[a.key] || 0); if (v > 0) w[i] = v; });
  return w;
}

/* HẰNG SỐ QUY ĐỔI ĐIỂM: 0.0300 = 3.00 / 100  (phải GIỐNG HỆT engine.js)
   - Trọng số ải lưu dạng PHẦN TRĂM (simple=34, lively=100...) nên chia 100.
   - Đo trực tiếp trên nikkicalc.com (ải 469, 19 món khớp): K = 3.00, CV = 3.98%.
   - Trước đây dùng 0.0685 ⇒ điểm hiển thị cao hơn game thật ~2.28 lần. */
const VN_SCORE_SCALE = Engine ? Engine.VN_SCORE_SCALE : (1 / 15);

const RANKING_BUCKET_MAP = { "arena": "arena", "coop": "coop", "association": "association", "1": "vol1", "2": "vol2", "3": "vol3" };
const RANKING_INFLIGHT = new Map();

function getStageOfficialScores(st = state.currentStage) {
  if (!st) return null;
  const b = RANKING_BUCKET_MAP[st.volId];
  if (!b || !state.officialRankings?.[b]) return null;
  return state.officialRankings[b][String(st.id)] || null;
}

function getStageBlacklistSet(st = state.currentStage) {
  if (!st || !state.stageBlacklist) return null;
  const arr = state.stageBlacklist[String(st.id)];
  return (Array.isArray(arr) && arr.length) ? new Set(arr.map(Number)) : null;
}

async function ensureRankingBucket(volId) {
  const b = RANKING_BUCKET_MAP[String(volId || "")];
  if (!b) return null;
  if (state.officialRankings[b]) return state.officialRankings[b];
  if (!RANKING_INFLIGHT.has(b)) {
    RANKING_INFLIGHT.set(
      b,
      fetch(`data/rankings/${b}.json`)
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}))
        .then((data) => { state.officialRankings[b] = data; RANKING_INFLIGHT.delete(b); return data; })
    );
  }
  return RANKING_INFLIGHT.get(b);
}

/* ĐIỂM THẬT TỪNG MÓN: Engine.attrVal() trả điểm thô thật của món ở thuộc tính i
   (tra data/real_scores.json nếu có; không có thì fallback GRADE_VAL × slotW).
   Nhờ vậy 2 món cùng hạng S vẫn có thể ra 2 điểm khác nhau — đúng như game. */
const attrVal = (item, i) => (Engine && Engine.attrVal) ? Engine.attrVal(item, i)
  : (item.grades[i] ? (GRADE_VAL[item.grades[i]] || 0) * item.slotW : 0);

function scoreItem(item, w10, overrideStage = undefined) {
  const st = overrideStage !== undefined ? overrideStage : state.currentStage;
  const stageTags = st?.stageTags || null;
  const offScores = st ? getStageOfficialScores(st) : null;
  const bl = st ? getStageBlacklistSet(st) : null;
  if (Engine?.scoreItem) return Engine.scoreItem(item, w10, 1, stageTags, offScores, bl);
  let raw = 0;
  for (let i = 0; i < 10; i++) {
    if (w10[i] > 0) { const v = attrVal(item, i); if (v) raw += v * w10[i]; }
  }
  return Math.round(raw * VN_SCORE_SCALE);
}

/* ══════════════════════════════════════════════════════════════════════════
   TỐI ƯU CHÍNH XÁC (dùng engine.js) — thay thuật toán cũ lọc top-25 mỗi ô.
   Vì sao? Bộ "điểm gốc top" KHÔNG chắc là bộ cho MAX SKILL cao nhất, vì
   skill chỉ nhân vào 2 thuộc tính. engine.optimizeExact quét HẾT kho × mọi
   cặp thuộc tính × mọi số phụ kiện → tối ưu toàn cục (đã kiểm chứng 950/950
   vector bằng tools/verify-optimality.mjs).
   ══════════════════════════════════════════════════════════════════════════ */
function optimizeForWeights(w10, ownedSet = state.ownedIds, overrideStageTags = undefined, overrideStage = undefined) {
  /* An toàn: nếu engine/chỉ mục chưa nạp (vd. gọi quá sớm) thì trả bộ rỗng */
  if (!Engine || !state.engineIndex) return { slots: [], rankings: new Map(), skillMeta: null };
  const noSkin = $("chkNoSkin") ? $("chkNoSkin").checked : false;
  const optForSkill = $("chkOptSkill") ? $("chkOptSkill").checked : false;
  const guildPct = Number($("selGuildBonus")?.value || 0);
  let ownedIds = ownedSet || null;
  if (state.bannedIds?.size > 0) {
    if (ownedIds) {
      ownedIds = new Set([...ownedIds].filter((id) => !state.bannedIds.has(Number(id))));
    } else {
      ownedIds = new Set(state.items.filter((x) => !state.bannedIds.has(Number(x.id))).map((x) => x.id));
    }
  }

  const refSt = overrideStage !== undefined ? overrideStage : state.currentStage;
  const stageTags = overrideStageTags !== undefined ? overrideStageTags : (refSt?.stageTags || null);
  const officialScores = refSt ? getStageOfficialScores(refSt) : null;
  const blacklist = refSt ? getStageBlacklistSet(refSt) : null;
  const lockedBySlot = (overrideStage === undefined && state.lockedSlots?.size > 0) ? state.lockedSlots : null;
  /* 1) Bộ "điểm gốc top" (skills tắt) — 100% khớp Annie Nikki & Game */
  const baseRes = Engine.optimizeExact(state.engineIndex, w10, { noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, lockedBySlot, smilePct: 0, charmPct: 0, casts: 1 });
  const baseChosen = baseRes ? baseRes.outfit : [];
  const baseSim = computeTotals(baseChosen, w10, noSkin, stageTags, refSt);
  /* Xếp hạng "món thay thế" cho chế độ Điểm Gốc (skill tắt) */
  const baseRankings = Engine.buildSlotRankings(state.engineIndex, w10, {
    noSkin, ownedIds, stageTags, officialScores, blacklist, smilePct: 0, charmPct: 0, casts: 1,
    k1: baseRes ? baseRes.k1 : -1, k2: baseRes ? baseRes.k2 : -1
  });
  const emptyMeta = {
    origBase: baseSim.baseScore, origMax: baseSim.maxScore, newMax: baseSim.maxScore, delta: 0,
    swappedSlots: new Set(), swappedDetails: [],
    target1Vn: baseSim.breakdown[0]?.vn || "", target2Vn: baseSim.breakdown[1]?.vn || ""
  };
  if (!optForSkill) return { slots: baseChosen, rankings: baseRankings, skillMeta: emptyMeta };

  /* 2) Bộ tối ưu THEO SKILL — đọc mức kỹ năng đang chọn trên UI */
  const sLv = Number($("selSmileLv")?.value || 9);
  const cLv = Number($("selCharmLv")?.value || 9);
  const sCasts = Number($("selSmileCasts")?.value || 2);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;
  if ((1 + cPct) * (1 + sPct) - 1 <= 0) return { slots: baseChosen, rankings: baseRankings, skillMeta: emptyMeta };

  const pin1 = Number($("selSkillAttr1")?.value ?? -1);
  const pin2 = Number($("selSkillAttr2")?.value ?? -1);
  const res = Engine.optimizeExact(state.engineIndex, w10, {
    noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, lockedBySlot, smilePct: sPct, charmPct: cPct, casts: sCasts,
    pinAttr1: pin1, pinAttr2: pin2
  });
  if (!res) return { slots: baseChosen, rankings: baseRankings, skillMeta: emptyMeta };

  /* 3) Dọn sai số làm tròn (đổi 1 món tới khi hết cải thiện) */
  const polished = Engine.polishExact(state.engineIndex, w10, {
    noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, lockedBySlot, smilePct: sPct, charmPct: cPct, casts: sCasts
  }, res);
  const bestSlots = polished.outfit;
  const bestSim = computeTotals(bestSlots, w10, noSkin, stageTags, refSt);

  /* 4) Ghi lại những món đã đổi so với bộ gốc (để UI tô sáng) */
  const baseMap = new Map(baseChosen.map((x) => [x.slot, x]));
  const swappedSlots = new Set();
  const swappedDetails = [];
  for (const it of bestSlots) {
    const old = baseMap.get(it.slot);
    if (!old) { swappedSlots.add(it.slot); swappedDetails.push(`+${it.slotVn}: ${it.name}`); }
    else if (old.id !== it.id) { swappedSlots.add(it.slot); swappedDetails.push(`${it.slotVn}: ${old.name} → ${it.name}`); }
  }
  const skillMeta = {
    origBase: baseSim.baseScore, origMax: baseSim.maxScore, newMax: bestSim.maxScore,
    delta: Math.max(0, bestSim.maxScore - baseSim.maxScore), swappedSlots, swappedDetails,
    target1Vn: polished.k1 >= 0 ? ATTRS[polished.k1].vn : "",
    target2Vn: polished.k2 >= 0 ? ATTRS[polished.k2].vn : ""
  };
  /* Xếp hạng món thay thế THEO SKILL (đúng thuộc tính #1/#2 mà bộ tối ưu nhắm) */
  const skillRankings = Engine.buildSlotRankings(state.engineIndex, w10, {
    noSkin, ownedIds, stageTags, officialScores, blacklist, smilePct: sPct, charmPct: cPct, casts: sCasts,
    k1: polished.k1, k2: polished.k2
  });
  return { slots: bestSlots, rankings: skillRankings, skillMeta };
}

function computeTotals(slots, w10, noSkin = false, overrideStageTags = undefined, overrideStage = undefined) {
  const posedItems = Engine?.isPosed ? slots.filter((s) => Engine.isPosed(s.id)) : [];
  const hasPosed = posedItems.length > 0;
  const effNoSkin = !!noSkin || hasPosed;
  const active = effNoSkin ? slots.filter((s) => s.slot !== "skin") : slots;
  const refSt = overrideStage !== undefined ? overrideStage : state.currentStage;
  const stTags = overrideStageTags !== undefined ? overrideStageTags : (refSt?.stageTags || null);
  const offScores = refSt ? getStageOfficialScores(refSt) : null;
  const bl = refSt ? getStageBlacklistSet(refSt) : null;
  const itemScore = (s) => (overrideStageTags !== undefined || overrideStage !== undefined || typeof s.score !== "number" || !Number.isFinite(s.score))
    ? (Engine?.scoreItem ? Engine.scoreItem(s, w10, 1, stTags, offScores, bl) : scoreItem(s, w10, refSt))
    : s.score;
  let sumMain = 0, sumAccAttr = 0, sumAccTag = 0, accCount = 0;
  for (const s of active) {
    const sc = itemScore(s);
    if (CORE_SLOTS.has(s.slot)) sumMain += sc;
    else {
      const tb = (stTags && Engine?.getStageTagBonus) ? Math.min(sc, Engine.getStageTagBonus(s, stTags)) : 0;
      sumAccAttr += (sc - tb);
      sumAccTag += tb;
      accCount++;
    }
  }
  const mult = accPenaltyMult(accCount);
  const guildPct = Number($("selGuildBonus").value || 0);
  const baseScore = Math.round((sumMain + sumAccAttr * mult + sumAccTag) * (1 + guildPct / 100));

  const breakdown = [];
  const guildMul = 1 + guildPct / 100;
  let wSum = 0;
  for (let i = 0; i < 10; i++) {
    if (w10[i] <= 0) continue;
    wSum += w10[i];
    let r = 0;
    for (const s of active) {
      r += attrVal(s, i) * (CORE_SLOTS.has(s.slot) ? 1 : mult) * w10[i];
      if (s.slot === "dreamweaver" && Engine?.getSpiritBonus) {
        const sb = Engine.getSpiritBonus(s);
        if (sb && sb.attrIdx === i) r += sb.pts / VN_SCORE_SCALE;
      }
    }
    const attrEst = r * VN_SCORE_SCALE * guildMul;
    breakdown.push({ idx: i, ...ATTRS[i], weight: w10[i], raw: r, attrEst, est: 0 });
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

  const sLv = Number($("selSmileLv").value || 9), cLv = Number($("selCharmLv").value || 9), sCasts = Number($("selSmileCasts").value || 2);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;
  const combo = (1 + cPct) * (1 + (sCasts >= 1 ? sPct : 0));

  const t1 = breakdown[0]?.est || 0, t2 = breakdown[1]?.est || 0;
  const b1 = breakdown[breakdown.length - 1]?.est || 0, b2 = breakdown[breakdown.length - 2]?.est || 0;
  const avg1 = breakdown.length ? baseScore / breakdown.length : 0;

  const bonus1 = t1 * (combo - 1), bonus2 = sCasts >= 2 ? t2 * sPct : 0;
  const maxScore = Math.round(baseScore + bonus1 + bonus2);
  const minScore = Math.round(baseScore + b1 * (combo - 1) + (sCasts >= 2 ? b2 * sPct : 0));
  const avgScore = Math.round(baseScore + avg1 * (combo - 1) + (sCasts >= 2 ? avg1 * sPct : 0));

  /* ── PHẦN 2: 3 mốc kỹ năng riêng biệt (đúng thứ tự Mi Gió → Mỉm Cười) ──
     normal         = chỉ điểm đồ (không skill) = baseScore
     charmOnly      = 💋 Mi Gió áp lên thuộc tính #1
     smileOnly      = 😊 Mỉm Cười (1× lên #1, cast thứ 2 lên #2)
     charmThenSmile = 💋 trước → 😊 sau, lãi kép (1+c)(1+s) trên thuộc tính #1 */
  const pSmile = sCasts >= 1 ? sPct : 0, pCharm = cPct;
  const combo1 = (1 + pCharm) * (1 + pSmile) - 1;
  const skillScenarios = {
    normal: baseScore,
    charmOnly: Math.round(baseScore + t1 * pCharm),
    smileOnly: Math.round(baseScore + t1 * pSmile + bonus2),
    charmThenSmile: Math.round(baseScore + t1 * combo1 + bonus2),
    charmThenSmileMin: Math.round(baseScore + b1 * combo1 + (sCasts >= 2 ? b2 * pSmile : 0)),
    charmThenSmileAvg: Math.round(baseScore + avg1 * combo1 + (sCasts >= 2 ? avg1 * pSmile : 0)),
    smilePct: pSmile, charmPct: pCharm, casts: sCasts, combo1Pct: combo1,
    target1Vn: breakdown[0]?.vn || "", target2Vn: breakdown[1]?.vn || ""
  };

  const parts = [];
  if (breakdown[0] && (cPct > 0 || sPct > 0)) {
    const lbl = cPct > 0 && sPct > 0 ? "💋 Mi Gió + 😊 Mỉm Cười #1" : cPct > 0 ? "💋 Mi Gió" : "😊 Mỉm Cười #1";
    parts.push(`${lbl} → [${breakdown[0].vn}] (+${fmt(bonus1)}đ)`);
  }
  if (breakdown[1] && bonus2 > 0) parts.push(`😊 Mỉm Cười #2 → [${breakdown[1].vn}] (+${fmt(bonus2)}đ)`);

  const skinItem = slots.find((s) => s.slot === "skin");
  const skinLoss = skinItem ? Math.round(itemScore(skinItem) * accPenaltyMult(slots.filter((x) => !CORE_SLOTS.has(x.slot)).length)) : 0;
  const poseAdvice = hasPosed
    ? `🎭 Dáng ĐB (${posedItems.map((x) => x.name).join(", ")}) — tự bỏ Da`
    : (!skinItem
      ? "👗 Dáng thường"
      : (noSkin ? `Bỏ Da (-${fmt(skinLoss)}đ)` : `👗 Dáng thường + Da (+${fmt(skinLoss)}đ)`));

  return {
    baseScore, maxScore, minScore, avgScore, accCount, accMult: mult, breakdown, poseAdvice,
    skillScenarios,
    timingGuide: parts.length ? parts.join(" · ") : "Chưa bật kỹ năng Mi Gió / Mỉm Cười"
  };
}

/* ═══ EXACT RC4 CLOTHES_DATE DECODER ═══ */
function decryptClothesDateText(rawText) {
  const ids = new Set();
  const trimmed = (rawText || "").trim();
  if (!trimmed) return ids;
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      const p = JSON.parse(trimmed);
      const arr = Array.isArray(p) ? p : (Array.isArray(p.ownedIds) ? p.ownedIds : []);
      for (const x of arr) { const n = Number(x); if (n > 0) ids.add(n); }
      if (ids.size >= 5) return ids;
    } catch {}
  }
  try {
    const binStr = atob(trimmed.replace(/\s+/g, ""));
    const data = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) data[i] = binStr.charCodeAt(i);
    const keyStr = "ELPSsYasdaKONGROO";
    const s = new Uint8Array(256);
    for (let i = 0; i < 256; i++) s[i] = i;
    let j = 0;
    for (let i = 0; i < 256; i++) { j = (j + s[i] + keyStr.charCodeAt(i % keyStr.length)) & 255; const t = s[i]; s[i] = s[j]; s[j] = t; }
    let ii = 0, jj = 0;
    const dec = new Uint8Array(data.length);
    for (let k = 0; k < data.length; k++) {
      ii = (ii + 1) & 255; jj = (jj + s[ii]) & 255;
      const t = s[ii]; s[ii] = s[jj]; s[jj] = t;
      dec[k] = data[k] ^ s[(s[ii] + s[jj]) & 255];
    }
    for (const m of new TextDecoder("latin1").decode(dec).matchAll(/\[(\d+)\]/g)) {
      const n = Number(m[1]); if (n > 0) ids.add(n);
    }
    if (ids.size >= 5) return ids;
  } catch {}
  for (const m of (trimmed.match(/\b\d{4,6}\b/g) || [])) { const n = Number(m); if (n >= 1000 && n <= 999999) ids.add(n); }
  return ids;
}

/* ═══ RENDERERS ═══ */
const BLACKLIST_TRAPS = [
  { match: /nữ thần chân mây|g6005|6-5.*chân mây/i, msg: "⚠️ CẢNH BÁO ẢI BẪY F (Blacklist): Ải Hội 6-5 Nữ Thần Chân Mây bắt buộc mặc Đầm / Áo+Quần phong cách Vân Đoan (Cổ Trang) — mặc đồ khác sẽ bị chấm F!" },
  { match: /thỏ|4-12|bunny/i, msg: "⚠️ CẢNH BÁO ĐỒ BẮT BUỘC: Ải này yêu cầu trang phục chủ đề Thỏ (Bunny Girl) — thiếu món bắt buộc sẽ bị F!" },
  { match: /áo tắm|swim|bãi biển|4-2|4-3/i, msg: "⚠️ CẢNH BÁO ẢI BẪY F: Ải yêu cầu tag Áo Tắm / Bãi Biển — kiểm tra kỹ đầm/áo chính tránh dính F!" }
];

function updateBlacklistBanner(stageTitle) {
  const el = $("blacklistBanner"); if (!el) return;
  const hit = BLACKLIST_TRAPS.find((t) => t.match.test(stageTitle || ""));
  const bl = getStageBlacklistSet(state.currentStage);
  if (hit) {
    el.textContent = bl && bl.size ? `${hit.msg} (Đã tự lọc ${bl.size} món F-trap)` : hit.msg;
    el.classList.remove("hidden");
  } else if (bl && bl.size) {
    el.textContent = `⚠️ Ải có bẫy F (Blacklist): hệ thống đã tự loại bỏ ${bl.size} món bị phạt F khỏi gợi ý.`;
    el.classList.remove("hidden");
  } else {
    el.textContent = ""; el.classList.add("hidden");
  }
}

function renderGems(w10) {
  const wrap = $("attrGemsWrap"); wrap.innerHTML = "";
  const active = [];
  let maxW = 0;
  w10.forEach((w, i) => { if (w > 0) { active.push({ i, w, a: ATTRS[i] }); if (w > maxW) maxW = w; } });
  active.forEach(({ w, a }) => {
    const pct = maxW > 0 ? Math.round((w / maxW) * 100) : 100;
    const sp = document.createElement("span");
    sp.className = "attr-gem"; sp.style.color = a.color; sp.style.background = a.bg;
    sp.textContent = `${a.vn} ${pct}%`;
    wrap.appendChild(sp);
  });
  const stTags = state.currentStage?.stageTags;
  if (stTags && Engine?.STAGE_TAG_MAP) {
    for (const tid of Object.keys(stTags)) {
      const tm = Engine.STAGE_TAG_MAP[String(tid)];
      if (!tm) continue;
      const sp = document.createElement("span");
      sp.className = "attr-gem"; sp.style.background = "#FEF3C7"; sp.style.color = "#92400E";
      sp.textContent = `🏷️ ${tm.vn}`;
      wrap.appendChild(sp);
    }
  }

  // Sync NikkiCalc Advanced Skills Mode attribute pin dropdowns
  ["selSkillAttr1", "selSkillAttr2"].forEach((id, idx) => {
    const sel = $(id); if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = `<option value="-1">${idx === 0 ? "🤖 Tự động mạnh nhất (20 cặp)" : "🤖 Tự động mạnh nhất"}</option>`;
    active.forEach(({ i, w, a }) => {
      const opt = document.createElement("option"); opt.value = String(i);
      opt.textContent = `${a.vn} (×${w})`;
      sel.appendChild(opt);
    });
    if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;
  });
}

function renderScores() {
  const sim = computeTotals(state.outfit, state.currentWeights, $("chkNoSkin").checked);
  state.lastSim = sim;
  if (typeof onScoresRendered === "function") onScoresRendered(sim);

  animateScore($("valBaseScore"), sim.baseScore);
  animateScore($("valMaxScore"), sim.maxScore);
  $("valMinScore").textContent = fmt(sim.minScore);
  $("valAvgScore").textContent = fmt(sim.avgScore);
  animateScore($("valMaxScore2"), sim.maxScore, " đ");
  animateScore($("valMaxScore2b"), sim.maxScore, " đ");
  if ($("valNormalScore")) animateScore($("valNormalScore"), sim.baseScore, " đ");
  const gainEl = $("lblMatchGain");
  if (gainEl) {
    const g = sim.maxScore - sim.baseScore;
    gainEl.textContent = g > 0 ? `+${fmt(g)}` : "—";
  }
  renderSkillPartTable(sim);
  renderSkillTargets(sim);
  const cd = $("orbSmileCd"); if (cd) cd.textContent = sim.skillScenarios?.casts >= 2 ? "×2" : "×1";
  const rb = $("lblRealBadge");
  if (rb && Engine && Engine.realStats) {
    const rs = Engine.realStats();
    rb.textContent = rs.loaded ? `📦 Điểm thật ${rs.loaded.toLocaleString("vi-VN")} món` : "📦 Chưa nạp điểm thật";
  }
  $("valAccMeta").textContent = `${state.outfit.length} món · ${sim.accCount} PK (${sim.accMult.toFixed(2)}×)`;
  $("lblPoseAdvice").textContent = sim.poseAdvice;
  $("lblTimingGuide").textContent = `🎯 ${sim.timingGuide}`;
  $("lblStageTipShort").textContent = `🎯 ${sim.timingGuide}`;
  $("cntOutfit").textContent = state.outfit.length;

  const bars = $("attrScoreBars"); bars.innerHTML = "";
  const maxEst = sim.breakdown[0]?.est || 1;
  sim.breakdown.forEach((b, idx) => {
    const row = document.createElement("div"); row.className = "bar-row";
    const barC = b.textColor || b.color;
    row.innerHTML = `
      <span style="color:${barC}">${idx === 0 ? "🔥 " : idx === 1 ? "😊 " : "• "}${b.vn}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (b.est / maxEst) * 100)}%;background:${barC}"></div></div>
      <span style="text-align:right;color:${barC}">${fmt(b.est)}</span>
    `;
    bars.appendChild(row);
  });
  updateVerdict();
}

/* ══════════════════════════════════════════════════════════════════════════
   BẢNG "2 PHẦN ĐIỂM": Phần 1 = điểm bình thường; Phần 2 = 3 mốc kỹ năng.
   Luôn mô phỏng đúng THỨ TỰ trong game: 💋 Mi Gió áp TRƯỚC → 😊 Mỉm Cười
   áp lên phần đã tăng (lãi kép). Đây là phần user yêu cầu "chia ra 2 phần".
   ══════════════════════════════════════════════════════════════════════════ */
/* ── 2 THẺ THUỘC TÍNH ĐÍCH ────────────────────────────────────────────────
   Trả lời đúng câu hỏi "2 thuộc tính đó là gì, cái nào ăn Mỉm Cười cái nào
   ăn Mi Gió". Thẻ #1 = ô mạnh nhất của ải; thẻ #2 = ô mạnh thứ 2. */
function renderSkillTargets(sim) {
  const box = $("skillTargetCards"); if (!box) return;
  const sk = sim.skillScenarios;
  if (!sk || !sim.breakdown?.length) { box.innerHTML = `<div class="muted">Chưa có dữ liệu ải.</div>`; return; }

  const c = sk.charmPct, s = sk.smilePct, casts = sk.casts;
  const pctTxt = (v) => `+${Math.round(v * 100)}%`;

  /* Điểm từng ô: breakdown đã sort giảm dần theo điểm ước tính */
  const b1 = sim.breakdown[0], b2 = sim.breakdown[1];
  const gift1 = Math.round((b1?.est || 0) * ((1 + c) * (1 + s) - 1));
  const gift2 = casts >= 2 ? Math.round((b2?.est || 0) * s) : 0;

  const card = (b, idx) => {
    if (!b) return "";
    const isFirst = idx === 0;
    const skills = isFirst
      ? `<span class="tc-skill charm">💋 Mi Gió ${pctTxt(c)}</span><span class="tc-skill smile">😊 Mỉm Cười ${pctTxt(s)}</span>`
      : (casts >= 2
          ? `<span class="tc-skill smile">😊 Mỉm Cười lần 2 ${pctTxt(s)}</span>`
          : `<span class="tc-skill off">Không ăn skill (chỉ ×1 Mỉm Cười)</span>`);
    const tcCol = b.textColor || b.color;
    return `<div class="target-card ${isFirst ? "primary" : "secondary"}" style="--tc:${tcCol}">
      <div class="tc-head">
        <span class="tc-orb">${isFirst ? "1️⃣" : "2️⃣"}</span>
        <span class="tc-name" style="color:${tcCol}">${esc(b.vn)}</span>
        ${copyBtn(b.vn, "Sao chép tên thuộc tính")}
      </div>
      <div class="tc-score">${fmt(b.est)}<em>đ</em></div>
      <div class="tc-bar"><i style="width:${Math.min(100, ((b.est / (sim.breakdown[0].est || 1)) * 100))}%;background:${tcCol}"></i></div>
      <div class="tc-skills">${skills}</div>
      <div class="tc-gain">${isFirst ? `Skill cộng thêm <b>+${fmt(gift1)}đ</b>` : (gift2 ? `Skill cộng thêm <b>+${fmt(gift2)}đ</b>` : `—`)}</div>
    </div>`;
  };
  box.innerHTML = card(b1, 0) + card(b2, 1);
}

function renderSkillPartTable(sim) {
  const box = $("skillPartTable"); if (!box) return;
  const sk = sim.skillScenarios;
  if (!sk) { box.innerHTML = `<div class="muted">Không có dữ liệu kỹ năng.</div>`; return; }
  const c = sk.charmPct, s = sk.smilePct, casts = sk.casts;
  const hasCharm = c > 0, hasSmile = s > 0;
  const t1 = sk.target1Vn, t2 = sk.target2Vn;
  const pct = (v) => `+${Math.round(v * 100)}%`;
  const rows = [];

  rows.push(`<div class="skill-step sk-normal">
    <div class="st-num">👗</div>
    <div class="st-body"><b>Điểm bình thường</b>
      <span class="st-sub">Chỉ tính trang phục — ai mặc đúng bộ này cũng ra số này.</span></div>
    <div class="st-val">${fmt(sk.normal)}</div>
  </div>`);

  rows.push(`<div class="skill-step sk-charm">
    <div class="st-num">💋</div>
    <div class="st-body"><b>Mi Gió ${hasCharm ? pct(c) : "(tắt)"}</b> → <b class="st-tgt">${esc(t1)}</b> ${copyBtn(t1)}
      <span class="st-sub">${hasCharm ? `Chỉ Mi Gió: +${fmt(sk.charmOnly - sk.normal)}đ` : "Tăng Lv ô Mi Gió để thấy mốc này."}</span></div>
    <div class="st-val">${fmt(sk.charmOnly)}</div>
  </div>`);

  rows.push(`<div class="skill-step sk-smile">
    <div class="st-num">😊</div>
    <div class="st-body"><b>Mỉm Cười lần 1 ${hasSmile ? pct(s) : "(tắt)"}</b> → <b class="st-tgt">${esc(t1)}</b> ${copyBtn(t1)}
      <span class="st-sub">Chỉ Mỉm Cười (không Mi Gió): +${fmt(sk.smileOnly - sk.normal)}đ</span></div>
    <div class="st-val">${fmt(sk.smileOnly)}</div>
  </div>`);

  rows.push(`<div class="skill-step sk-smile2 ${casts >= 2 ? "" : "off"}">
    <div class="st-num">😊<sup>2</sup></div>
    <div class="st-body"><b>Mỉm Cười lần 2 ${hasSmile ? pct(s) : "(tắt)"}</b> → <b class="st-tgt">${esc(t2)}</b> ${copyBtn(t2)}
      <span class="st-sub">${casts >= 2
        ? `Lần 2 (CD 10s) cộng ${pct(s)} vào ô mạnh thứ 2 ⇒ ~+${fmt(Math.round((sim.breakdown[1]?.est || 0) * s))}đ`
        : `Đang để ×1/trận ⇒ lần 2 KHÔNG được tính. Đổi sang "×2 / trận" để cộng thêm ô này.`}</span></div>
    <div class="st-val">${casts >= 2 ? "×2" : "×1"}</div>
  </div>`);

  rows.push(`<div class="skill-step sk-combo">
    <div class="st-num">🔥</div>
    <div class="st-body"><b>Chuỗi chuẩn game: 💋 trước → 😊 sau ${casts >= 2 ? "(×2)" : ""}</b>
      <span class="st-sub">Lãi kép ${pct(c)} × ${pct(s)} trên <b>${esc(t1)}</b>${casts >= 2 ? ` + ${pct(s)} trên <b>${esc(t2)}</b>` : ""} ⇒ <b>+${fmt(sk.charmThenSmile - sk.normal)}đ</b></span></div>
    <div class="st-val">${fmt(sk.charmThenSmile)}</div>
  </div>`);

  box.innerHTML = rows.join("");
}

function updateVerdict() {
  const v = Number($("txtEnemyScore").value || 0), el = $("lblWinVerdict");
  if (!v || !state.lastSim) { el.textContent = ""; return; }
  if (state.lastSim.baseScore >= v) { el.textContent = `✅ CHẮC THẮNG (+${fmt(state.lastSim.baseScore - v)})`; el.style.color = "var(--emerald)"; }
  else if (state.lastSim.maxScore >= v) { el.textContent = `🔥 THẮNG SKILL (Cần +${fmt(v - state.lastSim.baseScore)})`; el.style.color = "var(--gold)"; }
  else { el.textContent = `⚠️ THIẾU ${fmt(v - state.lastSim.maxScore)} (Đổi địch!)`; el.style.color = "#ef4444"; }
}

function formatSubGrade(g) {
  if (!g) return "";
  return String(g).toUpperCase().trim();
}

function calcNetScoreDelta(it, isEquipped) {
  const w10 = state.currentWeights;
  const noSkin = $("chkNoSkin")?.checked || false;
  const curBase = state.lastSim ? state.lastSim.baseScore : computeTotals(state.outfit, w10, noSkin).baseScore;
  if (isEquipped) {
    const without = state.outfit.filter((x) => x.slot !== it.slot);
    return curBase - computeTotals(without, w10, noSkin).baseScore;
  }
  const cand = { ...it, score: scoreItem(it, w10) };
  let next = state.outfit.filter((x) => x.slot !== cand.slot);
  if (cand.slot === "dress") next = next.filter((x) => x.slot !== "top" && x.slot !== "bottom");
  else if (cand.slot === "top" || cand.slot === "bottom") next = next.filter((x) => x.slot !== "dress");
  else if (cand.slot === "both_holding") next = next.filter((x) => x.slot !== "right_holding" && x.slot !== "left_holding");
  else if (cand.slot === "right_holding" || cand.slot === "left_holding") next = next.filter((x) => x.slot !== "both_holding");
  next.push(cand);
  return computeTotals(next, w10, noSkin).baseScore - curBase;
}

function formatDeltaBadge(delta) {
  if (delta > 0) return `<span class="delta-badge delta-pos">+${fmt(delta)}</span>`;
  if (delta < 0) return `<span class="delta-badge delta-neg">-${fmt(Math.abs(delta))}</span>`;
  return `<span class="delta-badge delta-zero">±0</span>`;
}

function gradeBadgeClass(g) {
  const u = String(g || "").toUpperCase();
  if (u.startsWith("SSS")) return "g-sss";
  if (u.startsWith("SS"))  return "g-ss";
  if (u.startsWith("S"))   return "g-s";
  if (u.startsWith("A"))   return "g-a";
  if (u.startsWith("B"))   return "g-b";
  return "g-c";
}

function showPreview(item) {
  if (!item) return;
  state.selectedItem = item;
  const img = $("imgHeroArtwork");
  img.dataset.fb = "0";
  img.onerror = () => window.__nsttImgErr(img, item.id, 1);
  img.src = fullUrl(item.id);
  if (typeof triggerFxClass === "function") {
    triggerFxClass(img, "fx-art-pop");
    triggerFxClass($("pedestalGlow"), "fx-halo-flash");
  }

  const isWornNow = state.outfit.some((x) => x.id === item.id);
  const netDelta = calcNetScoreDelta(item, isWornNow);
  const deltaStr = netDelta > 0 ? `+${fmt(netDelta)}đ` : (netDelta < 0 ? `-${fmt(Math.abs(netDelta))}đ` : "±0đ");
  const isPoseItem = Engine?.isPosed ? Engine.isPosed(item.id) : false;
  const spiritB = (item.slot === "dreamweaver" && Engine?.getSpiritBonus) ? Engine.getSpiritBonus(item) : null;
  $("lblPreviewSlot").textContent = item.slotVn + (isPoseItem ? " · 🎭 Dáng ĐB" : "");
  $("lblPreviewName").textContent = item.name;
  $("lblPreviewMeta").textContent = `${"♥".repeat(Math.min(6, item.rarity || 0))} · #${item.id} · ${fmt(item.score)}đ (${deltaStr})`;

  const aw = $("wrapPreviewAttrs"); aw.innerHTML = "";
  const w10 = state.currentWeights || [];
  if (spiritB) {
    const sbActive = (w10[spiritB.attrIdx] || 0) > 0;
    const spb = document.createElement("span");
    spb.className = "attr-mini " + (sbActive ? "spirit-bonus-pill" : "attr-neg");
    spb.innerHTML = sbActive ? `✨ +${fmt(spiritB.pts)} ${spiritB.vn}` : `✨ ${spiritB.vn} (-0)`;
    aw.appendChild(spb);
  }
  const accMult = (!CORE_SLOTS.has(item.slot) && state.lastSim) ? state.lastSim.accMult : 1.0;
  ATTRS.forEach((a, i) => {
    if (!item.grades[i]) return;
    const subG = formatSubGrade(item.grades[i]);
    const rawVal = attrVal(item, i);
    const stageWeight = w10[i] || 0;
    const oppIdx = i ^ 1;
    const oppWeight = w10[oppIdx] || 0;
    const contrib = stageWeight > 0 ? Math.round(rawVal * stageWeight * accMult * VN_SCORE_SCALE) : 0;
    const sp = document.createElement("span");
    if (stageWeight > 0) {
      sp.className = "attr-mini attr-pos"; sp.style.color = a.textColor || a.color;
      sp.innerHTML = `${a.vn} <span class="grade-badge ${gradeBadgeClass(subG)}">${subG}</span> <small class="delta-pos" style="font-weight:700">+${fmt(contrib)}</small>`;
    } else if (oppWeight > 0) {
      sp.className = "attr-mini attr-neg";
      sp.innerHTML = `${a.vn} <span class="grade-badge ${gradeBadgeClass(subG)}">${subG}</span> <small class="delta-neg" style="font-weight:700">-0</small>`;
    } else {
      sp.className = "attr-mini"; sp.style.color = a.textColor || a.color;
      sp.innerHTML = `${a.vn} <span class="grade-badge ${gradeBadgeClass(subG)}">${subG}</span>`;
    }
    aw.appendChild(sp);
  });
  $("tabBtnAlts").textContent = `Đổi [${item.slotVn}]`;
}

function normalizeVi(str) {
  return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function equipItem(rawItem, silent = false) {
  const it = { ...rawItem, score: scoreItem(rawItem, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(rawItem.id) };
  const isPoseItem = Engine?.isPosed ? Engine.isPosed(it.id) : false;
  let extraNote = "";
  // Enforce exact NSTT mutual exclusions (Dress <-> Top+Bottom, BothHolding <-> Right+Left, Posed <-> Skin!)
  if (it.slot === "dress") state.outfit = state.outfit.filter((x) => x.slot !== "top" && x.slot !== "bottom");
  else if (it.slot === "top" || it.slot === "bottom") state.outfit = state.outfit.filter((x) => x.slot !== "dress");
  else if (it.slot === "both_holding") state.outfit = state.outfit.filter((x) => x.slot !== "right_holding" && x.slot !== "left_holding");
  else if (it.slot === "right_holding" || it.slot === "left_holding") state.outfit = state.outfit.filter((x) => x.slot !== "both_holding");
  if (isPoseItem && state.outfit.some((x) => x.slot === "skin")) {
    state.outfit = state.outfit.filter((x) => x.slot !== "skin");
    extraNote = " (🎭 Dáng ĐB → đã tự bỏ Da!)";
  } else if (it.slot === "skin" && Engine?.isPosed && state.outfit.some((x) => Engine.isPosed(x.id))) {
    state.outfit = state.outfit.filter((x) => !Engine.isPosed(x.id));
    extraNote = " (Đã gỡ món Dáng ĐB để giữ Da!)";
  }

  const idx = state.outfit.findIndex((x) => x.slot === it.slot);
  if (idx >= 0) state.outfit[idx] = it; else state.outfit.push(it);
  if (!silent) {
    renderScores(); showPreview(it); renderWornStrip(); renderWardrobeDrawer();
    showToast(`👗 Đã mặc [${it.slotVn}] ${it.name}${extraNote}`);
  }
}

function unequipSlot(slotKey) {
  const found = state.outfit.find((x) => x.slot === slotKey);
  if (!found) return;
  state.outfit = state.outfit.filter((x) => x.slot !== slotKey);
  renderScores(); renderWornStrip(); renderWardrobeDrawer();
  showToast(`🧹 Đã gỡ [${found.slotVn}] ${found.name}`);
}

function renderWornStrip() {
  const strip = $("wornStrip"); if (!strip) return;
  strip.innerHTML = "";
  const noSkin = $("chkNoSkin")?.checked;
  const worn = sortInGameOrder(state.outfit.filter((x) => !(noSkin && x.slot === "skin")));
  if (!worn.length) {
    strip.innerHTML = `<span class="muted" style="font-size:11.5px;padding:0 6px">Chưa mặc món nào.</span>`;
    return;
  }
  const frag = document.createDocumentFragment();
  worn.forEach((it) => {
    const chip = document.createElement("div");
    chip.className = "worn-chip" + (state.selectedItem?.id === it.id ? " active" : "");
    chip.title = `${it.slotVn}: ${it.name} (+${fmt(it.score)}đ) — Bấm xem · × để gỡ`;
    chip.innerHTML = `<img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" loading="lazy" alt="" /><button class="w-unequip" title="Gỡ món này">×</button>`;
    chip.addEventListener("click", (e) => {
      if (e.target.classList.contains("w-unequip")) { e.stopPropagation(); unequipSlot(it.slot); return; }
      showPreview(it);
      strip.querySelectorAll(".worn-chip.active").forEach((x) => x.classList.remove("active"));
      chip.classList.add("active");
    });
    frag.appendChild(chip);
  });
  strip.appendChild(frag);
}

function makeItemRow(it, isEq, rankIdx = -1, showSwap = false) {
  const isLocked = isEq && state.lockedSlots?.get(it.slot) === Number(it.id);
  const row = document.createElement("div");
  row.className = "item-row" + (state.selectedItem?.id === it.id ? " selected" : "") + (isLocked ? " slot-locked" : "");
  const own = state.ownedIds ? (it.isOwned ? "✓ " : "✕ ") : "";
  const showPts = $("chkShowPts") ? $("chkShowPts").checked : true;
  const isSkillSwap = isEq && state.skillMeta?.swappedSlots?.has(it.slot);

  // Top active attribute exact grade (SSS / SS / S / A / B / C)
  let bestG = "", bestV = 0;
  for (let i = 0; i < 10; i++) {
    if (!it.grades[i]) continue;
    const v = attrVal(it, i) * (state.currentWeights[i] || 1);
    if (v > bestV) { bestV = v; bestG = formatSubGrade(it.grades[i]); }
  }
  const gradeHtml = bestG ? `<span class="grade-badge ${gradeBadgeClass(bestG)}">${bestG}</span>` : "";
  const isPoseItem = Engine?.isPosed ? Engine.isPosed(it.id) : false;
  const poseTagHtml = isPoseItem ? `<span class="pose-tag" title="Dáng đặc biệt — mặc vào sẽ tự bỏ ô Da">🎭 Dáng ĐB</span>` : "";
  const sb = (it.slot === "dreamweaver" && Engine?.getSpiritBonus) ? Engine.getSpiritBonus(it) : null;
  const sbHtml = sb ? `<span class="spirit-mini-tag ${(state.currentWeights?.[sb.attrIdx] || 0) > 0 ? "on" : "off"}" title="Cộng điểm riêng Hồn Đom Đóm">✨+${fmt(sb.pts)} ${sb.vn}</span>` : "";
  const rawTags = (Engine?.getTags ? Engine.getTags(it.id) : null) || [];
  const stTags = state.currentStage?.stageTags || null;
  const itemTagsHtml = rawTags.length ? rawTags.slice(0, 2).map((zh) => {
    const lbl = formatTagLabel(zh);
    let hit = false;
    if (stTags && Engine?.STAGE_TAG_MAP) {
      for (const tid of Object.keys(stTags)) {
        if (Engine.STAGE_TAG_MAP[String(tid)]?.zh?.includes(zh)) { hit = true; break; }
      }
    }
    return `<span class="item-mini-tag${hit ? " hit" : ""}">🏷️${esc(lbl)}</span>`;
  }).join("") : "";
  const netDelta = showPts ? calcNetScoreDelta(it, isEq) : 0;
  const deltaHtml = showPts ? formatDeltaBadge(netDelta) : "";

  row.innerHTML = `
    <div class="thumb"><img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" loading="lazy" alt="" /></div>
    <div class="row-meta">
      <div class="row-name">${own}${it.name}${poseTagHtml}${isSkillSwap ? '<span class="skill-swap-tag">Skill</span>' : ''}</div>
      <div class="row-sub">${rankIdx >= 0 ? "#" + (rankIdx + 1) + " · " : ""}${it.slotVn} · #${it.id}${gradeHtml}${sbHtml}${itemTagsHtml}</div>
    </div>
    <div class="row-right">
      ${showPts ? `<div class="score-col"><span class="score-tag">${fmt(it.score)}</span>${deltaHtml}</div>` : ''}
      <button class="w-copy-btn" title="Copy tên món">📋</button>
      ${isEq ? `<button class="w-mini-btn w-lock-btn${isLocked ? " locked" : ""}" title="${isLocked ? "Mở khóa ô này" : "Khóa món này cố định khi tối ưu"}">${isLocked ? "🔒" : "🔓"}</button><button class="w-mini-btn w-qswap-btn" title="Đổi nhanh Top 20 món thay thế">🔄</button><button class="w-mini-btn w-ban-btn" title="Cấm món này khi tối ưu">🚫</button><button class="btn-unequip-row" title="Gỡ khỏi người">Gỡ</button>` : '<button class="btn-swap">Mặc</button>'}
    </div>
  `;
  row.addEventListener("click", (e) => {
    if (e.target.closest(".thumb")) { e.stopPropagation(); openItemDetailModal(it); return; }
    if (e.target.classList.contains("w-copy-btn")) {
      e.stopPropagation();
      copyText(it.name, "tên món");
      return;
    }
    if (e.target.classList.contains("w-lock-btn")) { e.stopPropagation(); toggleLockSlot(it); return; }
    if (e.target.classList.contains("w-qswap-btn")) { e.stopPropagation(); openQuickSwapModal(it); return; }
    if (e.target.classList.contains("w-ban-btn")) { e.stopPropagation(); toggleBanItem(it); return; }
    if (e.target.classList.contains("btn-swap")) { e.stopPropagation(); equipItem(it); return; }
    if (e.target.classList.contains("btn-unequip-row")) { e.stopPropagation(); unequipSlot(it.slot); return; }
    showPreview(it);
    $("wardrobeGroupedList").querySelectorAll(".item-row.selected").forEach((x) => x.classList.remove("selected"));
    row.classList.add("selected");
  });
  return row;
}

const PRESET_SUITS = [
  { name: "👑 Hoàng Gia Quý Phái", sub: "Quý Phái · Thanh Lịch · Trưởng Thành", w: [40,0,35,0,30,0,20,0,0,15] },
  { name: "☁️ Tiên Nữ Vân Đoan", sub: "Thanh Lịch · Trong Sáng · Mát Mẻ", w: [25,0,40,0,0,20,0,35,0,25] },
  { name: "🎀 Công Chúa Lilith", sub: "Quý Phái · Dễ Thương · Năng Động", w: [35,0,0,30,0,40,0,25,15,0] },
  { name: "🍎 Dạo Phố Táo Đỏ", sub: "Đơn Giản · Năng Động · Mát Mẻ", w: [0,40,0,35,0,25,0,25,0,30] },
  { name: "🔥 Dạ Tiệc Quyến Rũ", sub: "Quý Phái · Trưởng Thành · Gợi Cảm", w: [35,0,25,0,35,0,40,0,0,15] },
  { name: "❄️ Ấm Áp Mùa Đông", sub: "Đơn Giản · Thanh Lịch · Giữ Ấm", w: [0,35,35,0,25,0,0,25,40,0] }
];

function equipFullSuit(items, suitName) {
  state.outfit = items.map((it) => ({ ...it, score: scoreItem(it, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(it.id) }));
  state.skillMeta = null;
  renderScores(); renderWornStrip();
  if (state.outfit.length) showPreview(state.outfit[0]);
  state.activeWTab = "outfit";
  document.querySelectorAll(".w-tab").forEach((x) => x.classList.toggle("active", x.dataset.wtab === "outfit"));
  renderWardrobeDrawer();
  showToast(`✨ Đã mặc cả bộ "${suitName}" (${state.outfit.length} món)!`);
}

function renderSuitsTab(frag, onlyOwned) {
  const qNorm = normalizeVi($("txtIngameItemSearch")?.value.trim() || "");
  const ownedSet = onlyOwned ? state.ownedIds : null;

  // 1) If user typed a keyword in Suits tab, assemble matching items across all distinct slots into an instant themed Suit!
  if (qNorm.length >= 2) {
    const bySlot = new Map();
    for (const it of state.items) {
      if (ownedSet && !ownedSet.has(it.id)) continue;
      if (!(it._q ? it._q.includes(qNorm) : normalizeVi(it.name).includes(qNorm))) continue;
      const sc = scoreItem(it, state.currentWeights);
      const prev = bySlot.get(it.slot);
      if (!prev || sc > prev.score) bySlot.set(it.slot, { ...it, score: sc });
    }
    const matchedItems = [...bySlot.values()];
    if (matchedItems.length > 0) {
      const card = document.createElement("div"); card.className = "suit-card";
      const totalSc = matchedItems.reduce((s, x) => s + x.score, 0);
      card.innerHTML = `
        <div class="suit-head">
          <div><div class="suit-title">🔍 Bộ theo từ khóa "${$("txtIngameItemSearch").value.trim()}"</div><div class="suit-sub">${matchedItems.length} món khớp · Ước tính ${fmt(totalSc)}đ</div></div>
          <button class="btn-primary sm-btn">👗 Mặc cả bộ</button>
        </div>
        <div class="suit-thumbs">${matchedItems.slice(0, 10).map((x) => `<img src="${iconUrl(x.id)}" onerror="__nsttImgErr(this,${x.id},0)" title="${x.slotVn}: ${x.name}" />`).join("")}</div>
      `;
      card.querySelector("button").addEventListener("click", () => equipFullSuit(matchedItems, $("txtIngameItemSearch").value.trim()));
      frag.appendChild(card);
    }
  }

  // 2) User's Saved Outfits
  const saved = loadDiary().savedOutfits || [];
  if (saved.length) {
    const hdr = document.createElement("div"); hdr.className = "group-hdr"; hdr.textContent = `⭐ BỘ BẠN ĐÃ LƯU (${saved.length})`;
    frag.appendChild(hdr);
    saved.slice(0, 10).forEach((o) => {
      if (qNorm && !normalizeVi(o.title).includes(qNorm)) return;
      const suitItems = (o.itemIds && o.itemIds.length)
        ? o.itemIds.map((id) => state.itemsById?.get(id)).filter(Boolean)
        : optimizeForWeights(o.weights || state.currentWeights, ownedSet || state.ownedIds).slots;
      const card = document.createElement("div"); card.className = "suit-card";
      card.innerHTML = `
        <div class="suit-head">
          <div><div class="suit-title">${o.title}</div><div class="suit-sub">${suitItems.length} món · Gốc ${fmt(o.base)} · MAX ${fmt(o.max)}</div></div>
          <button class="btn-primary sm-btn">👗 Mặc cả bộ</button>
        </div>
        <div class="suit-thumbs">${suitItems.slice(0, 10).map((x) => `<img src="${iconUrl(x.id)}" onerror="__nsttImgErr(this,${x.id},0)" title="${x.slotVn}: ${x.name}" />`).join("")}</div>
      `;
      card.querySelector("button").addEventListener("click", () => equipFullSuit(suitItems, o.title));
      frag.appendChild(card);
    });
  }

  // 3) Preset Style Suits (cached per wardrobe for instant <2ms tab open!)
  const hdr2 = document.createElement("div"); hdr2.className = "group-hdr"; hdr2.textContent = "👑 BỘ PHONG CÁCH NSTT";
  frag.appendChild(hdr2);
  const cacheKey = `${ownedSet ? ownedSet.size : "all"}`;
  if (state._suitCacheKey !== cacheKey) { state._suitCacheKey = cacheKey; state._suitCache = new Map(); }
  PRESET_SUITS.forEach((ps) => {
    if (qNorm && !normalizeVi(ps.name + " " + ps.sub).includes(qNorm)) return;
    let built = state._suitCache.get(ps.name);
    if (!built) { built = optimizeForWeights(ps.w, ownedSet || state.ownedIds).slots; state._suitCache.set(ps.name, built); }
    const card = document.createElement("div"); card.className = "suit-card";
    card.innerHTML = `
      <div class="suit-head">
        <div><div class="suit-title">${ps.name}</div><div class="suit-sub">${ps.sub} · ${built.length} món</div></div>
        <button class="btn-primary sm-btn">👗 Mặc cả bộ</button>
      </div>
      <div class="suit-thumbs">${built.slice(0, 8).map((x) => `<img src="${iconUrl(x.id)}" onerror="__nsttImgErr(this,${x.id},0)" title="${x.slotVn}: ${x.name}" />`).join("")}</div>
    `;
    card.querySelector("button").addEventListener("click", () => equipFullSuit(built, ps.name));
    frag.appendChild(card);
  });
}

function renderSearchTab(frag, eqIds, onlyOwned) {
  const qNorm = normalizeVi($("txtIngameItemSearch")?.value.trim() || "");
  const activeStyleIdxs = state.searchStyleFilters || [];
  const results = [];
  for (const it of state.items) {
    if (onlyOwned && state.ownedIds && !state.ownedIds.has(it.id)) continue;
    if (state.activeCatRibbon !== "all" && it.cat !== state.activeCatRibbon) continue;
    if (qNorm && !(it._q ? it._q.includes(qNorm) : (normalizeVi(it.nameVn || it.name).includes(qNorm) || normalizeVi(it.nameEn || "").includes(qNorm) || String(it.nameCn || "").toLowerCase().includes(qNorm) || String(it.id).includes(qNorm)))) continue;
    if (activeStyleIdxs.length && !activeStyleIdxs.every((idx) => it.grades[idx])) continue;
    results.push({ ...it, score: scoreItem(it, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(it.id) });
  }
  results.sort((a, b) => b.score - a.score);
  const top = results.slice(0, 60);
  if (!top.length) {
    const empty = document.createElement("div"); empty.className = "muted";
    empty.style.cssText = "padding:18px;text-align:center";
    empty.textContent = "Không tìm thấy món đồ phù hợp. Thử bỏ bớt bộ lọc phong cách hoặc đổi danh mục bên phải.";
    frag.appendChild(empty);
    return;
  }
  const hdr = document.createElement("div"); hdr.className = "group-hdr";
  hdr.textContent = `🔍 KẾT QUẢ TÌM KIẾM (${results.length} món · hiện top ${top.length})`;
  frag.appendChild(hdr);
  top.forEach((it) => frag.appendChild(makeItemRow(it, eqIds.has(it.id), -1, true)));
}

function renderWardrobeDrawer() {
  const box = $("wardrobeGroupedList"); box.innerHTML = "";
  const eqIds = new Set(state.outfit.map((x) => x.id));
  const onlyOwned = $("chkAltOwned").checked && state.ownedIds;
  const noSkin = $("chkNoSkin").checked;
  const searchBox = $("wardrobeSearchBox");
  if (searchBox) searchBox.classList.toggle("hidden", state.activeWTab !== "search" && state.activeWTab !== "suits");
  const styleRow = $("ingameStylePills");
  if (styleRow) styleRow.classList.toggle("hidden", state.activeWTab !== "search");

  const frag = document.createDocumentFragment();

  if (state.activeWTab === "suits") {
    renderSuitsTab(frag, onlyOwned);
    box.appendChild(frag);
    return;
  }
  if (state.activeWTab === "search") {
    renderSearchTab(frag, eqIds, onlyOwned);
    box.appendChild(frag);
    return;
  }
  if (state.activeWTab === "alts") {
    const CAT_TO_DEFAULT_SLOT = {
      hair: "hair", dress: "dress", coat: "coat", top: "top", bottom: "bottom",
      hosiery: "hosiery", shoes: "shoes", makeup: "makeup", spirit: "dreamweaver", accessory: "hair_ornament"
    };
    let slotKey = (state.selectedItem || state.outfit[0])?.slot;
    if (state.activeCatRibbon !== "all") {
      const selCat = state.selectedItem ? (state.selectedItem.cat || getSlotMeta(state.selectedItem.subtypeId, state.selectedItem.typeId).cat) : null;
      if (selCat !== state.activeCatRibbon) {
        const wornInCat = state.outfit.find((x) => (x.cat || getSlotMeta(x.subtypeId, x.typeId).cat) === state.activeCatRibbon);
        slotKey = wornInCat?.slot || CAT_TO_DEFAULT_SLOT[state.activeCatRibbon] || slotKey;
      }
    }
    if (!slotKey) return;
    const alts = (state.rankingsBySlot.get(slotKey) || []).filter((x) => !onlyOwned || x.isOwned).slice(0, 20);
    if (!alts.length) { box.innerHTML = `<div class="muted" style="padding:18px;text-align:center">Không có món thay thế phù hợp.</div>`; return; }
    alts.forEach((it, idx) => frag.appendChild(makeItemRow(it, eqIds.has(it.id), idx, true)));
    box.appendChild(frag);
    return;
  }

  // Grouped by authentic NSTT dressing categories in exact in-game slot order!
  const filtered = sortInGameOrder(state.outfit.filter((it) => {
    if (noSkin && it.slot === "skin") return false;
    const itCat = it.cat || getSlotMeta(it.subtypeId, it.typeId).cat;
    if (state.activeCatRibbon !== "all" && itCat !== state.activeCatRibbon) return false;
    return true;
  }));
  if (!filtered.length) {
    box.innerHTML = `<div class="muted" style="padding:18px;text-align:center">Mục này chưa mặc món nào — bấm tab 🔍 Tìm hoặc ✨ Bộ để mặc đồ!</div>`;
    return;
  }
  const groups = new Map();
  for (const it of filtered) {
    if (!groups.has(it.grp)) groups.set(it.grp, []);
    groups.get(it.grp).push(it);
  }
  for (const [gName, items] of groups.entries()) {
    const hdr = document.createElement("div"); hdr.className = "group-hdr";
    hdr.textContent = `${gName} (${items.length})`;
    frag.appendChild(hdr);
    items.forEach((it) => frag.appendChild(makeItemRow(it, true, -1, false)));
  }
  box.appendChild(frag);
}

/* ══════════════════════════════════════════════════════════════════════════
   PANEL KIỂM CHỨNG TỐI ƯU — hiển thị rõ: bộ GỐC-TOP vs bộ TỐI ƯU SKILL,
   và chứng minh "không đổi 1 món nào ăn điểm hơn" bằng engine.verifyOneSwap.
   ══════════════════════════════════════════════════════════════════════════ */
function renderOptVerify() {
  const box = $("optVerifyBox"); if (!box || !Engine || !state.engineIndex) return;
  const noSkin = $("chkNoSkin") ? $("chkNoSkin").checked : false;
  const guildPct = Number($("selGuildBonus")?.value || 0);
  const ownedIds = state.ownedIds || null;
  const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9), casts = Number($("selSmileCasts")?.value || 2);
  const stageTags = state.currentStage?.stageTags || null;
  const officialScores = getStageOfficialScores(state.currentStage);
  const blacklist = getStageBlacklistSet(state.currentStage);
  const opts = { noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, smilePct: SMILE_PCT[sLv] || 0, charmPct: CHARM_PCT[cLv] || 0, casts };

  /* Bộ GỐC-Top = tối ưu khi KHÔNG có skill */
  const baseRes = Engine.optimizeExact(state.engineIndex, state.currentWeights, { ...opts, smilePct: 0, charmPct: 0, casts: 1 });
  const baseSim = baseRes ? baseRes.sim : null;
  /* Bộ đang mặc = bộ tối ưu skill hiện tại */
  const curSim = state.lastSim || computeTotals(state.outfit, state.currentWeights, noSkin);

  /* Kiểm chứng "đổi 1 món" trên bộ đang mặc */
  const ver = Engine.verifyOneSwap(state.engineIndex, state.currentWeights, opts, state.outfit, curSim);

  const delta = baseSim ? curSim.maxScore - baseSim.maxScore : 0;
  const same = baseSim ? baseRes.outfit.length === state.outfit.length && baseRes.outfit.every((x) => state.outfit.some((y) => y.id === x.id)) : false;

  const lines = [];
  lines.push(`<div class="bar-row" style="display:flex;justify-content:space-between;gap:8px">
    <span>👗 Bộ <b>GỐC-TOP</b> (điểm gốc cao nhất)</span>
    <b>${baseSim ? fmt(baseSim.baseScore) + " đ gốc · MAX " + fmt(baseSim.maxScore) + " đ" : "—"}</b></div>`);
  lines.push(`<div class="bar-row" style="display:flex;justify-content:space-between;gap:8px">
    <span>🎯 Bộ <b>TỐI ƯU SKILL</b> (đang mặc)</span>
    <b style="color:var(--gold)">${fmt(curSim.baseScore)} đ gốc · MAX ${fmt(curSim.maxScore)} đ</b></div>`);

  if (same) {
    lines.push(`<div class="muted" style="margin-top:8px">✅ Ải này <b>trùng</b>: bộ điểm-gốc vốn đã là tối ưu skill (vì 2 thuộc tính được buff trùng với top điểm gốc).</div>`);
  } else {
    lines.push(`<div style="margin-top:8px;color:var(--emerald)">💡 Bộ GỐC-TOP <b>KHÔNG tối ưu</b> cho skill: tối ưu skill cao hơn <b>+${fmt(Math.max(0, delta))} đ MAX</b> (dù điểm gốc ${delta >= 0 ? "cao hơn hoặc bằng" : "thấp hơn " + fmt(-delta) + " đ"} — dồn vào 2 thuộc tính được nhân).</div>`);
    const m = state.skillMeta;
    if (m && m.swappedDetails && m.swappedDetails.length) {
      lines.push(`<div class="muted" style="margin-top:6px;font-size:11.5px">Đổi so với bộ gốc: ${m.swappedDetails.map((s) => esc(s)).join(" · ")}</div>`);
    }
  }

  lines.push(`<div style="margin-top:10px;padding:8px 10px;border-radius:8px;background:${ver.optimal ? "rgba(16,185,129,.12)" : "rgba(239,68,68,.12)"};color:${ver.optimal ? "var(--emerald)" : "#ef4444"}">
    ${ver.optimal
      ? `✅ <b>ĐÃ KIỂM CHỨNG:</b> không đổi 1 món nào trong kho (${fmt(state.engineIndex.items.length)} món) cho MAX cao hơn. Đây là bộ tối ưu thật.`
      : `⚠️ Còn món ăn điểm hơn: <b>${esc(ver.hits[0]?.item?.name || "")}</b> (+${fmt(ver.bestGain)} đ) — bấm "Chạy lại kiểm chứng".`}
  </div>`);

  box.innerHTML = lines.join("");
  if ($("lblVerifyState")) $("lblVerifyState").textContent = ver.optimal ? `Đã kiểm ${fmt(state.engineIndex.items.length)} món · tối ưu ✓` : "Phát hiện món tốt hơn!";
}

function runOptimization() {
  renderGems(state.currentWeights);
  updateBlacklistBanner($("lblStageTitle")?.textContent || "");
  const res = optimizeForWeights(state.currentWeights, state.ownedIds);
  /* GẮN .score cho từng món: engine trả món "thô" (chưa có score) → trước đây
     computeTotals cộng s.score = undefined ⇒ tổng NaN ⇒ màn hình trắng số.
     Giờ tính sẵn ở đây để mọi chỗ (chip, tooltip, report) đều có điểm. */
  state.outfit = res.slots.map((it) => {
    const ref = state.itemsById?.get(it.id);
    const meta = ref || getSlotMeta(it.subtypeId, it.typeId);
    return {
      ...it,
      cat: meta.cat,
      grp: meta.grp || it.grp,
      nameVn: ref?.nameVn || it.name,
      nameEn: ref?.nameEn || "",
      nameCn: ref?.nameCn || "",
      isOwned: !state.ownedIds || state.ownedIds.has(it.id),
      score: scoreItem(it, state.currentWeights)
    };
  });
  state.rankingsBySlot = res.rankings;
  state.skillMeta = res.skillMeta;
  renderScores();
  renderWornStrip();
  if ($("lblSkillDiff") && res.skillMeta) {
    const m = res.skillMeta;
    if (m.delta > 0 && m.swappedDetails.length > 0) {
      $("lblSkillDiff").innerHTML = `<b>🎯 Đổi ${m.swappedDetails.length} món tăng +${fmt(m.delta)}đ Max Skill</b> (dồn <b>${m.target1Vn}</b>${m.target2Vn ? ` + <b>${m.target2Vn}</b>` : ""})<br><span class="muted" style="font-size:11px">Bộ Gốc: ${fmt(m.origMax)}đ → Bộ Skill: ${fmt(m.newMax)}đ · ${m.swappedDetails.slice(0, 4).join(" · ")}${m.swappedDetails.length > 4 ? ` (+${m.swappedDetails.length - 4} món)` : ""}</span>`;
    } else if ($("chkOptSkill")?.checked) {
      $("lblSkillDiff").textContent = "✅ Bộ Điểm Gốc hiện tại đã là tối ưu nhất cho Skill!";
    } else {
      $("lblSkillDiff").textContent = "👗 Đang xem chế độ Điểm Gốc (Base Score). Bật nút trên để tối ưu theo Skill.";
    }
  }
  if (state.outfit.length) showPreview(state.outfit[0]);
  renderWardrobeDrawer();
  renderOptVerify();
}

function populateStages() {
  const q = normalizeVi($("txtGlobalSearch").value.trim()), isGlobal = q.length > 0;
  const selCh = $("selChapter"), selSt = $("selStage");
  if (!isGlobal) {
    const inCat = state.stages.filter((s) => s.category === state.activeCategory);
    const chs = [...new Set(inCat.map((s) => s.chapter))];
    const prev = selCh.value;
    selCh.innerHTML = `<option value="__ALL__">📂 Tất cả (${inCat.length} ải)</option>` + chs.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (chs.includes(prev)) selCh.value = prev;
  }
  const chVal = selCh.value || "__ALL__";
  const matched = state.stages.filter((s) => isGlobal ? (s._q || s.searchKey).includes(q) : (s.category === state.activeCategory && (chVal === "__ALL__" || s.chapter === chVal)));
  const cap = isGlobal ? 600 : 2000;
  const sliced = matched.slice(0, cap);
  selSt.innerHTML = sliced.map((s) => `<option value="${s.id}">${esc(isGlobal ? s.category + " · " : "")}${esc(s.display)}</option>`).join("");
  if (sliced.length) selectStage(sliced[0].id);
}

function selectStage(id) {
  const st = state.stages.find((s) => s.id === id);
  if (!st) return;
  state.currentStage = st; state.currentWeights = st.weights;
  if (typeof syncStageNoteUI === "function") syncStageNoteUI();
  ensureRankingBucket(st.volId).then((b) => {
    if (b && state.currentStage?.id === st.id) runOptimization();
  });
  const title = `${st.stageNum ? st.stageNum + " — " : ""}${st.name}`;
  $("lblStageTitle").textContent = title;
  $("lblStageSub").textContent = st.category;
  $("lblSkillStageName").textContent = `Kỹ Năng · ${title}`;
  runOptimization();
}

/* ═══ ARENA 17, EVENTS COUNTDOWN & WARDROBE ═══ */
function renderArena17() {
  const arena = state.stages.filter((s) => s.category && s.category.startsWith("🏆"));
  const rows = arena.map((st) => {
    const opt = optimizeForWeights(st.weights, state.ownedIds, st.stageTags || null, st);
    const sim = computeTotals(opt.slots, st.weights, $("chkNoSkin").checked, st.stageTags || null, st);
    return { name: st.name, base: sim.baseScore, min: sim.minScore, max: sim.maxScore, guide: sim.timingGuide };
  }).sort((a, b) => b.max - a.max);
  const avgB = Math.round(rows.reduce((s, r) => s + r.base, 0) / Math.max(1, rows.length));
  const avgM = Math.round(rows.reduce((s, r) => s + r.max, 0) / Math.max(1, rows.length));
  $("lblArena17Meta").textContent = `Tủ đồ: ${state.wardrobeName || "Full Top 1"} · TB Gốc: ${fmt(avgB)}đ · 🔥 TB MAX: ${fmt(avgM)}đ`;
  $("arena17Body").innerHTML = rows.map((r, i) => `
    <tr><td>${i + 1}</td><td><strong>${r.name}</strong></td><td>${fmt(r.base)}</td><td>${fmt(r.min)}</td><td class="max-col">${fmt(r.max)}</td><td class="muted">${r.guide}</td></tr>
  `).join("");
  window._arena17Report = rows.map((r, i) => `${i + 1}. ${r.name} | Gốc: ${fmt(r.base)} | Sàn: ${fmt(r.min)} | MAX: ${fmt(r.max)} | ${r.guide}`).join("\n");
}

function defaultFutureIso(days) {
  const dt = new Date(Date.now() + days * 86400000), p = (n) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}T23:59`;
}
function fmtCountdown(ms) {
  if (ms <= 0) return "Đã kết thúc";
  const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sc = s % 60;
  const p = (n) => String(n).padStart(2, "0");
  return d > 0 ? `${d} ngày ${p(h)}g ${p(m)}p ${p(sc)}s` : `${p(h)}:${p(m)}:${p(sc)}`;
}

const DAILY_TASKS = [
  { id: "checkin", label: "📅 Điểm danh nhận thưởng", reward: "+Vàng/KC" },
  { id: "daily65", label: "⭐ Nhiệm vụ hàng ngày", reward: "+65 KC" },
  { id: "arena5",  label: "🏆 Khu Thi Đấu (5 lượt)", reward: "+25 Xu Sao" },
  { id: "guild5",  label: "🤝 Hội Stylist (5 lượt)", reward: "+Xu Hội" },
  { id: "tym",     label: "💖 Nhận & Tặng Tim bạn bè", reward: "+50 Tim" },
  { id: "kbc",     label: "🗳️ Bình chọn KBC", reward: "+KC/Vàng" },
  { id: "pav",     label: "🎁 Rút miễn phí Lầu", reward: "Free" }
];

function loadDiary() {
  try {
    const d = JSON.parse(localStorage.getItem("nstt_diary_v1") || "{}");
    const defGoals = [
      { id: 1, name: "🎂 Buổi Tiệc Ngọt Ngào (03.12 - 12.12)", cost: 0, endAt: "2026-12-12T23:59:59+07:00" },
      { id: 2, name: "✨ Sự Kiện Bộ Mới Tiếp Theo", cost: 3800, endAt: defaultFutureIso(12) }
    ];
    return {
      diamonds: Number(d.diamonds ?? 3500), daily65: d.daily65 !== false, monthly60: Boolean(d.monthly60), share15: d.share15 !== false,
      goals: Array.isArray(d.goals) ? d.goals.map((g, i) => ({ ...g, endAt: g.endAt || defaultFutureIso(6 + i * 7) })) : defGoals,
      dailyDate: d.dailyDate || "", dailyDone: Array.isArray(d.dailyDone) ? d.dailyDone : [], savedOutfits: Array.isArray(d.savedOutfits) ? d.savedOutfits : []
    };
  } catch { return { diamonds: 3500, daily65: true, monthly60: false, share15: true, goals: [], dailyDate: "", dailyDone: [], savedOutfits: [] }; }
}
function saveDiary(d) { try { localStorage.setItem("nstt_diary_v1", JSON.stringify(d)); } catch {} }

function renderHomeDashboard() {
  const d = loadDiary();
  const perDay = (d.daily65 ? 65 : 0) + (d.monthly60 ? 60 : 0) + (d.share15 ? 15 : 0);
  if ($("homeWardrobeVal")) $("homeWardrobeVal").textContent = state.ownedIds ? `${fmt(state.ownedIds.size)} món` : "Full Top 1";
  if ($("homeWardrobeSub")) $("homeWardrobeSub").textContent = state.ownedIds ? state.wardrobeName : `${fmt(state.stages.length || 3044)} ải · ${fmt(state.items.length || 31710)} món đồ`;
  if ($("homeDiamondVal")) $("homeDiamondVal").textContent = `${fmt(d.diamonds)} KC`;
  if ($("hdrDiaVal")) $("hdrDiaVal").textContent = fmt(d.diamonds);
  if ($("homeDiamondSub")) $("homeDiamondSub").textContent = `+${fmt(perDay)} KC/ngày · ${fmt(perDay * 7)} KC/tuần`;

  const grid = $("homeEventGrid"); if (!grid) return;
  grid.innerHTML = "";
  const goals = d.goals && d.goals.length ? d.goals : [
    { id: "def1", name: "Sự Kiện Lớn (Hell Event / Bộ Mới)", cost: 3600, endAt: defaultFutureIso(7) }
  ];
  const nowMs = Date.now();
  goals.forEach((g) => {
    const remMs = g.endAt ? Math.max(0, new Date(g.endAt).getTime() - nowMs) : 0;
    const days = Math.floor(remMs / 86400000);
    const hrs  = Math.floor((remMs % 86400000) / 3600000);
    const mins = Math.floor((remMs % 3600000) / 60000);
    const secs = Math.floor((remMs % 60000) / 1000);
    const projKC = d.diamonds + days * perDay;
    const need = Math.max(0, g.cost - d.diamonds);
    const ok = need === 0 || (remMs > 0 && projKC >= g.cost);
    const statusTxt = need === 0 ? "✅ ĐÃ ĐỦ KIM CƯƠNG" : (remMs > 0 ? (projKC >= g.cost ? `✅ Kịp trước hạn (+${fmt(projKC - g.cost)} dư)` : `⚠️ Còn thiếu ${fmt(g.cost - projKC)} KC`) : "⌛ Đã kết thúc");

    const card = document.createElement("div"); card.className = "he-card";
    card.dataset.heEnd = g.endAt || "";
    card.innerHTML = `
      <div class="he-head">
        <div class="he-title">🎀 ${g.name}</div>
        <span class="he-cost">💎 ${fmt(g.cost)} KC</span>
      </div>
      <div class="he-tiles">
        <div class="he-tile"><strong class="t-d">${String(days).padStart(2,"0")}</strong><span>Ngày</span></div>
        <div class="he-tile"><strong class="t-h">${String(hrs).padStart(2,"0")}</strong><span>Giờ</span></div>
        <div class="he-tile"><strong class="t-m">${String(mins).padStart(2,"0")}</strong><span>Phút</span></div>
        <div class="he-tile"><strong class="t-s">${String(secs).padStart(2,"0")}</strong><span>Giây</span></div>
      </div>
      <div class="he-foot">
        <span style="color:${ok ? "var(--emerald)" : "#ef4444"}">${statusTxt}</span>
        <span class="muted">Hiện có: ${fmt(d.diamonds)} KC</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function tickCountdowns() {
  const now = new Date();
  const sCfg = SERVER_CFG[state.server] || SERVER_CFG.vn;
  const offMs = sCfg.resetUtcOffset * 3600000;
  const srvNow = new Date(now.getTime() + offMs);
  const srvNext = new Date(Date.UTC(srvNow.getUTCFullYear(), srvNow.getUTCMonth(), srvNow.getUTCDate(), sCfg.resetHour, 0, 0));
  if (srvNext.getTime() <= srvNow.getTime()) srvNext.setUTCDate(srvNext.getUTCDate() + 1);
  const remResetMs = srvNext.getTime() - srvNow.getTime();
  const str = fmtCountdown(remResetMs);
  if ($("hdrResetClock")) $("hdrResetClock").textContent = str;
  if ($("cdServerResetBig")) $("cdServerResetBig").textContent = str;
  if ($("homeResetClock")) $("homeResetClock").textContent = str;
  if ($("homeDayProgress")) {
    const elapsedPct = Math.min(100, Math.max(0, Math.round(((86400000 - remResetMs) / 86400000) * 100)));
    $("homeDayProgress").style.width = `${elapsedPct}%`;
  }

  // Real-time live clock & localized date on Home Page
  if ($("homeLiveClock")) {
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    $("homeLiveClock").textContent = `${hh}:${mm}:${ss}`;
  }
  if ($("homeLiveDate")) {
    const loc = state.lang === "en" ? "en-US" : state.lang === "zh" ? "zh-CN" : "vi-VN";
    $("homeLiveDate").textContent = now.toLocaleDateString(loc, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
  }
  if ($("homeGreeting")) {
    const h = now.getHours();
    const gVi = h < 12 ? "Chào buổi sáng" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
    const gEn = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    const gZh = h < 12 ? "早上好" : h < 18 ? "下午好" : "晚上好";
    $("homeGreeting").textContent = state.lang === "en" ? `✨ ${gEn}, Stylist · Miracle Nikki VN` : state.lang === "zh" ? `✨ ${gZh}，搭配师 · 奇迹暖暖 VN` : `✨ ${gVi}, Nhà Thiết Kế · Ngôi Sao Thời Trang VN`;
  }

  // Tick 4-unit event tiles on Home
  document.querySelectorAll(".he-card[data-he-end]").forEach((card) => {
    if (!card.dataset.heEnd) return;
    const rem = Math.max(0, new Date(card.dataset.heEnd).getTime() - now.getTime());
    const d = Math.floor(rem / 86400000), h = Math.floor((rem % 86400000) / 3600000), m = Math.floor((rem % 3600000) / 60000), s = Math.floor((rem % 60000) / 1000);
    card.querySelector(".t-d").textContent = String(d).padStart(2, "0");
    card.querySelector(".t-h").textContent = String(h).padStart(2, "0");
    card.querySelector(".t-m").textContent = String(m).padStart(2, "0");
    card.querySelector(".t-s").textContent = String(s).padStart(2, "0");
  });

  document.querySelectorAll("[data-cd-end]").forEach((el) => {
    const rem = new Date(el.dataset.cdEnd).getTime() - now.getTime();
    el.textContent = rem > 0 ? `⏳ Còn ${fmtCountdown(rem)}` : "⌛ Đã hết hạn";
    el.classList.toggle("urgent", rem > 0 && rem < 86400000);
  });
}

function renderEventsView() {
  const d = loadDiary(), today = new Date().toISOString().slice(0, 10);
  if (d.dailyDate !== today) { d.dailyDate = today; d.dailyDone = []; saveDiary(d); }
  $("txtMyDiamonds").value = d.diamonds; $("chkDaily65").checked = d.daily65; $("chkMonthly60").checked = d.monthly60; $("chkShare15").checked = d.share15;
  const perDay = (d.daily65 ? 65 : 0) + (d.monthly60 ? 60 : 0) + (d.share15 ? 15 : 0);
  $("lblDiaPerDay").textContent = `+${fmt(perDay)} KC / ngày · ${fmt(perDay * 7)} KC / tuần`;

  const gWrap = $("eventGoalsList"); gWrap.innerHTML = "";
  d.goals.forEach((g) => {
    const need = Math.max(0, g.cost - d.diamonds), pct = Math.min(100, Math.round((d.diamonds / Math.max(1, g.cost)) * 100));
    const remMs = g.endAt ? (new Date(g.endAt).getTime() - Date.now()) : 0;
    const projKC = d.diamonds + Math.max(0, Math.floor(remMs / 86400000)) * perDay;
    const status = need === 0 ? "✅ ĐÃ ĐỦ KC!" : (g.endAt && remMs > 0 ? (projKC >= g.cost ? `✅ Kịp trước hạn (+${fmt(projKC - g.cost)} KC dư)` : `⚠️ Thiếu ${fmt(g.cost - projKC)} KC trước hạn`) : `⏳ Thiếu ${fmt(need)} KC`);
    const card = document.createElement("div"); card.className = "goal-card";
    card.innerHTML = `
      <div class="goal-top">
        <span>🎀 ${g.name}</span>
        <div>
          ${g.endAt ? `<span class="cd-badge" data-cd-end="${g.endAt}">⏳ ${fmtCountdown(remMs)}</span> ` : ""}
          <strong style="color:var(--gold)">${fmt(g.cost)} KC</strong>
          <button class="goal-del">✕</button>
        </div>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:var(--accent)"></div></div>
      <div class="goal-meta"><span>${status}</span><span>${pct}%</span></div>
    `;
    card.querySelector(".goal-del").addEventListener("click", () => { d.goals = d.goals.filter((x) => x.id !== g.id); saveDiary(d); renderEventsView(); });
    gWrap.appendChild(card);
  });

  const dl = $("dailyChecklist"); dl.innerHTML = "";
  const done = new Set(d.dailyDone);
  $("lblDailyProgress").textContent = `Đã xong ${done.size}/${DAILY_TASKS.length} việc hôm nay`;
  DAILY_TASKS.forEach((t) => {
    const row = document.createElement("div"); row.className = "daily-item" + (done.has(t.id) ? " done" : "");
    row.innerHTML = `<span>${done.has(t.id) ? "✅" : "⬜"} ${t.label}</span><strong style="color:var(--gold);font-size:12px">${t.reward}</strong>`;
    row.addEventListener("click", () => { if (done.has(t.id)) done.delete(t.id); else done.add(t.id); d.dailyDone = [...done]; saveDiary(d); renderEventsView(); });
    dl.appendChild(row);
  });

  const so = $("savedOutfitsList"); so.innerHTML = "";
  if (!d.savedOutfits.length) { so.innerHTML = `<div class="muted">Chưa lưu bộ đồ nào. Bấm <strong>⭐ Lưu</strong> ở Phòng Thay Đồ!</div>`; return; }
  d.savedOutfits.forEach((sv) => {
    const row = document.createElement("div"); row.className = "item-row"; row.style.gridTemplateColumns = "1fr auto";
    row.innerHTML = `<div class="row-meta"><div class="row-name">⭐ ${sv.title}</div><div class="muted">Gốc: ${fmt(sv.base)} · MAX: ${fmt(sv.max)}</div></div><div class="row-right"><button class="btn-swap">Mở</button><button class="goal-del">✕</button></div>`;
    row.querySelector(".btn-swap").addEventListener("click", () => {
      state.currentWeights = sv.weights; $("lblStageTitle").textContent = sv.title; $("lblStageSub").textContent = "⭐ Đã lưu";
      switchView("dressing"); runOptimization();
    });
    row.querySelector(".goal-del").addEventListener("click", () => { d.savedOutfits = d.savedOutfits.filter((x) => x.id !== sv.id); saveDiary(d); renderEventsView(); });
    so.appendChild(row);
  });
}

state.browseCat = "hair";
state.browseSubSlot = "all";

function renderBrowseGallery() {
  const grid = $("browseGrid"); if (!grid) return;
  const qNorm = normalizeVi($("txtBrowseSearch")?.value.trim() || "");
  const cat = state.browseCat || "hair";
  const showUnowned = $("chkShowUnowned") ? $("chkShowUnowned").checked : true;
  const showOwned   = $("chkShowOwned")   ? $("chkShowOwned").checked   : true;

  // Compute Category & Total ownership progress bars (like Screenshot_20261202-190411.png!)
  let catTot = 0, catOwn = 0, allTot = state.items.length, allOwn = 0;
  const subSlotsMap = new Map();
  for (const it of state.items) {
    const isOwn = !state.ownedIds || state.ownedIds.has(it.id);
    if (isOwn) allOwn++;
    if (it.cat === cat) {
      catTot++;
      if (isOwn) catOwn++;
      if (!subSlotsMap.has(it.slot)) subSlotsMap.set(it.slot, it.slotVn);
    }
  }
  const catPct = catTot > 0 ? Math.round((catOwn / catTot) * 100) : 0;
  const allPct = allTot > 0 ? Math.round((allOwn / allTot) * 100) : 0;
  const catNames = (I18N[state.lang || "vi"] || I18N.vi).cats;
  if ($("gwCatLabel")) $("gwCatLabel").textContent = catNames[cat] || cat;
  if ($("gwCatCount")) $("gwCatCount").textContent = `${catOwn}/${catTot}`;
  if ($("gwCatFill"))  $("gwCatFill").style.width  = `${catPct}%`;
  if ($("gwCatPct"))   $("gwCatPct").textContent   = `${catPct}%`;
  if ($("gwTotCount")) $("gwTotCount").textContent = `${allOwn}/${allTot}`;
  if ($("gwTotFill"))  $("gwTotFill").style.width  = `${allPct}%`;
  if ($("gwTotPct"))   $("gwTotPct").textContent   = `${allPct}%`;

  // Sub-category pills when category has multiple slots (Vớ / T.Sức)
  const subWrap = $("browseSubPills");
  if (subWrap) {
    if (subSlotsMap.size > 1) {
      subWrap.classList.remove("hidden");
      if (state.browseSubSlot !== "all" && !subSlotsMap.has(state.browseSubSlot)) state.browseSubSlot = "all";
      subWrap.innerHTML = `<button class="gw-sub-pill${state.browseSubSlot === "all" ? " active" : ""}" data-sub="all">Tất cả</button>` +
        [...subSlotsMap.entries()].map(([sk, lbl]) => `<button class="gw-sub-pill${state.browseSubSlot === sk ? " active" : ""}" data-sub="${sk}">${lbl}</button>`).join("");
    } else {
      subWrap.classList.add("hidden");
      state.browseSubSlot = "all";
    }
  }

  const starFilter = Number($("selBrowseStar")?.value || 0);
  const sortMode = $("selBrowseSort")?.value || "id";
  const attrFilter = $("selBrowseAttr")?.value ?? "";
  const tagFilter = $("selBrowseTag")?.value || "";
  const folderFilter = $("selBrowseFolder")?.value || "";
  const onlyFav = !!$("chkBrowseFav")?.checked;
  const onlyPosed = !!$("chkBrowsePosed")?.checked;
  const onlyDesc = !!$("chkBrowseHasDesc")?.checked;

  if (state.suitsMode && !state.activeSuitFilter) {
    $("suitRadarBar")?.classList.remove("hidden");
    renderSuitsGallery(grid, qNorm);
    return;
  }
  $("suitRadarBar")?.classList.add("hidden");

  const folderSet = (folderFilter && state.folders?.[folderFilter]) ? new Set(state.folders[folderFilter].map(Number)) : null;
  const suitSet = state.activeSuitFilter ? new Set(state.activeSuitFilter.ids.map(Number)) : null;
  const bypassCat = !!(qNorm || onlyFav || folderSet || suitSet || tagFilter || attrFilter !== "");

  const allMatched = [];
  for (const it of state.items) {
    if (!bypassCat && it.cat !== cat) continue;
    if (!bypassCat && state.browseSubSlot !== "all" && it.slot !== state.browseSubSlot) continue;
    if (suitSet && !suitSet.has(Number(it.id))) continue;
    if (folderSet && !folderSet.has(Number(it.id))) continue;
    const isOwn = !state.ownedIds || state.ownedIds.has(it.id);
    if (isOwn && !showOwned) continue;
    if (!isOwn && !showUnowned) continue;
    if (starFilter > 0 && Number(it.rarity || 0) !== starFilter) continue;
    if (attrFilter !== "" && !it.grades?.[Number(attrFilter)]) continue;
    if (tagFilter) {
      const itTags = (Engine?.getTags ? Engine.getTags(it.id) : null) || [];
      if (!itTags.includes(tagFilter)) continue;
    }
    if (onlyFav && !state.favIds?.has(Number(it.id))) continue;
    if (onlyPosed && !(Engine?.isPosed && Engine.isPosed(it.id))) continue;
    if (onlyDesc && !state.descTop?.[String(it.id)]) continue;
    if (qNorm && !(it._q ? it._q.includes(qNorm) : (normalizeVi(it.nameVn || it.name).includes(qNorm) || normalizeVi(it.nameEn || "").includes(qNorm) || String(it.nameCn || "").toLowerCase().includes(qNorm) || String(it.id).includes(qNorm)))) continue;
    allMatched.push({ it, isOwn });
  }
  if (sortMode === "star") {
    allMatched.sort((a, b) => (b.it.rarity || 0) - (a.it.rarity || 0) || a.it.id - b.it.id);
  } else if (sortMode === "top") {
    allMatched.sort((a, b) => (state.topScoring?.[String(b.it.id)]?.[0] || 0) - (state.topScoring?.[String(a.it.id)]?.[0] || 0));
  } else if (sortMode === "name") {
    allMatched.sort((a, b) => String(a.it.name).localeCompare(String(b.it.name), "vi"));
  } else if (sortMode === "score" && state.currentWeights?.some((w) => w > 0)) {
    allMatched.forEach((x) => { x._sc = scoreItem(x.it, state.currentWeights); });
    allMatched.sort((a, b) => (b._sc || 0) - (a._sc || 0));
  } else if (attrFilter !== "") {
    const ai = Number(attrFilter);
    allMatched.sort((a, b) => attrVal(b.it, ai) - attrVal(a.it, ai));
  }
  const filterKey = `${cat}|${state.browseSubSlot}|${showOwned}|${showUnowned}|${qNorm}|${starFilter}|${sortMode}|${attrFilter}|${tagFilter}|${folderFilter}|${state.activeSuitFilter?.id||""}|${onlyFav}|${onlyPosed}|${onlyDesc}`;
  if (state._browseFilterKey !== filterKey) {
    state._browseFilterKey = filterKey;
    state.browseLimit = 120;
  }
  const limit = state.browseLimit || 120;
  const list = allMatched.slice(0, limit);

  grid.innerHTML = "";
  const frag = document.createDocumentFragment();
  if (state.activeSuitFilter) {
    const sf = state.activeSuitFilter;
    const ownCnt = sf.ids.filter((id) => !state.ownedIds || state.ownedIds.has(Number(id))).length;
    const ban = document.createElement("div");
    ban.className = "suit-banner";
    ban.innerHTML = `<span>👑 Bộ <b>${esc(sf.name)}</b> (${ownCnt}/${sf.ids.length} món)</span><button class="btn-soft sm-btn" id="btnExitSuitFilter">← Về danh sách Bộ</button>`;
    ban.querySelector("button").addEventListener("click", () => { state.activeSuitFilter = null; renderBrowseGallery(); });
    frag.appendChild(ban);
  }
  list.forEach(({ it, isOwn }) => {
    // Pick item's top-2 attributes for the 2 iconic pastel oval pills
    const top2 = ATTRS.map((a, i) => ({ a, g: it.grades[i], v: attrVal(it, i) }))
      .filter((x) => x.v > 0).sort((x, y) => y.v - x.v).slice(0, 2);
    const ovalsHtml = top2.map((x) => `<span class="gw-oval a-${x.a.key}">${x.a.vn}</span>`).join("");
    const cardTags = ((Engine?.getTags ? Engine.getTags(it.id) : null) || []).slice(0, 2);
    const cardTagsHtml = cardTags.length ? `<div class="gw-card-tags">${cardTags.map((zh) => `<span class="item-mini-tag">🏷️${esc(formatTagLabel(zh))}</span>`).join("")}</div>` : "";

    const c = document.createElement("div");
    c.className = "gw-card" + (isOwn ? " owned" : " unowned") + (activeDetailItem?.id === it.id ? " selected" : "");
    const altParts = [];
    if (it.nameEn && it.nameEn !== it.name) altParts.push(it.nameEn);
    if (it.nameCn && it.nameCn !== it.name) altParts.push(it.nameCn);
    const subHtml = altParts.length ? `<div class="gw-card-sub" title="${esc(altParts.join(" · "))}">${esc(altParts.join(" · "))}</div>` : "";
    c.innerHTML = `
      <div class="gw-card-hdr">
        <span class="gw-card-id">${String(it.id).padStart(3, "0")}</span>
        <span class="gw-card-name">${it.name}</span>
      </div>
      ${subHtml}
      <div class="gw-card-body">
        <div class="gw-card-pic">
          <img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" loading="lazy" alt="" />
          <div class="gw-hearts">${"♥".repeat(Math.min(6, Math.max(1, it.rarity || 3)))}</div>
        </div>
        <div class="gw-card-right">
          <div class="gw-attr-row">${ovalsHtml}</div>
          ${cardTagsHtml}
          <div class="gw-card-foot">
            <span>${it.slotVn}</span>
            <span class="gw-own-pill ${isOwn ? "yes" : "no"}">${isOwn ? "✓" : "○"}</span>
          </div>
        </div>
      </div>
    `;
    c.addEventListener("click", () => {
      // NEVER accidentally uncheck 'Đã nhận' when clicking a card — ALWAYS show in the dedicated Detail Panel!
      grid.querySelectorAll(".gw-card.selected").forEach((x) => x.classList.remove("selected"));
      c.classList.add("selected");
      showWardrobeDetail(it);
    });
    frag.appendChild(c);
  });
  if (allMatched.length > list.length) {
    const moreWrap = document.createElement("div");
    moreWrap.className = "gw-load-more";
    moreWrap.innerHTML = `<button class="btn-primary">➕ Xem thêm 120 món (đang hiện ${fmt(list.length)} / ${fmt(allMatched.length)})</button>`;
    moreWrap.querySelector("button").addEventListener("click", () => {
      state.browseLimit = limit + 120;
      renderBrowseGallery();
    });
    frag.appendChild(moreWrap);
  }
  grid.appendChild(frag);
}

/* 44/44 Tag chuẩn chính thức trong game NSTT (VN / EN / CN) */
const ZH_TAG_TO_VN = {
  "运动系": "Vận động", "现代流行": "Pop", "pop": "Pop", "居家服": "Ở nhà",
  "中式古典": "Cổ điển", "中国风": "Cổ điển", "轻熟风": "Văn phòng", "学院系": "Học đường",
  "中性风": "Cổ xưa", "童话系": "Cổ tích", "欧式古典": "Âu cổ", "工装风": "Jeans",
  "睡衣": "Đồ ngủ", "舞者": "Dance", "英伦": "Anh quốc", "乐队风": "Rock",
  "森女系列": "Vintage", "女神系": "Nữ thần", "沐浴": "Tắm", "动物系": "Động vật",
  "雨季装备": "Mưa", "泳装": "Đồ bơi", "碎花": "Nền hoa", "防晒": "Chống nắng",
  "围裙": "Tạp dề", "医务使者": "Y tế", "晚礼服": "Dạ Hội", "兔女郎": "Nàng Thỏ",
  "哥特风": "Gothic", "大小姐": "Tiểu Thư", "女仆装": "Maid", "冬装": "Đông",
  "波西米亚": "Bohemian", "侠客联盟": "Hiệp khách", "中式现代": "Hiện đại", "现代中国风": "Hiện đại",
  "和风": "Nhật", "洛丽塔": "Lolita", "婚纱": "Áo cưới", "民国服饰": "Cận đại",
  "旗袍": "Sườn Xám", "异域风": "Ấn Độ", "民族风": "Dân tộc", "军装": "Quân phục",
  "航海风": "Thủy thủ", "未来系": "Tương lai", "潮酷风": "Trào lưu"
};
const ZH_TAG_TO_EN = {
  "运动系": "Sports", "现代流行": "POP", "pop": "POP", "居家服": "Homewear",
  "中式古典": "Chinese Classical", "中国风": "Chinese Classical", "轻熟风": "Chic", "学院系": "Preppy",
  "中性风": "Unisex", "童话系": "Fairy", "欧式古典": "European", "工装风": "Workwear",
  "睡衣": "Pajamas", "舞者": "Dancer", "英伦": "Britain", "乐队风": "Musician",
  "森女系列": "Dryad", "女神系": "Goddess", "沐浴": "Shower", "动物系": "Animal",
  "雨季装备": "Rain", "泳装": "Swimsuit", "碎花": "Floral", "防晒": "Sun Care",
  "围裙": "Apron", "医务使者": "Paramedics", "晚礼服": "Evening Gown", "兔女郎": "Bunny",
  "哥特风": "Gothic", "大小姐": "Lady", "女仆装": "Maiden", "冬装": "Winter",
  "波西米亚": "Bohemia", "侠客联盟": "Swordsman", "中式现代": "Modern China", "现代中国风": "Modern China",
  "和风": "Kimono", "洛丽塔": "Lolita", "婚纱": "Wedding", "民国服饰": "Republic of China",
  "旗袍": "Cheongsam", "异域风": "Multicultural", "民族风": "Traditional", "军装": "Army",
  "航海风": "Sailor", "未来系": "Future", "潮酷风": "Street"
};
function formatTagLabel(zh) {
  if (state.server === "cn") return zh;
  if (state.server === "en") return ZH_TAG_TO_EN[zh] || ZH_TAG_TO_VN[zh] || zh;
  return ZH_TAG_TO_VN[zh] || zh;
}
const itemDetailCache = new Map();
let activeDetailItem = null;

function renderItemLangsAndDesc(it, els) {
  const { langsEl, descEl, linksEl, obtainSecEl, topSecEl, topEl, foldersEl } = els;
  if (topSecEl && topEl) {
    const ts = state.topScoring?.[String(it.id)] || null;
    if (ts && ts[0] > 0) {
      const [tot, t1, a, c, g, s, ex] = ts;
      const pills = [`<span class="ts-pill gold">Top 3: ${tot} ải</span>`];
      if (t1 > 0) pills.push(`<span class="ts-pill gold">🥇 Top #1: ${t1}</span>`);
      if (a > 0) pills.push(`<span class="ts-pill">KTĐ: ${a}</span>`);
      if (c > 0) pills.push(`<span class="ts-pill">Đấu Hội: ${c}</span>`);
      if (g > 0) pills.push(`<span class="ts-pill">Hội: ${g}</span>`);
      if (s > 0) pills.push(`<span class="ts-pill">Truyện: ${s}</span>`);
      const exHtml = (ex && ex.length) ? `<div class="ts-ex">VD: ${ex.map(esc).join(" · ")}</div>` : "";
      topEl.innerHTML = `<div class="ts-pills">${pills.join("")}</div>${exHtml}`;
      topSecEl.classList.remove("hidden");
    } else {
      topSecEl.classList.add("hidden");
    }
  }
  if (foldersEl && state.folders) {
    const fNames = Object.keys(state.folders);
    foldersEl.innerHTML = fNames.map((fn) => {
      const inF = (state.folders[fn] || []).includes(Number(it.id));
      return `<button type="button" class="folder-chip${inF ? " active" : ""}" data-fname="${esc(fn)}">${inF ? "✓ " : "+ "}${esc(fn)}</button>`;
    }).join("");
    foldersEl.querySelectorAll(".folder-chip").forEach((b) => {
      b.addEventListener("click", () => {
        const fn = b.dataset.fname;
        const arr = state.folders[fn] || (state.folders[fn] = []);
        const id = Number(it.id);
        const ix = arr.indexOf(id);
        if (ix >= 0) arr.splice(ix, 1); else arr.push(id);
        saveJsonLS(LS_FOLDERS, state.folders);
        b.classList.toggle("active", ix < 0);
        b.textContent = (ix < 0 ? "✓ " : "+ ") + fn;
        if ($("selBrowseFolder")?.value === fn) renderBrowseGallery();
      });
    });
  }
  if (langsEl) {
    const pills = [];
    if (it.nameVn) pills.push({ code: "VN", text: it.nameVn });
    if (it.nameEn) pills.push({ code: "EN", text: it.nameEn });
    if (it.nameCn) pills.push({ code: "CN", text: it.nameCn });
    langsEl.innerHTML = pills.map((p) =>
      `<button type="button" class="lang-name-pill" data-copy="${esc(p.text)}" title="Bấm để copy tên ${p.code}"><em>${p.code}</em><span>${esc(p.text)}</span></button>`
    ).join("");
    langsEl.querySelectorAll(".lang-name-pill").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, "tên món"));
    });
  }
  if (linksEl) {
    const qWiki = encodeURIComponent(it.nameEn || it.nameVn || String(it.id));
    linksEl.innerHTML = `
      <a class="web-link-pill" href="https://annie-nikki.homes/vi/items/${it.id}" target="_blank" rel="noopener">🇻🇳 Annie VN</a>
      <a class="web-link-pill" href="https://lovenikki.fandom.com/wiki/Special:Search?query=${qWiki}" target="_blank" rel="noopener">🇺🇸 Wiki EN</a>
      <a class="web-link-pill" href="https://annie-nikki.homes/vi/items/${it.id}?server=cn" target="_blank" rel="noopener">🇨🇳 Annie CN</a>
    `;
  }
  if (obtainSecEl) obtainSecEl.classList.add("hidden");
  if (els.recipeSecEl) els.recipeSecEl.classList.add("hidden");
  if (typeof syncWebHubItem === "function") syncWebHubItem(it);
  if (!descEl) return;

  const renderDescHtml = (dv, de, dc) => {
    const mode = state.descLangMode || "all";
    const rows = [];
    if ((mode === "all" || mode === "vn") && dv) rows.push(`<div class="desc-tri-row"><span class="desc-lang-badge vn">VN</span><span>${esc(dv)}</span></div>`);
    if ((mode === "all" || mode === "en") && de) rows.push(`<div class="desc-tri-row"><span class="desc-lang-badge en">EN</span><span>${esc(de)}</span></div>`);
    if ((mode === "all" || mode === "cn") && dc) rows.push(`<div class="desc-tri-row"><span class="desc-lang-badge cn">CN</span><span>${esc(dc)}</span></div>`);
    if (rows.length) {
      descEl.innerHTML = `<div class="desc-tri-wrap">${rows.join("")}</div>`;
    } else if (dv || de || dc) {
      // Fallback if chosen single lang missing
      const fallback = dv || de || dc;
      descEl.innerHTML = `<div class="desc-tri-wrap"><div class="desc-tri-row"><span>${esc(fallback)}</span></div></div>`;
    } else {
      descEl.innerHTML = `<div class="muted" style="font-size:11.5px">Xem mô tả online:</div>`;
    }
  };

  // Immediate render from descTop while shard loads
  const topE = state.descTop?.[String(it.id)] || [];
  renderDescHtml(topE[0], topE[1], topE[2]);

  // Lazy-load full 31,710-item shard (obtain, recipes, upgrade, customize, stage_drops, version, suit)
  if (typeof loadItemDetailShard === "function") {
    loadItemDetailShard(it.id).then((det) => {
      if (!det || (activeDetailItem && activeDetailItem.id !== it.id)) return;
      renderDescHtml(det.dv || topE[0], det.de || topE[1], det.dc || topE[2]);

      // Obtain + Version + Suit + Stage Drops
      if (els.obtainEl && obtainSecEl) {
        const badges = [];
        if (det.rel) badges.push(`<span class="ver-badge">🗓️ ${esc(det.rel)}</span>`);
        if (det.fac) badges.push(`<span class="ver-badge fac">🏰 ${esc(det.fac)}</span>`);
        if (det.st) badges.push(`<span class="ver-badge suit">👑 ${esc(det.st)}</span>`);
        const lines = [];
        if (Array.isArray(det.ob)) det.ob.forEach((o) => lines.push(`<div class="ob-line">• ${esc(o)}</div>`));
        if (Array.isArray(det.dr) && det.dr.length) lines.push(`<div class="ob-line">🗺️ Rơi ở ải: <b>${det.dr.map(esc).join(", ")}</b></div>`);
        if (badges.length || lines.length) {
          els.obtainEl.innerHTML = (badges.length ? `<div style="margin-bottom:4px">${badges.join("")}</div>` : "") + lines.join("");
          obtainSecEl.classList.remove("hidden");
        }
      }

      // Crafting / Evolution / Dyeing Recipes with live owned check
      if (els.recipeEl && els.recipeSecEl) {
        const blocks = [];
        const addGrp = (title, arr) => {
          if (!Array.isArray(arr) || !arr.length) return;
          blocks.push(`<div class="recipe-grp-lbl">${title}</div>`);
          for (const [mid, qty, mname] of arr) {
            const mItem = state.itemsById?.get(Number(mid));
            const label = mItem ? mItem.name : (mname || `#${mid}`);
            const isOwn = !state.ownedIds || state.ownedIds.has(Number(mid));
            const ownHtml = state.ownedIds ? `<span class="recipe-own ${isOwn ? "yes" : "no"}">${isOwn ? "✓ Có" : "○ Thiếu"}</span>` : "";
            blocks.push(`<div class="recipe-row" data-mid="${mid}">
              <img src="${iconUrl(mid)}" onerror="__nsttImgErr(this,${mid},0)" loading="lazy" alt="" />
              <span class="recipe-row-name">${esc(label)}</span>
              <span class="recipe-qty">×${qty}</span>
              ${ownHtml}
            </div>`);
          }
        };
        addGrp("Chế tác", det.rc);
        addGrp("Tiến hóa", det.up);
        addGrp("Nhuộm", det.cu);
        if (blocks.length) {
          els.recipeEl.innerHTML = blocks.join("");
          els.recipeEl.querySelectorAll(".recipe-row").forEach((r) => {
            r.addEventListener("click", () => {
              const target = state.itemsById?.get(Number(r.dataset.mid));
              if (target) {
                if (window.innerWidth < 960 || !$("itemDetailModal")?.classList.contains("hidden")) openItemDetailModal(target);
                else showWardrobeDetail(target);
              }
            });
          });
          els.recipeSecEl.classList.remove("hidden");
        }
      }
    });
  }
}

function showWardrobeDetail(it) {
  if (!it) return;
  // On narrow screens (< 960px), open the full-screen modal; on desktop, populate the dedicated right panel!
  if (window.innerWidth < 960) { openItemDetailModal(it); return; }
  activeDetailItem = it;
  $("gwDetailEmpty")?.classList.add("hidden");
  $("gwDetailContent")?.classList.remove("hidden");

  const isOwn = !state.ownedIds || state.ownedIds.has(it.id);
  const isPose = Engine?.isPosed ? Engine.isPosed(it.id) : false;
  const sb = (it.slot === "dreamweaver" && Engine?.getSpiritBonus) ? Engine.getSpiritBonus(it) : null;

  $("gwdSlot").textContent = it.slotVn || "Trang phục";
  $("gwdPose").classList.toggle("hidden", !isPose);
  $("gwdName").textContent = it.name || `#${it.id}`;
  const img = $("gwdImg");
  img.dataset.fb = "0";
  img.onerror = () => window.__nsttImgErr(img, it.id, 1);
  img.src = fullUrl(it.id);
  if (typeof triggerFxClass === "function") triggerFxClass(img, "fx-art-pop");
  $("gwdHearts").textContent = "♥".repeat(Math.min(6, Math.max(1, it.rarity || 3)));
  $("gwdMeta").textContent = `Mã #${it.id} · ${it.rarity || 0} sao${sb ? ` · ✨ Hồn +${fmt(sb.pts)} ${sb.vn}` : ""}`;

  const attrsEl = $("gwdAttrs");
  attrsEl.innerHTML = "";
  if (sb) {
    const spb = document.createElement("div");
    spb.className = "idm-attr-chip spirit-bonus-pill";
    spb.innerHTML = `<span>✨ Hồn</span><b>+${fmt(sb.pts)} ${sb.vn}</b>`;
    attrsEl.appendChild(spb);
  }
  ATTRS.forEach((a, i) => {
    if (!it.grades?.[i]) return;
    const g = formatSubGrade(it.grades[i]);
    const rv = Math.round(attrVal(it, i));
    const chip = document.createElement("div");
    chip.className = "idm-attr-chip";
    chip.style.background = a.bg;
    chip.style.color = a.color;
    chip.innerHTML = `<span>${a.vn}</span><span class="grade-badge ${gradeBadgeClass(g)}">${g}</span><small>${fmt(rv)}đ</small>`;
    attrsEl.appendChild(chip);
  });

  const renderTags = (extraTags = []) => {
    const localTags = (Engine?.getTags ? Engine.getTags(it.id) : null) || [];
    const merged = [], seen = new Set();
    for (const t of extraTags) { const s = String(t || "").trim(); if (s && !seen.has(s.toLowerCase())) { seen.add(s.toLowerCase()); merged.push(s); } }
    for (const t of localTags) { const lbl = formatTagLabel(t); if (!seen.has(lbl.toLowerCase())) { seen.add(lbl.toLowerCase()); merged.push(lbl); } }
    $("gwdTags").innerHTML = merged.length
      ? merged.map((t) => `<span class="idm-tag-pill">🏷️ ${t}</span>`).join("")
      : `<span class="muted" style="font-size:12px">Không tag</span>`;
  };
  renderTags();

  const ownBtn = $("btnGwdToggleOwn");
  const syncOwnBtn = (ownedNow) => {
    ownBtn.textContent = ownedNow ? "✓ Đã nhận" : "○ Chưa nhận";
    ownBtn.className = ownedNow ? "btn-soft full" : "btn-primary full";
  };
  syncOwnBtn(isOwn);
  ownBtn.onclick = () => {
    if (!state.ownedIds) state.ownedIds = new Set(state.items.map((x) => x.id));
    if (state.ownedIds.has(it.id)) state.ownedIds.delete(it.id); else state.ownedIds.add(it.id);
    saveOwned(); updateWardrobeBadges(); renderBrowseGallery();
    const nowOwn = state.ownedIds.has(it.id);
    syncOwnBtn(nowOwn);
    showToast(nowOwn ? `✓ Đã thêm "${it.name}" vào Tủ Đồ!` : `○ Đã bỏ "${it.name}" khỏi Tủ Đồ`);
  };
  $("btnGwdEquip").onclick = () => { equipItem(it); switchView("dressing"); };
  const favBtn = $("btnGwdFav");
  if (favBtn) {
    const syncFav = () => {
      const isF = !!state.favIds?.has(Number(it.id));
      favBtn.textContent = isF ? "★" : "☆";
      favBtn.style.color = isF ? "#d97706" : "";
    };
    syncFav();
    favBtn.onclick = () => { toggleFavItem(it); syncFav(); };
  }
  const banBtn = $("btnGwdBan");
  if (banBtn) {
    const syncBan = () => {
      const isB = !!state.bannedIds?.has(Number(it.id));
      banBtn.textContent = isB ? "✓ Gỡ cấm" : "🚫";
      banBtn.title = isB ? "Đang cấm — bấm để gỡ" : "Cấm món này khi tối ưu";
    };
    syncBan();
    banBtn.onclick = () => { toggleBanItem(it); syncBan(); };
  }
  if ($("btnGwdCompare")) $("btnGwdCompare").onclick = () => sendToCompare(it);
  $("btnGwdCopy").onclick = () => copyText(it.name, "tên món");

  renderItemLangsAndDesc(it, {
    langsEl: $("gwdLangs"),
    descEl: $("gwdDesc"),
    linksEl: $("gwdWebLinks"),
    obtainEl: $("gwdObtain"),
    obtainSecEl: $("gwdObtainSec"),
    recipeEl: $("gwdRecipe"),
    recipeSecEl: $("gwdRecipeSec"),
    topSecEl: $("gwdTopScoreSec"),
    topEl: $("gwdTopScore"),
    foldersEl: $("gwdFolders")
  });
}

function openItemDetailModal(it) {
  const modal = $("itemDetailModal");
  if (!modal || !it) return;
  activeDetailItem = it;
  const isOwn = !state.ownedIds || state.ownedIds.has(it.id);
  const isPose = Engine?.isPosed ? Engine.isPosed(it.id) : false;
  const sb = (it.slot === "dreamweaver" && Engine?.getSpiritBonus) ? Engine.getSpiritBonus(it) : null;

  $("idmSlot").textContent = it.slotVn || "Trang phục";
  $("idmPoseBadge").classList.toggle("hidden", !isPose);
  $("idmName").textContent = it.name || `#${it.id}`;
  const img = $("idmImg");
  img.dataset.fb = "0";
  img.onerror = () => window.__nsttImgErr(img, it.id, 1);
  img.src = fullUrl(it.id);
  $("idmHearts").textContent = "♥".repeat(Math.min(6, Math.max(1, it.rarity || 3)));
  $("idmMeta").textContent = `Mã #${it.id} · ${it.rarity || 0} sao${sb ? ` · ✨ Hồn +${fmt(sb.pts)} ${sb.vn}` : ""}`;

  // 5 Attributes with authentic NSTT pastel colors + exact grade + raw game value
  const attrsEl = $("idmAttrs");
  attrsEl.innerHTML = "";
  if (sb) {
    const spb = document.createElement("div");
    spb.className = "idm-attr-chip spirit-bonus-pill";
    spb.innerHTML = `<span>✨ Kỹ năng Hồn</span><b>+${fmt(sb.pts)} ${sb.vn}</b>`;
    attrsEl.appendChild(spb);
  }
  ATTRS.forEach((a, i) => {
    if (!it.grades?.[i]) return;
    const g = formatSubGrade(it.grades[i]);
    const rv = Math.round(attrVal(it, i));
    const chip = document.createElement("div");
    chip.className = "idm-attr-chip";
    chip.style.background = a.bg;
    chip.style.color = a.color;
    chip.innerHTML = `<span>${a.vn}</span><span class="grade-badge ${gradeBadgeClass(g)}">${g}</span><small>${fmt(rv)}đ</small>`;
    attrsEl.appendChild(chip);
  });

  // Render local real tags immediately
  const renderTags = (extraTags = []) => {
    const localTags = (Engine?.getTags ? Engine.getTags(it.id) : null) || [];
    const merged = [];
    const seen = new Set();
    for (const t of extraTags) { const s = String(t || "").trim(); if (s && !seen.has(s.toLowerCase())) { seen.add(s.toLowerCase()); merged.push(s); } }
    for (const t of localTags) { const lbl = formatTagLabel(t); if (!seen.has(lbl.toLowerCase())) { seen.add(lbl.toLowerCase()); merged.push(lbl); } }
    $("idmTags").innerHTML = merged.length
      ? merged.map((t) => `<span class="idm-tag-pill">🏷️ ${t}</span>`).join("")
      : `<span class="muted" style="font-size:12px">Không tag</span>`;
  };
  renderTags();

  const ownBtn = $("btnIdmToggleOwn");
  ownBtn.textContent = isOwn ? "✓ Đã nhận (Bấm để bỏ)" : "○ Chưa nhận (Bấm để thêm)";
  ownBtn.onclick = () => {
    if (!state.ownedIds) state.ownedIds = new Set(state.items.map((x) => x.id));
    if (state.ownedIds.has(it.id)) state.ownedIds.delete(it.id); else state.ownedIds.add(it.id);
    saveOwned(); updateWardrobeBadges(); renderBrowseGallery();
    const nowOwn = state.ownedIds.has(it.id);
    ownBtn.textContent = nowOwn ? "✓ Đã nhận (Bấm để bỏ)" : "○ Chưa nhận (Bấm để thêm)";
    showToast(nowOwn ? `✓ Đã thêm "${it.name}" vào Tủ Đồ!` : `○ Đã gỡ "${it.name}" khỏi Tủ Đồ`);
  };
  $("btnIdmEquip").onclick = () => {
    equipItem(it);
    modal.classList.add("hidden");
    switchView("dressing");
  };
  $("btnIdmCopy").onclick = () => copyText(it.name, "tên món");

  renderItemLangsAndDesc(it, {
    langsEl: $("idmLangs"),
    descEl: $("idmDesc"),
    linksEl: $("idmWebLinks"),
    obtainEl: $("idmObtain"),
    obtainSecEl: $("idmObtainSec"),
    recipeEl: $("idmRecipe"),
    recipeSecEl: $("idmRecipeSec"),
    topSecEl: $("idmTopScoreSec"),
    topEl: $("idmTopScore")
  });
  modal.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const m = $("itemDetailModal");
  $("btnCloseItemDetail")?.addEventListener("click", () => m?.classList.add("hidden"));
  m?.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") m?.classList.add("hidden"); });
});

function wardrobeStorageKey(srv = state.server) {
  return srv === "vn" ? "nstt_owned_ids" : `nstt_owned_ids_${srv}`;
}
function loadOwnedForServer(srv = state.server) {
  try {
    const raw = localStorage.getItem(wardrobeStorageKey(srv));
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length > 0) {
        state.ownedIds = new Set(arr);
        state.wardrobeName = localStorage.getItem(`nstt_wardrobe_name_${srv}`) || localStorage.getItem("nstt_wardrobe_name") || `${arr.length} món`;
        updateWardrobeBadges();
        return;
      }
    }
  } catch {}
  state.ownedIds = null;
  state.wardrobeName = "";
  updateWardrobeBadges();
}
function saveOwned() {
  try {
    const key = wardrobeStorageKey(state.server);
    if (state.ownedIds?.size > 0) {
      localStorage.setItem(key, JSON.stringify([...state.ownedIds]));
      localStorage.setItem(`nstt_wardrobe_name_${state.server}`, state.wardrobeName || `${state.ownedIds.size} món`);
    } else {
      localStorage.removeItem(key);
      localStorage.removeItem(`nstt_wardrobe_name_${state.server}`);
    }
  } catch {}
  if (typeof syncAllViews === "function") setTimeout(() => syncAllViews("wardrobe"), 0);
}

async function switchServer(srv, silent = false) {
  const next = SERVER_CFG[srv] ? srv : "vn";
  state.server = next;
  localStorage.setItem("nstt_server", next);
  if ($("selServer")) $("selServer").value = next;

  if (!state.stagesByServer[next]) {
    if (next === "cn") {
      try {
        const cnRes = await fetch("data/stages_cn.json").then((r) => r.json());
        state.stagesByServer.cn = parseStagesForServer(cnRes, "cn");
      } catch { state.stagesByServer.cn = state.stagesByServer.vn || []; }
    } else if (next === "en" && state._rawStagesVn) {
      state.stagesByServer.en = parseStagesForServer(state._rawStagesVn, "en");
    }
  }
  if (state.stagesByServer[next]?.length) state.stages = state.stagesByServer[next];

  if (next === "cn" && !state.namesCn) {
    try { state.namesCn = await fetch("data/names_cn.json").then((r) => r.json()); } catch { state.namesCn = {}; }
  }
  if (next === "en" && !state.namesEn) {
    try { state.namesEn = await fetch("data/names_en.json").then((r) => r.json()); } catch { state.namesEn = {}; }
  }
  const pickLangName = (it) => {
    if (next === "cn") return it.nameCn || state.namesCn?.[it.id] || it.nameVn;
    if (next === "en") return it.nameEn || state.namesEn?.[it.id] || it.nameVn;
    return it.nameVn;
  };
  for (const it of state.items) {
    it.name = pickLangName(it);
  }
  if (state.engineIndex?.items) {
    for (const it of state.engineIndex.items) {
      const ref = state.itemsById.get(it.id);
      it.name = ref ? ref.name : it.name;
    }
  }

  loadOwnedForServer(next);
  applyLang(SERVER_CFG[next].lang);
  // Sync selCategory dropdown options to exact categories present in this server!
  const selCat = $("selCategory");
  const availCats = [...new Set(state.stages.map((s) => s.category))];
  if (selCat && availCats.length) {
    selCat.innerHTML = availCats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    if (!availCats.includes(state.activeCategory)) state.activeCategory = availCats[0];
    selCat.value = state.activeCategory;
  }
  populateStages();
  if ($("view-wardrobe")?.classList.contains("active")) renderBrowseGallery();
  if ($("view-arena17")?.classList.contains("active")) renderArena17();
  tickCountdowns();
  if (typeof syncAllViews === "function") syncAllViews("server");
  if (!silent) showToast(`🌐 Đã chuyển sang ${SERVER_CFG[next].label} (${fmt(state.stages.length)} ải)!`);
}
function updateWardrobeBadges() {
  if (state.ownedIds?.size > 0) {
    $("lblSidebarWardrobe").textContent = `Tủ: ${fmt(state.ownedIds.size)} món`;
    $("lblWardrobePill").textContent = `👗 ${fmt(state.ownedIds.size)} món`;
    $("btnClearWardrobe").classList.remove("hidden");
  } else {
    $("lblSidebarWardrobe").textContent = "Nạp clothes_date";
    $("lblWardrobePill").textContent = "🏆 Full Top 1";
    $("btnClearWardrobe").classList.add("hidden");
  }
}

function switchView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-item[data-view]").forEach((b) => b.classList.remove("active"));
  $(`view-${name}`)?.classList.add("active");
  document.querySelector(`.nav-item[data-view="${name}"]`)?.classList.add("active");
  $("sidebar").classList.remove("open");
  if (name === "home") renderHomeDashboard();
  if (name === "arena17") renderArena17();
  if (name === "events") { renderEventsView(); if (typeof renderEventsCatalog === "function") renderEventsCatalog(); }
  if (name === "wardrobe") renderBrowseGallery();
  if (name === "compare") renderCompareView();
}

/* ═══ MỤC 7: SO SÁNH 2 MÓN ĐỒ (31.710 MÓN · ẢNH HD · 10 THUỘC TÍNH · ĐIỂM ẢI · TAG) ═══ */
let cmpItemA = null;
let cmpItemB = null;

function sendToCompare(it) {
  if (!it) return;
  if (!cmpItemA || (cmpItemA && cmpItemB)) {
    cmpItemA = it;
    if ($("txtCmpA")) $("txtCmpA").value = `${it.name} (#${it.id})`;
  } else {
    cmpItemB = it;
    if ($("txtCmpB")) $("txtCmpB").value = `${it.name} (#${it.id})`;
  }
  switchView("compare");
  renderCompareView();
  showToast(`⚖️ Đã đưa "${it.name}" vào bảng So Sánh!`);
}

function searchItemsForCompare(q) {
  const qNorm = normalizeVi((q || "").trim());
  if (!qNorm) return [];
  const res = [];
  for (const it of state.items) {
    if (it._q ? it._q.includes(qNorm) : (normalizeVi(it.nameVn || it.name).includes(qNorm) || normalizeVi(it.nameEn || "").includes(qNorm) || String(it.nameCn || "").toLowerCase().includes(qNorm) || String(it.id).includes(qNorm))) {
      res.push(it);
      if (res.length >= 20) break;
    }
  }
  return res;
}

function bindComparePicker(inputId, ddId, side) {
  const inp = $(inputId), dd = $(ddId);
  if (!inp || !dd) return;
  const run = debounce(() => {
    const hits = searchItemsForCompare(inp.value);
    if (!hits.length) { dd.classList.add("hidden"); dd.innerHTML = ""; return; }
    dd.innerHTML = hits.map((it) => {
      const pTag = Engine?.isPosed?.(it.id) ? `<span class="pose-tag">🎭 Dáng ĐB</span>` : "";
      return `<div class="cmp-dd-item" data-id="${it.id}">
        <img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" alt="" />
        <div class="cmp-dd-meta"><b>${esc(it.name)}</b>${pTag}<small>${it.slotVn} · #${it.id} · ${"♥".repeat(Math.min(6, it.rarity || 3))}</small></div>
      </div>`;
    }).join("");
    dd.classList.remove("hidden");
    dd.querySelectorAll(".cmp-dd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const picked = state.itemsById?.get(Number(el.dataset.id));
        if (!picked) return;
        if (side === "A") cmpItemA = picked; else cmpItemB = picked;
        inp.value = `${picked.name} (#${picked.id})`;
        dd.classList.add("hidden");
        renderCompareView();
      });
    });
  }, 80);
  inp.addEventListener("input", run);
  inp.addEventListener("focus", run);
  document.addEventListener("click", (e) => { if (!e.target.closest(".cmp-picker")) dd.classList.add("hidden"); });
}

function renderCompareView() {
  const wrap = $("cmpResultWrap");
  if (!wrap) return;
  if ($("lblCmpStageHint")) {
    $("lblCmpStageHint").textContent = state.currentStage ? `Ải: ${state.currentStage.name}` : "Đang so theo trọng số hiện tại";
  }
  if (!cmpItemA && !cmpItemB) return;

  const w10 = state.currentWeights || [];
  const scA = cmpItemA ? scoreItem(cmpItemA, w10) : 0;
  const scB = cmpItemB ? scoreItem(cmpItemB, w10) : 0;
  const diff = scA - scB;

  const cardHtml = (it, label, sc, isWinner) => {
    if (!it) return `<div class="cmp-card empty"><div class="muted">Chưa chọn ${label}</div></div>`;
    const isPose = Engine?.isPosed?.(it.id);
    const sb = (it.slot === "dreamweaver" && Engine?.getSpiritBonus) ? Engine.getSpiritBonus(it) : null;
    const tags = ((Engine?.getTags ? Engine.getTags(it.id) : null) || []).map((t) => ZH_TAG_TO_VN[t] || t);
    return `<div class="cmp-card${isWinner ? " winner" : ""}">
      <div class="cmp-card-top">
        <span class="slot-tag">${esc(it.slotVn)}</span>
        ${isPose ? `<span class="pose-tag">🎭 Dáng ĐB (Bỏ Da)</span>` : `<span class="muted" style="font-size:11px">👗 Dáng thường</span>`}
      </div>
      <div class="cmp-art"><img src="${fullUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},1)" alt="" /></div>
      <h3 class="cmp-title">${esc(it.name)}</h3>
      ${(it.nameEn || it.nameCn) ? `<div class="gw-card-sub" style="text-align:center;margin-bottom:3px">${esc([it.nameEn, it.nameCn].filter(Boolean).join(" · "))}</div>` : ""}
      <div class="gwd-hearts">${"♥".repeat(Math.min(6, Math.max(1, it.rarity || 3)))}</div>
      <div class="muted" style="font-size:11.5px;text-align:center">#${it.id}${sb ? ` · ✨ Hồn +${fmt(sb.pts)} ${sb.vn}` : ""}</div>
      <div class="cmp-stage-score">${fmt(sc)}<span>đ trên ải</span></div>
      <div class="idm-tags-wrap" style="justify-content:center;margin-top:6px">${tags.length ? tags.map((t) => `<span class="idm-tag-pill">🏷️ ${esc(t)}</span>`).join("") : `<span class="muted" style="font-size:11px">Không tag</span>`}</div>
    </div>`;
  };

  let verdictHtml = "";
  if (cmpItemA && cmpItemB) {
    if (diff > 0) verdictHtml = `<div class="cmp-verdict win-a">🏆 <b>${esc(cmpItemA.name)}</b> mạnh hơn <b class="delta-pos">+${fmt(diff)}đ</b> trên ải hiện tại!</div>`;
    else if (diff < 0) verdictHtml = `<div class="cmp-verdict win-b">🏆 <b>${esc(cmpItemB.name)}</b> mạnh hơn <b class="delta-pos">+${fmt(Math.abs(diff))}đ</b> trên ải hiện tại!</div>`;
    else verdictHtml = `<div class="cmp-verdict">⚖️ Hai món <b>bằng điểm nhau</b> (${fmt(scA)}đ) trên ải hiện tại!</div>`;
  }

  // Attribute-by-attribute diff table
  const rowsHtml = ATTRS.map((a, i) => {
    const gA = cmpItemA?.grades?.[i] ? formatSubGrade(cmpItemA.grades[i]) : "";
    const gB = cmpItemB?.grades?.[i] ? formatSubGrade(cmpItemB.grades[i]) : "";
    if (!gA && !gB) return "";
    const vA = cmpItemA ? Math.round(attrVal(cmpItemA, i)) : 0;
    const vB = cmpItemB ? Math.round(attrVal(cmpItemB, i)) : 0;
    const d = vA - vB;
    const dHtml = (cmpItemA && cmpItemB) ? (d > 0 ? `<span class="delta-pos">+${fmt(d)}</span>` : d < 0 ? `<span class="delta-neg">-${fmt(Math.abs(d))}</span>` : `<span class="delta-zero">0</span>`) : "";
    const isStageAttr = (w10[i] || 0) > 0;
    return `<div class="cmp-row${isStageAttr ? " stage-hit" : ""}">
      <div class="cmp-cell left${vA > vB && cmpItemB ? " best" : ""}">${gA ? `<span class="grade-badge ${gradeBadgeClass(gA)}">${gA}</span> <b>${fmt(vA)}</b>` : `<span class="muted">—</span>`}</div>
      <div class="cmp-mid"><span class="attr-gem" style="background:${a.bg};color:${a.color}">${a.vn}${isStageAttr ? ` ${w10[i]}%` : ""}</span>${dHtml}</div>
      <div class="cmp-cell right${vB > vA && cmpItemA ? " best" : ""}">${gB ? `<b>${fmt(vB)}</b> <span class="grade-badge ${gradeBadgeClass(gB)}">${gB}</span>` : `<span class="muted">—</span>`}</div>
    </div>`;
  }).join("");

  wrap.innerHTML = `
    ${verdictHtml}
    <div class="cmp-cards-pair">
      ${cardHtml(cmpItemA, "Món A", scA, cmpItemA && cmpItemB && diff > 0)}
      ${cardHtml(cmpItemB, "Món B", scB, cmpItemA && cmpItemB && diff < 0)}
    </div>
    <div class="cmp-table">
      <div class="idm-lbl" style="margin-bottom:8px">So sánh thuộc tính</div>
      ${rowsHtml || `<div class="muted">Chọn 2 món để so sánh.</div>`}
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  bindComparePicker("txtCmpA", "ddCmpA", "A");
  bindComparePicker("txtCmpB", "ddCmpB", "B");
  $("btnCmpSwap")?.addEventListener("click", () => {
    const tmp = cmpItemA; cmpItemA = cmpItemB; cmpItemB = tmp;
    if ($("txtCmpA")) $("txtCmpA").value = cmpItemA ? `${cmpItemA.name} (#${cmpItemA.id})` : "";
    if ($("txtCmpB")) $("txtCmpB").value = cmpItemB ? `${cmpItemB.name} (#${cmpItemB.id})` : "";
    renderCompareView();
  });
});

function initUI() {
  for (let lv = 9; lv >= 0; lv--) {
    $("selSmileLv").innerHTML += `<option value="${lv}">${lv === 0 ? "Tắt (0%)" : `Lv.${lv} (+${Math.round(SMILE_PCT[lv] * 100)}%)`}</option>`;
    $("selCharmLv").innerHTML += `<option value="${lv}">${lv === 0 ? "Tắt (0%)" : `Lv.${lv} (+${Math.round(CHARM_PCT[lv] * 100)}%)`}</option>`;
  }
  $("selSmileLv").value = "9"; $("selCharmLv").value = "9";

  document.querySelectorAll(".nav-item[data-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  $("btnMenuToggle").addEventListener("click", () => $("sidebar").classList.toggle("open"));
  $("btnGoSkills").addEventListener("click", () => switchView("skills"));
  $("btnBackDressing").addEventListener("click", () => switchView("dressing"));
  $("btnHeaderCountdown").addEventListener("click", () => switchView("events"));

  const nations = ["nation-diary", "nation-apple", "nation-lilith", "nation-cloud", "nation-pigeon", "nation-wasteland"];
  const setNation = (n) => {
    nations.forEach((c) => document.body.classList.remove(c));
    if (n) document.body.classList.add(n);
    document.querySelectorAll(".nation-dot").forEach((d) => d.classList.toggle("active", d.dataset.nation === n));
    localStorage.setItem("nstt_nation", n || "");
  };
  $("nationGrid").addEventListener("click", (e) => { const d = e.target.closest(".nation-dot"); if (d) setNation(d.dataset.nation); });
  setNation(localStorage.getItem("nstt_nation") || "");

  const setDark = (on) => { document.body.classList.toggle("dark", on); $("btnDarkToggle").textContent = on ? "☀️ Chế độ Sáng" : "🌙 Chế độ Đêm Tinh Tú"; localStorage.setItem("nstt_dark", on ? "1" : "0"); };
  $("btnDarkToggle").addEventListener("click", () => setDark(!document.body.classList.contains("dark")));
  setDark(localStorage.getItem("nstt_dark") === "1");

  $("selCategory").addEventListener("change", (e) => { state.activeCategory = e.target.value; $("txtGlobalSearch").value = ""; populateStages(); });
  $("selChapter").addEventListener("change", populateStages);
  $("selStage").addEventListener("change", (e) => selectStage(e.target.value));
  $("txtGlobalSearch").addEventListener("input", debounce(() => { if (!$("view-dressing").classList.contains("active")) switchView("dressing"); populateStages(); }, 90));

  document.querySelectorAll(".w-tab").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".w-tab").forEach((x) => x.classList.remove("active")); b.classList.add("active");
    state.activeWTab = b.dataset.wtab; renderWardrobeDrawer();
    if (state.activeWTab === "search" || state.activeWTab === "suits") setTimeout(() => $("txtIngameItemSearch")?.focus(), 40);
  }));
  $("catRibbon").addEventListener("click", (e) => {
    const b = e.target.closest(".r-cat"); if (!b) return;
    document.querySelectorAll(".r-cat").forEach((x) => x.classList.remove("active")); b.classList.add("active");
    state.activeCatRibbon = b.dataset.cat;
    if (state.activeWTab !== "search") {
      state.activeWTab = "outfit";
      document.querySelectorAll(".w-tab").forEach((x) => x.classList.toggle("active", x.dataset.wtab === "outfit"));
    }
    renderWardrobeDrawer();
  });
  $("chkAltOwned").addEventListener("change", renderWardrobeDrawer);
  $("chkShowPts")?.addEventListener("change", renderWardrobeDrawer);

  ["selSmileLv", "selCharmLv", "selSmileCasts", "selSkillAttr1", "selSkillAttr2"].forEach((id) => $(id)?.addEventListener("change", () => runOptimization()));
  $("selGuildBonus").addEventListener("change", renderScores);
  function syncOptModeBtn() {
    const btn = $("btnToggleOptMode");
    const isSk = !!$("chkOptSkill")?.checked;
    if (btn) {
      btn.textContent = isSk ? "⚡ Skill" : "🎯 Base";
      btn.classList.toggle("active", isSk);
    }
  }
  syncOptModeBtn();
  $("btnToggleOptMode")?.addEventListener("click", () => {
    const chk = $("chkOptSkill");
    if (!chk) return;
    chk.checked = !chk.checked;
    syncOptModeBtn();
    runOptimization();
    showToast(chk.checked ? "⚡ Đã chuyển sang Tối ưu theo Skill!" : "🎯 Đã chuyển về chế độ Base (khớp Annie Nikki)");
  });
  $("chkOptSkill").addEventListener("change", () => {
    syncOptModeBtn();
    runOptimization();
    showToast($("chkOptSkill").checked ? "⚡ Đã bật Tối ưu chọn đồ theo Skill!" : "🎯 Đã chuyển về bộ Điểm Gốc (Base)");
  });
  $("chkNoSkin").addEventListener("change", () => { runOptimization(); });
  $("txtEnemyScore").addEventListener("input", updateVerdict);

  // Sync NikkiCalc 5 dual-pole custom sliders (-100..+100)
  for (let i = 0; i < 5; i++) {
    const sl = $(`cwSlide${i}`), nm = $(`cwNum${i}`);
    if (sl && nm) {
      sl.addEventListener("input", () => { nm.value = sl.value; });
      nm.addEventListener("input", () => { sl.value = Math.max(-100, Math.min(100, Number(nm.value || 0))); });
    }
  }

  $("btnOptAcc").addEventListener("click", () => {
    const core = state.outfit.filter((s) => CORE_SLOTS.has(s.slot));
    const stTags = state.currentStage?.stageTags || null;
    const accTagOf = (x) => (stTags && Engine?.getStageTagBonus) ? Math.min(x.score, Engine.getStageTagBonus(x, stTags)) : 0;
    const accs = state.outfit.filter((s) => !CORE_SLOTS.has(s.slot))
      .sort((a, b) => ((b.score - accTagOf(b)) * 0.4 + accTagOf(b)) - ((a.score - accTagOf(a)) * 0.4 + accTagOf(a)));
    const sumMain = core.reduce((s, x) => s + x.score, 0);
    const evalK = (k) => {
      let aAttr = 0, aTag = 0;
      for (let i = 0; i < k; i++) { const tb = accTagOf(accs[i]); aAttr += accs[i].score - tb; aTag += tb; }
      return Math.round(sumMain + aAttr * accPenaltyMult(k) + aTag);
    };
    const orig = evalK(accs.length);
    let bestK = accs.length, bestTot = orig;
    for (let k = 1; k <= accs.length; k++) { const tot = evalK(k); if (tot > bestTot) { bestTot = tot; bestK = k; } }
    if (bestK < accs.length && bestTot > orig) { state.outfit = [...core, ...accs.slice(0, bestK)]; renderScores(); renderWornStrip(); renderWardrobeDrawer(); showToast(`🔥 Bỏ ${accs.length - bestK} PK yếu → +${fmt(bestTot - orig)}đ!`); }
    else showToast(`✅ Số phụ kiện (${accs.length} món) đã tối ưu nhất!`);
  });

  $("btnCalcCustom").addEventListener("click", () => {
    const w = new Array(10).fill(0);
    for (let i = 0; i < 5; i++) {
      const val = Number($(`cwNum${i}`)?.value || 0);
      if (val < 0) w[i * 2] = Math.abs(val);
      else if (val > 0) w[i * 2 + 1] = val;
    }
    if (w.every((x) => x === 0)) { showToast("⚠️ Hãy kéo ít nhất 1 thanh thuộc tính khác 0!"); return; }
    const stageTags = {};
    const t1 = $("selCustomTag1")?.value || "", v1 = Number($("numCustomTag1")?.value || 0);
    const t2 = $("selCustomTag2")?.value || "", v2 = Number($("numCustomTag2")?.value || 0);
    if (t1 && v1 > 0) stageTags[t1] = v1;
    if (t2 && v2 > 0) stageTags[t2] = v2;
    const hasTags = Object.keys(stageTags).length > 0;
    const nm = ($("txtCustomStageName")?.value || "").trim() || "Ải Tự Nhập";
    state.currentStage = { id: "__custom__", volId: "custom", name: nm, category: "🎚️ Tùy chỉnh", stageTags: hasTags ? stageTags : null, weights: w };
    state.currentWeights = w;
    $("lblStageTitle").textContent = nm;
    $("lblStageSub").textContent = hasTags ? "🎚️ Tùy chỉnh + Tag" : "🎚️ Tùy chỉnh";
    switchView("dressing"); runOptimization(); showToast(`✨ Đã tính "${nm}"${hasTags ? " (kèm thưởng Tag!)" : ""}!`);
  });

  // Language Picker (Tiếng Việt / English / 中文)
  $("langPickerBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    applyLang(b.dataset.lang);
    showToast(b.dataset.lang === "en" ? "🇺🇸 Switched to English!" : b.dataset.lang === "zh" ? "🇨🇳 已切换为中文!" : "🇻🇳 Đã chuyển sang Tiếng Việt!");
  });
  applyLang(localStorage.getItem("nstt_lang") || "vi");

  $("btnSaveOutfitDiary").addEventListener("click", () => {
    const d = loadDiary(), sim = state.lastSim || { baseScore: 0, maxScore: 0 }, title = $("lblStageTitle").textContent;
    d.savedOutfits.unshift({ id: Date.now(), title, base: sim.baseScore, max: sim.maxScore, weights: [...state.currentWeights], itemIds: state.outfit.map((x) => x.id) });
    d.savedOutfits = d.savedOutfits.slice(0, 30); saveDiary(d); showToast(`⭐ Đã lưu bộ "${title}" (${state.outfit.length} món)!`);
  });

  // ═══ v9 SETTINGS MODAL · STAGE BACKGROUNDS · FONT SIZE · QUICK DRESS-UP · IN-GAME SEARCH ═══
  const modal = $("settingsModal");
  const openSet = () => {
    if ($("lblSettingsWardrobeInfo")) $("lblSettingsWardrobeInfo").textContent = state.ownedIds ? `Đang dùng: ${state.wardrobeName}` : "Đang dùng: Full Top 1 Server VN";
    modal?.classList.remove("hidden");
  };
  const closeSet = () => modal?.classList.add("hidden");
  $("btnOpenSettings")?.addEventListener("click", openSet);
  $("btnCloseSettings")?.addEventListener("click", closeSet);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeSet(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSet(); });

  // 7 Scenic Stage Backgrounds + Custom Upload
  const BG_LIST = ["default", "sakura", "cloud", "lilith", "starry", "sunset", "minimal"];
  const BG_NAMES = { default: "Phòng Hồng", sakura: "Vườn Anh Đào", cloud: "Cung Vân Đoan", lilith: "Rừng Lilith", starry: "Biển Sao Đêm", sunset: "Hoàng Hôn", minimal: "Trắng Kem" };
  const applyStageBg = (bgKey, customDataUrl = null) => {
    const card = $("nikkiStageCard"); if (!card) return;
    BG_LIST.forEach((k) => card.classList.remove("bg-" + k));
    if (customDataUrl) {
      card.style.backgroundImage = `linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.35)), url("${customDataUrl}")`;
      $("btnResetCustomBg")?.classList.remove("hidden");
      try { localStorage.setItem("nstt_custom_bg", customDataUrl); } catch {}
    } else {
      card.style.backgroundImage = "";
      if (bgKey && bgKey !== "default") card.classList.add("bg-" + bgKey);
      $("btnResetCustomBg")?.classList.add("hidden");
      localStorage.removeItem("nstt_custom_bg");
      localStorage.setItem("nstt_stage_bg", bgKey || "default");
    }
    state.stageBg = bgKey || "default";
    document.querySelectorAll("#bgPickerGrid .bg-swatch").forEach((b) => b.classList.toggle("active", !customDataUrl && b.dataset.bg === state.stageBg));
  };
  const savedCustomBg = localStorage.getItem("nstt_custom_bg");
  applyStageBg(localStorage.getItem("nstt_stage_bg") || "default", savedCustomBg || null);
  $("bgPickerGrid")?.addEventListener("click", (e) => {
    const b = e.target.closest(".bg-swatch"); if (!b) return;
    applyStageBg(b.dataset.bg, null);
    showToast(`🖼️ Đã đổi nền: ${BG_NAMES[b.dataset.bg] || b.dataset.bg}`);
  });
  $("btnCycleBg")?.addEventListener("click", () => {
    const next = BG_LIST[(BG_LIST.indexOf(state.stageBg || "default") + 1) % BG_LIST.length];
    applyStageBg(next, null);
    showToast(`🖼️ Nền: ${BG_NAMES[next]}`);
  });
  $("fileCustomBg")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => { applyStageBg("custom", reader.result); showToast("🖼️ Đã đặt ảnh nền sân khấu từ máy!"); };
    reader.readAsDataURL(f);
    e.target.value = "";
  });
  $("btnResetCustomBg")?.addEventListener("click", () => { applyStageBg("default", null); showToast("🖼️ Đã quay lại nền mặc định!"); });

  // Font Size A- / A / A+
  const applyFs = (fs) => {
    document.documentElement.classList.remove("fs-sm", "fs-lg");
    if (fs === "sm" || fs === "lg") document.documentElement.classList.add("fs-" + fs);
    localStorage.setItem("nstt_fs", fs);
    document.querySelectorAll("#fontSizeBtns button").forEach((b) => b.classList.toggle("active", b.dataset.fs === fs));
  };
  applyFs(localStorage.getItem("nstt_fs") || "md");
  $("fontSizeBtns")?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) applyFs(b.dataset.fs); });

  // ═══ v16 TRÀN VIỀN · ĐỔI FONT · MÀU/ẢNH NỀN TOÀN TRANG · NHẠC NỀN BGM ═══
  const applyLayout = (mode) => {
    const isFull = mode !== "boxed";
    document.body.classList.toggle("layout-full", isFull);
    localStorage.setItem("nstt_layout", isFull ? "full" : "boxed");
    document.querySelectorAll("#layoutModeBtns button").forEach((b) => b.classList.toggle("active", b.dataset.layout === (isFull ? "full" : "boxed")));
  };
  applyLayout(localStorage.getItem("nstt_layout") || "full");
  $("layoutModeBtns")?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { applyLayout(b.dataset.layout); showToast(b.dataset.layout === "full" ? "🖥️ Đã bật chế độ Tràn viền!" : "🖥️ Đã chuyển bố cục Gọn giữa"); } });

  const applyFont = (f) => {
    document.body.classList.remove("font-kawaii", "font-classic", "font-modern");
    if (f && f !== "default") document.body.classList.add("font-" + f);
    if ($("selFontFamily")) $("selFontFamily").value = f || "default";
    localStorage.setItem("nstt_font", f || "default");
  };
  applyFont(localStorage.getItem("nstt_font") || "default");
  $("selFontFamily")?.addEventListener("change", (e) => { applyFont(e.target.value); showToast("🔠 Đã đổi kiểu font chữ!"); });

  const applyPageColor = (hex) => {
    if (hex) {
      document.body.style.setProperty("--bg", hex);
      document.body.style.backgroundColor = hex;
      if ($("inpPageBgColor")) $("inpPageBgColor").value = hex;
      localStorage.setItem("nstt_page_bg_color", hex);
    } else {
      document.body.style.removeProperty("--bg");
      document.body.style.backgroundColor = "";
      localStorage.removeItem("nstt_page_bg_color");
    }
  };
  if (localStorage.getItem("nstt_page_bg_color")) applyPageColor(localStorage.getItem("nstt_page_bg_color"));
  let bgRaf = 0;
  $("inpPageBgColor")?.addEventListener("input", (e) => {
    const val = e.target.value;
    if (bgRaf) return;
    bgRaf = requestAnimationFrame(() => { bgRaf = 0; applyPageColor(val); });
  });
  $("btnResetPageBg")?.addEventListener("click", () => { applyPageColor(""); showToast("🎨 Đã khôi phục màu nền mặc định!"); });

  const applyPageWallpaper = (dataUrl) => {
    if (dataUrl) {
      document.body.classList.add("has-page-wallpaper");
      document.body.style.backgroundImage = `linear-gradient(180deg, rgba(255,248,252,0.38), rgba(255,248,252,0.48)), url("${dataUrl}")`;
      $("btnResetPageWallpaper")?.classList.remove("hidden");
      try { localStorage.setItem("nstt_page_wallpaper", dataUrl); } catch {}
    } else {
      document.body.classList.remove("has-page-wallpaper");
      document.body.style.backgroundImage = "";
      $("btnResetPageWallpaper")?.classList.add("hidden");
      localStorage.removeItem("nstt_page_wallpaper");
    }
  };
  if (localStorage.getItem("nstt_page_wallpaper")) applyPageWallpaper(localStorage.getItem("nstt_page_wallpaper"));
  $("filePageWallpaper")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { applyPageWallpaper(rd.result); showToast("🖼️ Đã đặt ảnh nền toàn trang!"); };
    rd.readAsDataURL(f); e.target.value = "";
  });
  $("btnResetPageWallpaper")?.addEventListener("click", () => { applyPageWallpaper(""); showToast("🖼️ Đã xóa ảnh nền toàn trang!"); });

  // Gentle Boutique Web Audio BGM + Custom MP3 Player
  const bgm = { playing: false, ctx: null, timer: null, step: 0, audioEl: null, vol: 0.4, track: "musicbox" };
  const MELODIES = {
    musicbox: { bpm: 126, type: "sine", notes: [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 440, 523.25, 659.25, 880, 783.99, 659.25, 523.25, 587.33] },
    piano:    { bpm: 92,  type: "triangle", notes: [349.23, 440, 523.25, 659.25, 329.63, 392, 493.88, 659.25, 293.66, 349.23, 440, 523.25, 261.63, 329.63, 392, 523.25] }
  };
  const playSynthNote = (freq, type) => {
    if (!bgm.ctx) return;
    const now = bgm.ctx.currentTime;
    const osc = bgm.ctx.createOscillator(), gain = bgm.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    const peak = Math.max(0.002, bgm.vol * 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain); gain.connect(bgm.ctx.destination);
    osc.start(now); osc.stop(now + 1.15);
  };
  const stopBgm = () => {
    bgm.playing = false;
    clearInterval(bgm.timer); bgm.timer = null;
    if (bgm.audioEl) bgm.audioEl.pause();
    $("btnQuickMusic")?.classList.remove("playing");
    if ($("btnToggleMusic")) $("btnToggleMusic").textContent = "▶ Bật Nhạc";
  };
  const startBgm = () => {
    stopBgm();
    bgm.playing = true;
    $("btnQuickMusic")?.classList.add("playing");
    if ($("btnToggleMusic")) $("btnToggleMusic").textContent = "⏸ Tạm Dừng";
    if (bgm.track === "custom" && bgm.audioEl) {
      bgm.audioEl.volume = bgm.vol;
      bgm.audioEl.play().catch(() => showToast("⚠️ Hãy chọn file nhạc MP3 trước!"));
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!bgm.ctx && AC) bgm.ctx = new AC();
    if (bgm.ctx?.state === "suspended") bgm.ctx.resume();
    const mel = MELODIES[bgm.track] || MELODIES.musicbox;
    const ms = Math.round(60000 / mel.bpm);
    bgm.step = 0;
    playSynthNote(mel.notes[0], mel.type);
    bgm.timer = setInterval(() => {
      bgm.step = (bgm.step + 1) % mel.notes.length;
      playSynthNote(mel.notes[bgm.step], mel.type);
    }, ms);
  };
  const toggleBgm = () => { if (bgm.playing) { stopBgm(); showToast("🔇 Đã tắt nhạc nền"); } else { startBgm(); showToast("🎵 Đang phát nhạc nền NSTT!"); } };
  $("btnQuickMusic")?.addEventListener("click", toggleBgm);
  $("btnToggleMusic")?.addEventListener("click", toggleBgm);
  $("selMusicTrack")?.addEventListener("change", (e) => { bgm.track = e.target.value; if (bgm.playing) startBgm(); });
  $("rngMusicVol")?.addEventListener("input", (e) => { bgm.vol = Number(e.target.value) / 100; if (bgm.audioEl) bgm.audioEl.volume = bgm.vol; });
  $("fileCustomAudio")?.addEventListener("change", (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    if (!bgm.audioEl) { bgm.audioEl = new Audio(); bgm.audioEl.loop = true; }
    bgm.audioEl.src = URL.createObjectURL(f);
    bgm.track = "custom";
    if ($("selMusicTrack")) $("selMusicTrack").value = "custom";
    startBgm();
    showToast(`🎧 Đang phát: ${f.name}`);
    e.target.value = "";
  });

  // Quick Stage Dress-Up & Floating Game Tools (Tìm · Bộ · Nền · Xóa · Gợi ý)
  const openWTab = (tab) => {
    state.activeWTab = tab;
    document.querySelectorAll(".w-tab").forEach((x) => x.classList.toggle("active", x.dataset.wtab === tab));
    renderWardrobeDrawer();
    if (tab === "search" || tab === "suits") setTimeout(() => $("txtIngameItemSearch")?.focus(), 40);
  };
  $("btnFloatSearch")?.addEventListener("click", () => openWTab("search"));
  $("btnFloatSuits")?.addEventListener("click", () => openWTab("suits"));
  $("btnEquipOptimal")?.addEventListener("click", () => { runOptimization(); showToast("✨ Đã mặc bộ tối ưu!"); });
  $("btnVerifyOpt")?.addEventListener("click", () => { renderOptVerify(); showToast("🧪 Đã kiểm chứng lại bộ đang mặc!"); });
  $("btnUnequipAll")?.addEventListener("click", () => {
    state.outfit = []; state.skillMeta = null;
    renderScores(); renderWornStrip(); renderWardrobeDrawer();
    showToast("🧹 Đã tháo hết đồ!");
  });

  // In-Game Item Search & 10 Attribute Style Pills
  state.searchStyleFilters = [];
  const pillWrap = $("ingameStylePills");
  if (pillWrap) {
    pillWrap.innerHTML = "";
    ATTRS.forEach((a, idx) => {
      const btn = document.createElement("button");
      btn.className = "igs-pill"; btn.style.setProperty("--pill-c", a.color);
      btn.textContent = a.vn;
      btn.addEventListener("click", () => {
        const i = state.searchStyleFilters.indexOf(idx);
        if (i >= 0) { state.searchStyleFilters.splice(i, 1); btn.classList.remove("active"); }
        else { state.searchStyleFilters.push(idx); btn.classList.add("active"); }
        renderWardrobeDrawer();
      });
      pillWrap.appendChild(btn);
    });
  }
  $("txtIngameItemSearch")?.addEventListener("input", debounce(renderWardrobeDrawer, 90));
  $("btnClearItemSearch")?.addEventListener("click", () => {
    if ($("txtIngameItemSearch")) $("txtIngameItemSearch").value = "";
    state.searchStyleFilters = [];
    document.querySelectorAll("#ingameStylePills .igs-pill").forEach((x) => x.classList.remove("active"));
    renderWardrobeDrawer();
  });
  $("btnCopyReport").addEventListener("click", () => {
    const sim = state.lastSim;
    if (!sim) { showToast("⚠️ Chưa có bộ đồ để copy"); return; }
    const txt = [
      `=== 👗 ${$("lblStageTitle").textContent} ===`,
      `Gốc: ${fmt(sim.baseScore)} | Sàn: ${fmt(sim.minScore)} | MAX: ${fmt(sim.maxScore)}`,
      `🎯 Thuộc tính đích: ${sim.skillScenarios?.target1Vn || "—"} (ô 1)${sim.skillScenarios?.casts >= 2 ? ` · ${sim.skillScenarios?.target2Vn || "—"} (ô 2)` : ""}`,
      `⚡ ${sim.timingGuide}`,
      ...state.outfit.map((s) => `[${s.slotVn}] ${s.name} (#${s.id} · +${fmt(s.score)})`)
    ].join("\n");
    copyText(txt, "báo cáo + cả bộ");
  });
  $("btnCopyArena17").addEventListener("click", () => {
    if (window._arena17Report) copyText(window._arena17Report, "bảng 17 ải");
  });
  /* Nút 📋 cạnh tên món trên bục trưng bày */
  $("btnCopyPreviewName")?.addEventListener("click", () => {
    if (state.selectedItem) copyText(state.selectedItem.name, "tên món");
    else showToast("⚠️ Chưa chọn món nào");
  });
  /* Nút 📋 copy TOÀN BỘ bộ đồ đang mặc (chỉ tên, mỗi dòng 1 món) */
  $("btnCopyWornNames")?.addEventListener("click", () => {
    if (!state.outfit.length) { showToast("⚠️ Chưa mặc món nào"); return; }
    copyText(state.outfit.map((s) => s.name).join("\n"), `cả bộ (${state.outfit.length} món)`);
  });

  if ($("txtEventEnd")) $("txtEventEnd").value = defaultFutureIso(7);
  const syncDia = () => { const d = loadDiary(); d.diamonds = Math.max(0, Number($("txtMyDiamonds").value || 0)); d.daily65 = $("chkDaily65").checked; d.monthly60 = $("chkMonthly60").checked; d.share15 = $("chkShare15").checked; saveDiary(d); renderEventsView(); };
  ["txtMyDiamonds", "chkDaily65", "chkMonthly60", "chkShare15"].forEach((id) => $(id).addEventListener("change", syncDia));
  $("btnAddEventGoal").addEventListener("click", () => {
    const d = loadDiary(), nm = $("txtEventName").value.trim() || "Sự kiện mới", cost = Math.max(0, Number($("txtEventCost").value || 0)), endAt = $("txtEventEnd").value || defaultFutureIso(7);
    d.goals.unshift({ id: Date.now(), name: nm, cost, endAt }); saveDiary(d); $("txtEventName").value = ""; renderEventsView(); tickCountdowns(); showToast(`⏳ Đã bật đếm ngược "${nm}"!`);
  });
  $("btnResetDaily").addEventListener("click", () => { const d = loadDiary(); d.dailyDone = []; saveDiary(d); renderEventsView(); });

  $("txtBrowseSearch").addEventListener("input", debounce(renderBrowseGallery, 90));
  $("selBrowseCat").addEventListener("change", renderBrowseGallery);
  $("chkBrowseOwned").addEventListener("change", renderBrowseGallery);
  $("chkShowUnowned")?.addEventListener("change", renderBrowseGallery);
  $("chkShowOwned")?.addEventListener("change", renderBrowseGallery);
  $("browseCatRail")?.addEventListener("click", (e) => {
    const b = e.target.closest(".gw-tab"); if (!b) return;
    document.querySelectorAll("#browseCatRail .gw-tab").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    state.browseCat = b.dataset.bcat;
    state.browseSubSlot = "all";
    renderBrowseGallery();
  });
  $("browseSubPills")?.addEventListener("click", (e) => {
    const b = e.target.closest(".gw-sub-pill"); if (!b) return;
    state.browseSubSlot = b.dataset.sub;
    renderBrowseGallery();
  });
  $("btnExportWardrobe").addEventListener("click", () => {
    const ids = state.ownedIds ? [...state.ownedIds] : [];
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ ownedIds: ids }, null, 2)], { type: "application/json" }));
    a.download = `nstt_wardrobe_${ids.length}.json`; a.click();
  });

  try {
    const saved = JSON.parse(localStorage.getItem("nstt_owned_ids") || "null");
    if (Array.isArray(saved) && saved.length > 0) { state.ownedIds = new Set(saved); state.wardrobeName = localStorage.getItem("nstt_wardrobe_name") || `${saved.length} món`; updateWardrobeBadges(); }
  } catch {}

  $("fileClothesDate").addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const txt = await f.text(); e.target.value = "";
    const ids = parseUniversalWardrobe(txt, f.name);
    if (ids.size < 5) { showToast("⚠️ Không đọc được tủ đồ (hỗ trợ clothes_date, .wbak, .csv, .json)!"); return; }
    state.ownedIds = ids; state.wardrobeName = `${f.name} (${fmt(ids.size)} món)`;
    saveOwned(); updateWardrobeBadges(); runOptimization();
    showToast(`✅ Đã nạp ${f.name} (${fmt(ids.size)} món)!`);
  });
  $("btnClearWardrobe").addEventListener("click", () => { state.ownedIds = null; state.wardrobeName = ""; saveOwned(); updateWardrobeBadges(); runOptimization(); showToast("🏆 Quay lại Full Top 1!"); });

  // Home Page Quick Navigation & Live Dashboard
  $("btnHomeGoDressing")?.addEventListener("click", () => switchView("dressing"));
  $("btnHomeGoSkills")?.addEventListener("click", () => switchView("skills"));
  $("btnHomeGoEvents")?.addEventListener("click", () => switchView("events"));
  $("btnHeaderDiamonds")?.addEventListener("click", () => switchView("events"));
  $("btnHomeAddEvent")?.addEventListener("click", () => switchView("events"));
  $("homeCardWardrobe")?.addEventListener("click", () => switchView("wardrobe"));
  $("homeCardDiamonds")?.addEventListener("click", () => switchView("events"));
  $("homeCardArena")?.addEventListener("click", () => switchView("arena17"));
  renderHomeDashboard();

  tickCountdowns(); setInterval(tickCountdowns, 1000);
}

async function boot() {
  initUI();
  try {
    const [stRes, itRes, realRes, posedRes, spiritRes, namesEnRes, namesCnRes, descTopRes, topScRes, suitsRes, blRes, arenaRkRes, coopRkRes, evCatRes] = await Promise.all([
      fetch("data/stages_vn.json").then((r) => r.json()),
      fetch("data/items_vn.json").then((r) => r.json()),
      fetch("data/real_scores.json").then((r) => r.json()).catch(() => null),
      fetch("data/posed_ids.json").then((r) => r.json()).catch(() => []),
      fetch("data/spirit_bonuses.json").then((r) => r.json()).catch(() => null),
      fetch("data/names_en.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/names_cn.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/desc_top.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/top_scoring.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/suits_vn.json").then((r) => r.json()).catch(() => ([])),
      fetch("data/stage_blacklist.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/rankings/arena.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/rankings/coop.json").then((r) => r.json()).catch(() => ({})),
      fetch("data/events_catalog.json").then((r) => r.json()).catch(() => null)
    ]);
    state.eventsCatalog = evCatRes || { upcoming: [], history: [] };
    if (Engine.setRealScores && realRes) Engine.setRealScores(realRes);
    if (Engine.setPosedIds && posedRes) Engine.setPosedIds(posedRes);
    if (Engine.setSpiritBonuses && spiritRes) Engine.setSpiritBonuses(spiritRes);
    state.stageBlacklist = blRes || {};
    state.officialRankings.arena = arenaRkRes || {};
    state.officialRankings.coop = coopRkRes || {};
    state.namesEn = namesEnRes || {};
    state.namesCn = namesCnRes || {};
    state.descTop = descTopRes || {};
    state.topScoring = topScRes || {};
    state.suitsList = Array.isArray(suitsRes) ? suitsRes : [];
    state.itemToSuitImg = new Map();
    for (const s of state.suitsList) {
      const sImg = s[3];
      if (!sImg) continue;
      for (const iid of (s[4] || [])) {
        if (!state.itemToSuitImg.has(Number(iid))) state.itemToSuitImg.set(Number(iid), sImg);
      }
    }
    state._rawStagesVn = stRes;
    state.stagesByServer.vn = parseStagesForServer(stRes, "vn");
    state.stages = state.stagesByServer.vn;
    state.itemsById = new Map();
    for (const row of itRes) {
      /* Dùng Engine.buildItem để slot/slotW/isCore KHỚP 100% với optimizer chính xác.
         Sau đó bổ sung cat/grp từ meta của app cho UI. */
      const it = Engine.buildItem(row);
      const meta = getSlotMeta(row[2], row[3]);
      it.cat = meta.cat; it.grp = meta.grp;
      it.nameVn = it.name;
      it.nameEn = state.namesEn[String(it.id)] || "";
      it.nameCn = state.namesCn[String(it.id)] || "";
      it._q = normalizeVi(`${it.nameVn} ${it.nameEn} ${it.nameCn} ${it.id}`);
      state.items.push(it);
      state.itemsById.set(it.id, it);
      if (!state.itemsBySlot.has(it.slot)) state.itemsBySlot.set(it.slot, []);
      state.itemsBySlot.get(it.slot).push(it);
    }
    /* Bộ chỉ mục dùng riêng cho optimizer exact (cùng dữ liệu, cùng cách xếp ô) */
    state.engineIndex = Engine.buildIndex(itRes);
    for (const eit of state.engineIndex.items) {
      const ref = state.itemsById.get(eit.id);
      if (ref) { eit.cat = ref.cat; eit.nameVn = ref.nameVn; eit.nameEn = ref.nameEn; eit.nameCn = ref.nameCn; }
    }
    $("selServer")?.addEventListener("change", (e) => switchServer(e.target.value));
    if (state.server && state.server !== "vn") {
      await switchServer(state.server, true);
    } else {
      if ($("selServer")) $("selServer").value = "vn";
      const selCat = $("selCategory");
      const availCats = [...new Set(state.stages.map((s) => s.category))];
      if (selCat && availCats.length) {
        selCat.innerHTML = availCats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
        if (!availCats.includes(state.activeCategory)) state.activeCategory = availCats[0];
        selCat.value = state.activeCategory;
      }
      populateStages();
    }
    if (typeof renderHomeDashboard === "function") renderHomeDashboard();
    if (typeof renderEventsCatalog === "function") renderEventsCatalog();
    if (typeof applyShareHashIfPresent === "function") setTimeout(applyShareHashIfPresent, 120);
  } catch (err) { console.error(err); showToast("⚠️ Lỗi nạp dữ liệu JSON!"); }
}
boot();


/* ══════════════════════════════════════════════════════════════════════════
   PRO FEATURES & EXTENDED THEME STUDIO (10 tính năng mới + Tùy chỉnh sâu UI)
   ══════════════════════════════════════════════════════════════════════════ */
const LS_FAVS = "nstt_fav_ids_v1";
const LS_BANNED = "nstt_banned_ids_v1";
const LS_PRESETS = "nstt_saved_presets_v1";
const LS_NOTES = "nstt_stage_notes_v1";
const LS_UI_PRO = "nstt_ui_pro_v1";

function loadJsonLS(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function saveJsonLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

state.favIds = new Set((loadJsonLS(LS_FAVS, []) || []).map(Number));
state.bannedIds = new Set((loadJsonLS(LS_BANNED, []) || []).map(Number));
state.savedPresets = loadJsonLS(LS_PRESETS, []);
state.stageNotes = loadJsonLS(LS_NOTES, {});

function toggleFavItem(it) {
  if (!it) return;
  const id = Number(it.id);
  if (state.favIds.has(id)) {
    state.favIds.delete(id);
    showToast(`☆ Đã bỏ "${it.name}" khỏi Yêu thích`);
  } else {
    state.favIds.add(id);
    showToast(`★ Đã thêm "${it.name}" vào Yêu thích!`);
  }
  saveJsonLS(LS_FAVS, [...state.favIds]);
  if ($("view-wardrobe")?.classList.contains("active")) renderBrowseGallery();
}

function updateBannedUI() {
  const btn = $("btnClearBanned");
  const cnt = $("cntBanned");
  if (cnt) cnt.textContent = String(state.bannedIds.size);
  if (btn) btn.classList.toggle("hidden", state.bannedIds.size === 0);
}

function toggleBanItem(it) {
  if (!it) return;
  const id = Number(it.id);
  if (state.bannedIds.has(id)) {
    state.bannedIds.delete(id);
    showToast(`✓ Đã gỡ cấm "${it.name}"`);
  } else {
    state.bannedIds.add(id);
    showToast(`🚫 Đã cấm "${it.name}" khỏi bộ tối ưu!`);
  }
  saveJsonLS(LS_BANNED, [...state.bannedIds]);
  updateBannedUI();
  if (state.currentWeights?.some((w) => w > 0)) runOptimization();
}

let _qsCurItem = null;
let _qsFilter = "all";

function openQuickSwapModal(curItem) {
  const modal = $("quickSwapModal");
  if (!modal || !curItem) return;
  _qsCurItem = curItem;
  _qsFilter = "all";
  document.querySelectorAll("#qsFilterRow button").forEach((b) => b.classList.toggle("active", b.dataset.qsf === "all"));
  renderQuickSwapList();
  modal.classList.remove("hidden");
}

function renderQuickSwapList() {
  const list = $("qsList");
  const curItem = _qsCurItem;
  if (!list || !curItem) return;
  const w10 = state.currentWeights || [];
  if ($("qsTitle")) $("qsTitle").textContent = `🔄 Top 20 [${curItem.slotVn}]`;
  const pool = (state.itemsBySlot?.get(curItem.slot) || []).filter((x) => {
    if (x.id === curItem.id || state.bannedIds.has(Number(x.id))) return false;
    const isOwn = !state.ownedIds || state.ownedIds.has(x.id);
    if (_qsFilter === "owned" && !isOwn) return false;
    if (_qsFilter === "unowned" && isOwn) return false;
    return true;
  });
  const scored = pool.map((x) => ({ it: x, sc: scoreItem(x, w10), isOwn: !state.ownedIds || state.ownedIds.has(x.id) }))
    .sort((a, b) => b.sc - a.sc).slice(0, 20);
  if (!scored.length) {
    list.innerHTML = `<div class="muted" style="padding:12px;text-align:center">Không có món phù hợp.</div>`;
    return;
  }
  list.innerHTML = scored.map(({ it, sc, isOwn }, idx) => {
    const delta = calcNetScoreDelta(it, false);
    const dTxt = delta >= 0 ? `<span class="delta-pos">+${fmt(delta)}</span>` : `<span class="delta-neg">${fmt(delta)}</span>`;
    const pTag = Engine?.isPosed?.(it.id) ? `<span class="pose-tag">🎭 Dáng ĐB</span>` : "";
    const ownTag = state.ownedIds ? (isOwn ? "✓ " : "○ ") : "";
    return `<div class="qs-row" data-id="${it.id}">
      <img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" alt="" />
      <div class="qs-row-info">
        <b>#${idx + 1} ${ownTag}${esc(it.name)} ${pTag}</b>
        <small>#${it.id} · ${"♥".repeat(Math.min(6, it.rarity || 3))} · ${fmt(sc)}đ</small>
      </div>
      <div>${dTxt}</div>
    </div>`;
  }).join("");
  list.querySelectorAll(".qs-row").forEach((el) => {
    el.addEventListener("click", () => {
      const picked = state.itemsById?.get(Number(el.dataset.id));
      if (picked) { equipItem(picked); $("quickSwapModal")?.classList.add("hidden"); }
    });
  });
}

function renderSavedPresets() {
  const box = $("savedPresetsBox");
  if ($("cntPresets")) $("cntPresets").textContent = String(state.savedPresets.length);
  if (!box) return;
  if (!state.savedPresets.length) {
    box.innerHTML = `<div class="muted" style="font-size:12px;text-align:center;padding:4px">Chưa lưu bộ nào.</div>`;
    return;
  }
  box.innerHTML = state.savedPresets.map((p, i) => `
    <div class="preset-item">
      <div><b>${esc(p.name)}</b> <small class="muted">(${p.ids.length} món · ${fmt(p.score || 0)}đ)</small></div>
      <div class="preset-item-actions">
        <button class="st-tool-btn" data-pload="${i}">👗 Mặc</button>
        <button class="st-tool-btn danger" data-pdel="${i}">✕</button>
      </div>
    </div>
  `).join("");
  box.querySelectorAll("[data-pload]").forEach((b) => {
    b.addEventListener("click", () => {
      const p = state.savedPresets[Number(b.dataset.pload)];
      if (!p) return;
      const items = p.ids.map((id) => state.itemsById?.get(Number(id))).filter(Boolean);
      if (items.length) equipFullSuit(items, p.name);
    });
  });
  box.querySelectorAll("[data-pdel]").forEach((b) => {
    b.addEventListener("click", () => {
      state.savedPresets.splice(Number(b.dataset.pdel), 1);
      saveJsonLS(LS_PRESETS, state.savedPresets);
      renderSavedPresets();
    });
  });
}

function syncStageNoteUI() {
  const ta = $("txtStageNote");
  if (!ta) return;
  const key = state.currentStage ? String(state.currentStage.id) : "custom";
  ta.value = state.stageNotes[key] || "";
  const btn = $("btnToggleStageNote");
  if (btn) btn.textContent = ta.value.trim() ? "📝 Ghi chú ●" : "📝 Ghi chú";
}

function renderWardrobeStarStats() {
  const panel = $("gwStatsPanel");
  if (!panel || !state.items.length) return;
  const byStar = { 6: [0, 0], 5: [0, 0], 4: [0, 0], 3: [0, 0], 2: [0, 0], 1: [0, 0] };
  for (const it of state.items) {
    const r = Math.min(6, Math.max(1, Number(it.rarity || 3)));
    byStar[r][1]++;
    if (!state.ownedIds || state.ownedIds.has(it.id)) byStar[r][0]++;
  }
  panel.innerHTML = [6, 5, 4, 3, 2, 1].map((s) => {
    const [own, tot] = byStar[s];
    const pct = tot ? Math.round((own / tot) * 100) : 0;
    return `<div class="gws-card">
      <div class="gws-top"><span>${"♥".repeat(s)} ${s}★</span><span>${fmt(own)}/${fmt(tot)} (${pct}%)</span></div>
      <div class="gws-bar"><div class="gws-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join("");
}

function applyUiProSettings(cfg) {
  const body = document.body;
  body.classList.remove("rad-sharp", "rad-soft", "rad-pill", "dens-compact", "dens-normal", "dens-cozy", "cols-2", "cols-3", "cols-4", "cols-5", "hide-alt-names");
  if (cfg.rad && cfg.rad !== "soft") body.classList.add("rad-" + cfg.rad);
  if (cfg.dens && cfg.dens !== "normal") body.classList.add("dens-" + cfg.dens);
  if (cfg.cols && cfg.cols !== "auto") body.classList.add("cols-" + cfg.cols);
  if (cfg.showAltNames === false) body.classList.add("hide-alt-names");
  if (cfg.accent) {
    document.documentElement.style.setProperty("--accent", cfg.accent);
    document.documentElement.style.setProperty("--accent-deep", cfg.accent);
  } else {
    document.documentElement.style.removeProperty("--accent");
    document.documentElement.style.removeProperty("--accent-deep");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Load & apply extended UI settings
  const uiPro = loadJsonLS(LS_UI_PRO, { accent: "", rad: "soft", dens: "normal", cols: "auto", showAltNames: true });
  applyUiProSettings(uiPro);

  const syncBtns = (wrapId, attr, val) => {
    document.querySelectorAll(`#${wrapId} button`).forEach((b) => b.classList.toggle("active", b.dataset[attr] === val));
  };
  if ($("inpAccentColor") && uiPro.accent) $("inpAccentColor").value = uiPro.accent;
  syncBtns("radiusModeBtns", "rad", uiPro.rad || "soft");
  syncBtns("densityModeBtns", "dens", uiPro.dens || "normal");
  syncBtns("gridColsBtns", "cols", uiPro.cols || "auto");
  if ($("chkShowAltNames")) $("chkShowAltNames").checked = uiPro.showAltNames !== false;

  let accRaf = 0;
  $("inpAccentColor")?.addEventListener("input", (e) => {
    const val = e.target.value;
    uiPro.accent = val;
    if (accRaf) return;
    accRaf = requestAnimationFrame(() => {
      accRaf = 0;
      document.documentElement.style.setProperty("--accent", val);
      document.documentElement.style.setProperty("--accent-deep", val);
    });
  });
  $("inpAccentColor")?.addEventListener("change", (e) => {
    uiPro.accent = e.target.value; saveJsonLS(LS_UI_PRO, uiPro);
  });
  $("btnResetAccent")?.addEventListener("click", () => {
    uiPro.accent = ""; saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro);
    if ($("inpAccentColor")) $("inpAccentColor").value = "#e45d96";
  });
  $("radiusModeBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-rad]"); if (!b) return;
    uiPro.rad = b.dataset.rad; saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro); syncBtns("radiusModeBtns", "rad", uiPro.rad);
  });
  $("densityModeBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-dens]"); if (!b) return;
    uiPro.dens = b.dataset.dens; saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro); syncBtns("densityModeBtns", "dens", uiPro.dens);
  });
  $("gridColsBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cols]"); if (!b) return;
    uiPro.cols = b.dataset.cols; saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro); syncBtns("gridColsBtns", "cols", uiPro.cols);
  });
  $("chkShowAltNames")?.addEventListener("change", (e) => {
    uiPro.showAltNames = e.target.checked; saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro);
  });
  $("btnResetAllTheme")?.addEventListener("click", () => {
    Object.assign(uiPro, { accent: "", rad: "soft", dens: "normal", cols: "auto", showAltNames: true });
    saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro);
    syncBtns("radiusModeBtns", "rad", "soft"); syncBtns("densityModeBtns", "dens", "normal"); syncBtns("gridColsBtns", "cols", "auto");
    if ($("inpAccentColor")) $("inpAccentColor").value = "#e45d96";
    if ($("chkShowAltNames")) $("chkShowAltNames").checked = true;
    showToast("↺ Đã khôi phục giao diện mặc định!");
  });

  // 2. Full Backup & Restore (all settings + wardrobe + presets + favs + banned + notes)
  $("btnFullBackup")?.addEventListener("click", () => {
    const payload = {
      version: 1, exportedAt: new Date().toISOString(),
      server: state.server,
      ownedIds: state.ownedIds ? [...state.ownedIds] : null,
      favIds: [...state.favIds],
      bannedIds: [...state.bannedIds],
      savedPresets: state.savedPresets,
      stageNotes: state.stageNotes,
      uiPro
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nstt-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast("💾 Đã xuất file sao lưu toàn bộ!");
  });
  $("fileFullRestore")?.addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (Array.isArray(data.ownedIds)) { state.ownedIds = new Set(data.ownedIds.map(Number)); saveOwned(); updateWardrobeBadges(); }
      if (Array.isArray(data.favIds)) { state.favIds = new Set(data.favIds.map(Number)); saveJsonLS(LS_FAVS, [...state.favIds]); }
      if (Array.isArray(data.bannedIds)) { state.bannedIds = new Set(data.bannedIds.map(Number)); saveJsonLS(LS_BANNED, [...state.bannedIds]); updateBannedUI(); }
      if (Array.isArray(data.savedPresets)) { state.savedPresets = data.savedPresets; saveJsonLS(LS_PRESETS, state.savedPresets); renderSavedPresets(); }
      if (data.stageNotes && typeof data.stageNotes === "object") { state.stageNotes = data.stageNotes; saveJsonLS(LS_NOTES, state.stageNotes); syncStageNoteUI(); }
      if (data.uiPro) { Object.assign(uiPro, data.uiPro); saveJsonLS(LS_UI_PRO, uiPro); applyUiProSettings(uiPro); }
      showToast("📂 Đã khôi phục toàn bộ dữ liệu thành công!");
    } catch { showToast("⚠️ File backup không hợp lệ!"); }
    e.target.value = "";
  });

  // 3. Presets, Stage Notes, Banned Clear, Quick Swap close
  updateBannedUI();
  renderSavedPresets();
  syncStageNoteUI();

  $("btnSavePreset")?.addEventListener("click", () => {
    if (!state.outfit?.length) { showToast("Chưa có món đồ nào để lưu!"); return; }
    const defName = state.currentStage ? state.currentStage.name : "Bộ phối đồ";
    const name = prompt("Đặt tên cho bộ đồ này:", defName);
    if (!name || !name.trim()) return;
    state.savedPresets.unshift({ name: name.trim(), ids: state.outfit.map((x) => x.id), score: state.lastSim?.maxScore || 0 });
    if (state.savedPresets.length > 30) state.savedPresets.pop();
    saveJsonLS(LS_PRESETS, state.savedPresets);
    renderSavedPresets();
    $("savedPresetsBox")?.classList.remove("hidden");
    showToast(`💾 Đã lưu bộ "${name.trim()}"!`);
  });
  $("btnTogglePresets")?.addEventListener("click", () => {
    renderSavedPresets();
    $("savedPresetsBox")?.classList.toggle("hidden");
  });
  $("btnToggleStageNote")?.addEventListener("click", () => {
    syncStageNoteUI();
    $("stageNoteBox")?.classList.toggle("hidden");
  });
  $("txtStageNote")?.addEventListener("input", (e) => {
    const key = state.currentStage ? String(state.currentStage.id) : "custom";
    state.stageNotes[key] = e.target.value;
    saveJsonLS(LS_NOTES, state.stageNotes);
    const btn = $("btnToggleStageNote");
    if (btn) btn.textContent = e.target.value.trim() ? "📝 Ghi chú ●" : "📝 Ghi chú";
  });
  $("btnClearBanned")?.addEventListener("click", () => {
    state.bannedIds.clear();
    saveJsonLS(LS_BANNED, []);
    updateBannedUI();
    if (state.currentWeights?.some((w) => w > 0)) runOptimization();
    showToast("✓ Đã gỡ cấm tất cả món!");
  });
  $("btnCloseQuickSwap")?.addEventListener("click", () => $("quickSwapModal")?.classList.add("hidden"));
  $("quickSwapModal")?.addEventListener("click", (e) => { if (e.target === $("quickSwapModal")) $("quickSwapModal").classList.add("hidden"); });

  // 4. Tủ Đồ Advanced Filters, Smart Sort & Star Analytics
  ["selBrowseStar", "selBrowseSort", "chkBrowseFav", "chkBrowsePosed", "chkBrowseHasDesc"].forEach((id) => {
    $(id)?.addEventListener("change", () => renderBrowseGallery());
  });
  $("btnToggleWardrobeStats")?.addEventListener("click", () => {
    const p = $("gwStatsPanel");
    if (!p) return;
    if (p.classList.contains("hidden")) { renderWardrobeStarStats(); p.classList.remove("hidden"); }
    else p.classList.add("hidden");
  });

  // 5. Quick Shortcuts (/, T, Esc — Ctrl+K & 1-9 handled cleanly in v27/v29)
  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if (e.key === "Escape") {
      $("quickSwapModal")?.classList.add("hidden");
      $("settingsModal")?.classList.add("hidden");
      $("itemDetailModal")?.classList.add("hidden");
      return;
    }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") {
      e.preventDefault();
      const target = $("view-wardrobe")?.classList.contains("active") ? $("txtBrowseSearch") : $("txtGlobalSearch");
      target?.focus();
    } else if (e.key.toLowerCase() === "t") {
      $("settingsModal")?.classList.toggle("hidden");
    }
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   PRO PACK v2: TOP-SCORING · SUITS · FOLDERS · .WBAK/CSV · ENEMY SIM · PWA
   ══════════════════════════════════════════════════════════════════════════ */
const LS_FOLDERS = "nstt_custom_folders_v1";
state.folders = loadJsonLS(LS_FOLDERS, { "📌 Sắp chế": [], "💎 Sự kiện": [] });

function syncFoldersDropdown() {
  const sel = $("selBrowseFolder");
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = `<option value="">🗂️ Thư mục</option>` +
    Object.keys(state.folders).map((fn) => `<option value="${esc(fn)}">${esc(fn)} (${(state.folders[fn] || []).length})</option>`).join("");
  if (cur && state.folders[cur]) sel.value = cur;
}

function renderSuitsGallery(grid, qNorm) {
  const suits = state.suitsList || [];
  // Populate faction filter once
  const facSel = $("selSuitFaction");
  if (facSel && facSel.options.length <= 1 && suits.length) {
    const facs = [...new Set(suits.map((s) => s[2]).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
    facs.forEach((f) => { const o = document.createElement("option"); o.value = f; o.textContent = f; facSel.appendChild(o); });
  }
  const facFilter = facSel?.value || "";
  const radarMode = state.suitRadarFilter || "all";
  const matched = [];
  for (const s of suits) {
    const [id, name, faction, img, ids] = s;
    if (facFilter && faction !== facFilter) continue;
    if (qNorm && !normalizeVi(name).includes(qNorm) && !normalizeVi(faction).includes(qNorm) && !String(id).includes(qNorm)) continue;
    const ownCnt = ids.filter((x) => !state.ownedIds || state.ownedIds.has(Number(x))).length;
    const tot = ids.length || 1;
    const pct = Math.round((ownCnt / tot) * 100);
    const miss = tot - ownCnt;
    if (radarMode === "near" && !(pct >= 70 && pct < 100)) continue;
    if (radarMode === "almost" && !(miss >= 1 && miss <= 2)) continue;
    if (radarMode === "done" && pct < 100) continue;
    if (radarMode === "zero" && ownCnt > 0) continue;
    matched.push({ s, ownCnt, pct, miss });
  }
  if (radarMode === "near" || radarMode === "almost") {
    matched.sort((a, b) => b.pct - a.pct || a.miss - b.miss);
  }
  const limit = state.browseLimit || 120;
  const list = matched.slice(0, limit);
  grid.innerHTML = "";
  const frag = document.createDocumentFragment();
  list.forEach(({ s: [id, name, faction, img, ids], ownCnt, pct }) => {
    const card = document.createElement("div");
    card.className = "suit-card";
    card.innerHTML = `
      <button type="button" class="suit-own-btn${pct === 100 ? " all-own" : ""}" title="${pct === 100 ? "Bỏ sở hữu cả bộ này" : "Đánh dấu đã sở hữu cả bộ này"}">${pct === 100 ? "✓ Đủ bộ" : "+ Có bộ"}</button>
      <button type="button" class="suit-craft-btn" title="Thêm các món còn thiếu của bộ này vào Sổ Chế Tạo">🪡</button>
      <img src="${esc(img)}" loading="lazy" alt="" onerror="this.style.visibility='hidden'" />
      <div class="suit-card-info">
        <div class="suit-card-name">${esc(name)}</div>
        <div class="suit-card-meta">${esc(faction || "Bộ")} · ${ownCnt}/${ids.length} (${pct}%)</div>
        <div class="gws-bar"><div class="gws-fill" style="width:${pct}%"></div></div>
      </div>
    `;
    card.querySelector(".suit-own-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleBatchOwnSuit(name, ids, pct === 100);
    });
    card.querySelector(".suit-craft-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const missingIds = ids.map(Number).filter((x) => !state.ownedIds || !state.ownedIds.has(x));
      const toAdd = missingIds.length ? missingIds : ids.map(Number);
      addIdsToCraftQueue(toAdd, `bộ "${name}"`);
    });
    card.addEventListener("click", () => {
      state.activeSuitFilter = { id, name, ids };
      renderBrowseGallery();
    });
    frag.appendChild(card);
  });
  if (!list.length) {
    grid.innerHTML = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:24px">Không có bộ trang phục nào khớp bộ lọc hiện tại.</div>`;
    return;
  }
  if (matched.length > list.length) {
    const more = document.createElement("div");
    more.className = "gw-load-more";
    more.innerHTML = `<button class="btn-primary">➕ Xem thêm (${fmt(list.length)} / ${fmt(matched.length)} bộ)</button>`;
    more.querySelector("button").addEventListener("click", () => { state.browseLimit = limit + 120; renderBrowseGallery(); });
    frag.appendChild(more);
  }
  grid.appendChild(frag);
}

function parseUniversalWardrobe(text, filename = "") {
  const fn = String(filename || "").toLowerCase();
  const validSet = state.itemsById;
  const collectIds = (arr) => {
    const out = new Set();
    for (const v of arr) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0 && (!validSet || validSet.has(n))) out.add(n);
    }
    return out;
  };
  // 1. Try JSON / .wbak (Nikki's Info / Nikki Calc / Backup JSON)
  const trimmed = (text || "").trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[") || fn.endsWith(".wbak") || fn.endsWith(".json")) {
    try {
      const obj = JSON.parse(trimmed);
      if (Array.isArray(obj)) {
        const flat = [];
        for (const x of obj) {
          if (typeof x === "number" || typeof x === "string") flat.push(x);
          else if (x && typeof x === "object") flat.push(x.id ?? x.itemId ?? x.item_id);
        }
        const s = collectIds(flat);
        if (s.size >= 5) return s;
      } else if (obj && typeof obj === "object") {
        if (Array.isArray(obj.ownedIds)) { const s = collectIds(obj.ownedIds); if (s.size >= 5) return s; }
        const nums = [];
        const walk = (node) => {
          if (Array.isArray(node)) node.forEach(walk);
          else if (node && typeof node === "object") Object.values(node).forEach(walk);
          else if (typeof node === "number" || (typeof node === "string" && /^\d{4,7}$/.test(node))) nums.push(Number(node));
        };
        walk(obj);
        const s = collectIds(nums);
        if (s.size >= 5) return s;
      }
    } catch {}
  }
  // 2. Try CSV / plain numeric ID list
  if (fn.endsWith(".csv") || fn.endsWith(".txt")) {
    const matches = trimmed.match(/\b\d{4,7}\b/g) || [];
    const s = collectIds(matches);
    if (s.size >= 5) return s;
  }
  // 3. Fallback: game clothes_date decryptor
  return decryptClothesDateText(text);
}

function renderEnemySkillSim() {
  const box = $("enemySkillResult");
  if (!box) return;
  const sim = state.lastSim;
  if (!sim || !sim.breakdown?.length) {
    box.innerHTML = `<div class="muted">Chọn ải để mô phỏng…</div>`;
    return;
  }
  const top1 = sim.breakdown[0]?.est || 0;
  const top2 = sim.breakdown[1]?.est || top1;
  const crit = !!$("chkEnemyCrit")?.checked;
  const pick = !!$("chkEnemyPick")?.checked;
  const shield = !!$("chkMyShield")?.checked;
  const lossCrit = crit ? Math.round(top1 * 0.20) : 0;
  const lossPick = pick ? Math.round(top2 * 0.25) : 0;
  const totalLoss = lossCrit + lossPick;
  const saved = shield ? Math.max(lossCrit, lossPick) : 0;
  const netLoss = Math.max(0, totalLoss - saved);
  const afterMax = Math.max(0, sim.maxScore - netLoss);
  box.innerHTML = `<div class="enemy-sim-grid">
    <div class="enemy-sim-box"><span>Điểm MAX gốc</span><b style="color:var(--gold)">${fmt(sim.maxScore)}đ</b></div>
    <div class="enemy-sim-box"><span>Bị trừ kỹ năng</span><b style="color:#dc2626">-${fmt(netLoss)}đ</b></div>
    <div class="enemy-sim-box"><span>🛡️ Khiên cứu được</span><b style="color:#059669">+${fmt(saved)}đ</b></div>
    <div class="enemy-sim-box"><span>Điểm thực còn lại</span><b>${fmt(afterMax)}đ</b></div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Populate Tag dropdown (deduplicated by VN label, exact keys matching real_scores.json)
  const tagSel = $("selBrowseTag");
  if (tagSel && typeof ZH_TAG_TO_VN === "object") {
    const skipAlias = new Set(["中国风", "pop", "现代中国风"]);
    const entries = Object.entries(ZH_TAG_TO_VN)
      .filter(([zh]) => !skipAlias.has(zh))
      .sort((a, b) => a[1].localeCompare(b[1], "vi"));
    tagSel.innerHTML = `<option value="">🏷️ Tag</option>` +
      entries.map(([zh, vn]) => `<option value="${esc(zh)}">${esc(vn)}</option>`).join("");
  }
  syncFoldersDropdown();

  ["selBrowseAttr", "selBrowseTag", "selBrowseFolder"].forEach((id) => {
    $(id)?.addEventListener("change", () => {
      state.suitsMode = false;
      state.activeSuitFilter = null;
      $("btnToggleSuitsMode")?.classList.remove("btn-primary");
      renderBrowseGallery();
    });
  });

  $("btnNewFolder")?.addEventListener("click", () => {
    const name = prompt("Tên thư mục mới (VD: Sắp nhuộm, Đồ đẹp):");
    if (!name || !name.trim()) return;
    const clean = name.trim();
    if (!state.folders[clean]) state.folders[clean] = [];
    saveJsonLS(LS_FOLDERS, state.folders);
    syncFoldersDropdown();
    showToast(`🗂️ Đã tạo thư mục "${clean}"!`);
  });

  $("btnToggleSuitsMode")?.addEventListener("click", () => {
    state.suitsMode = !state.suitsMode;
    state.activeSuitFilter = null;
    $("btnToggleSuitsMode")?.classList.toggle("btn-primary", state.suitsMode);
    renderBrowseGallery();
  });

  $("qsFilterRow")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-qsf]"); if (!b) return;
    _qsFilter = b.dataset.qsf;
    document.querySelectorAll("#qsFilterRow button").forEach((x) => x.classList.toggle("active", x === b));
    renderQuickSwapList();
  });

  ["chkEnemyCrit", "chkEnemyPick", "chkMyShield"].forEach((id) => {
    $(id)?.addEventListener("change", () => renderEnemySkillSim());
  });
  document.querySelectorAll('.nav-item[data-view="skills"], #btnGoSkills, #btnHomeGoSkills').forEach((b) => {
    b.addEventListener("click", () => setTimeout(renderEnemySkillSim, 40));
  });

  // PWA Service Worker & Install Prompt
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    $("btnInstallPwa")?.classList.remove("hidden");
  });
  $("btnInstallPwa")?.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    $("btnInstallPwa")?.classList.add("hidden");
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   PRO PACK v3: 10 TÍNH NĂNG MỚI (PIN ẢI · RADAR SĂN ĐỒ · NGẪU NHIÊN · PNG ·
   DISCORD · LỊCH SỬ & KỶ LỤC · HEALTH BAR · MẪU ẢI · THỂ LỰC · DỰ BÁO KC)
   ══════════════════════════════════════════════════════════════════════════ */
const LS_PINNED_STAGES = "nstt_pinned_stages_v1";
const LS_STAGE_HISTORY = "nstt_stage_history_v1";
const LS_STAGE_PB = "nstt_stage_pb_v1";

state.pinnedStages = loadJsonLS(LS_PINNED_STAGES, []);
state.stageHistory = loadJsonLS(LS_STAGE_HISTORY, []);
state.stagePB = loadJsonLS(LS_STAGE_PB, {});

function renderPinnedStagesBar() {
  const bar = $("pinnedStagesBar");
  if (!bar) return;
  if (!state.pinnedStages.length) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }
  bar.classList.remove("hidden");
  bar.innerHTML = `<span class="muted" style="font-size:11px;font-weight:700">📌 Ghim:</span>` +
    state.pinnedStages.map((p) => `
      <span class="pin-stage-pill" data-pid="${esc(p.id)}">
        <span>${esc(p.label)}</span>
        <span class="pin-x" data-unpin="${esc(p.id)}" title="Bỏ ghim">✕</span>
      </span>
    `).join("");
  bar.querySelectorAll(".pin-stage-pill").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.dataset.unpin) {
        e.stopPropagation();
        state.pinnedStages = state.pinnedStages.filter((x) => x.id !== e.target.dataset.unpin);
        saveJsonLS(LS_PINNED_STAGES, state.pinnedStages);
        renderPinnedStagesBar();
        return;
      }
      selectStage(el.dataset.pid);
    });
  });
}

function renderStageHistoryBox() {
  const box = $("stageHistoryBox");
  if (!box) return;
  if (!state.stageHistory.length) {
    box.innerHTML = `<div class="muted" style="font-size:12px;text-align:center;padding:4px">Chưa có lịch sử điểm.</div>`;
    return;
  }
  box.innerHTML = state.stageHistory.slice(0, 15).map((h) => `
    <div class="preset-item">
      <div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
        <b>${esc(h.name)}</b> <small class="muted">· Base ${fmt(h.base)} · MAX ${fmt(h.max)}</small>
      </div>
      <button class="st-tool-btn" data-hjump="${esc(h.id)}">Mở</button>
    </div>
  `).join("");
  box.querySelectorAll("[data-hjump]").forEach((b) => {
    b.addEventListener("click", () => { selectStage(b.dataset.hjump); });
  });
}

function onScoresRendered(sim) {
  if (!sim) return;
  if (typeof triggerScoreFx === "function") triggerScoreFx(sim);
  // 1. Update Enemy Skill Sim if visible
  if (typeof renderEnemySkillSim === "function") renderEnemySkillSim();

  // 2. Record Personal Best & Stage History
  const st = state.currentStage;
  let pbVal = 0;
  if (st && sim.maxScore > 0) {
    const sid = String(st.id);
    const prevPB = Number(state.stagePB[sid] || 0);
    if (sim.maxScore > prevPB) {
      state.stagePB[sid] = sim.maxScore;
      saveJsonLS(LS_STAGE_PB, state.stagePB);
    }
    pbVal = state.stagePB[sid] || sim.maxScore;
    const label = `${st.stageNum ? st.stageNum + " " : ""}${st.name}`.trim();
    state.stageHistory = state.stageHistory.filter((x) => x.id !== sid);
    state.stageHistory.unshift({ id: sid, name: label, base: sim.baseScore, max: sim.maxScore, ts: Date.now() });
    if (state.stageHistory.length > 20) state.stageHistory.length = 20;
    saveJsonLS(LS_STAGE_HISTORY, state.stageHistory);
    if (!$("stageHistoryBox")?.classList.contains("hidden")) renderStageHistoryBox();
  }

  // 3. Render Outfit Health Micro-Bar
  const hb = $("outfitHealthBar");
  if (!hb) return;
  const wornSlots = new Set(state.outfit.map((x) => x.slot));
  const missingCore = [];
  if (!wornSlots.has("hair")) missingCore.push("Tóc");
  if (!wornSlots.has("dress") && (!wornSlots.has("top") || !wornSlots.has("bottom"))) missingCore.push("Đầm/Áo+Quần");
  if (!wornSlots.has("shoes")) missingCore.push("Giày");
  if (!wornSlots.has("makeup")) missingCore.push("Mặt");
  if (!wornSlots.has("dreamweaver")) missingCore.push("Hồn");

  const pills = [];
  if (pbVal > 0) pills.push(`<span class="oh-pill pb">🏅 ${fmt(pbVal)}</span>`);
  if (missingCore.length) pills.push(`<span class="oh-pill warn">⚠️ Thiếu: ${missingCore.join(", ")}</span>`);
  hb.innerHTML = pills.join("");
}

function openUpgradeRadarModal() {
  const modal = $("upgradeRadarModal");
  const list = $("upgradeRadarList");
  if (!modal || !list) return;
  if (!state.ownedIds) {
    list.innerHTML = `<div class="muted" style="padding:14px;text-align:center">Bạn đang ở chế độ <b>Full Top 1</b> (tất cả đồ). Hãy nạp tủ đồ (<code>clothes_date</code> / <code>.wbak</code>) để xem gợi ý món chưa có nên săn!</div>`;
    modal.classList.remove("hidden");
    return;
  }
  const w10 = state.currentWeights || [];
  if (!w10.some((w) => w > 0)) {
    list.innerHTML = `<div class="muted" style="padding:14px;text-align:center">Hãy chọn 1 ải trước!</div>`;
    modal.classList.remove("hidden");
    return;
  }
  // For each slot, take top-3 unowned items by raw score, then evaluate exact net delta
  const candidates = [];
  for (const [slot, arr] of state.itemsBySlot.entries()) {
    const unowned = arr.filter((x) => !state.ownedIds.has(x.id) && !state.bannedIds.has(Number(x.id)));
    if (!unowned.length) continue;
    const topUnowned = unowned.map((it) => ({ it, sc: scoreItem(it, w10) }))
      .sort((a, b) => b.sc - a.sc).slice(0, 2);
    for (const { it, sc } of topUnowned) {
      const gain = calcNetScoreDelta(it, false);
      if (gain > 0) candidates.push({ it, sc, gain });
    }
  }
  candidates.sort((a, b) => b.gain - a.gain);
  const top10 = candidates.slice(0, 10);
  if (!top10.length) {
    list.innerHTML = `<div class="muted" style="padding:14px;text-align:center">🎉 Bạn đã sở hữu gần như toàn bộ đồ mạnh nhất cho ải này!</div>`;
  } else {
    list.innerHTML = top10.map(({ it, sc, gain }, i) => `
      <div class="qs-row" data-rid="${it.id}">
        <img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" alt="" />
        <div class="qs-row-info">
          <b>#${i + 1} ${esc(it.name)}</b>
          <small>${esc(it.slotVn)} · #${it.id} · ${"♥".repeat(Math.min(6, it.rarity || 3))} · ${fmt(sc)}đ</small>
        </div>
        <div><span class="delta-pos">+${fmt(gain)}đ</span></div>
      </div>
    `).join("");
    list.querySelectorAll(".qs-row").forEach((el) => {
      el.addEventListener("click", () => {
        const picked = state.itemsById?.get(Number(el.dataset.rid));
        if (picked) { modal.classList.add("hidden"); openItemDetailModal(picked); }
      });
    });
  }
  modal.classList.remove("hidden");
}

function generateRandomOutfit() {
  if (!state.itemsBySlot?.size) return;
  const pickRand = (arr) => arr.length ? arr[Math.floor(Math.random() * arr.length)] : null;
  const avail = (slot) => (state.itemsBySlot.get(slot) || []).filter((x) => (!state.ownedIds || state.ownedIds.has(x.id)) && !state.bannedIds.has(Number(x.id)));

  const outfit = [];
  const useDress = Math.random() < 0.65;
  const coreList = useDress ? ["hair", "dress", "coat", "hosiery", "shoes", "makeup", "dreamweaver"] : ["hair", "top", "bottom", "coat", "hosiery", "shoes", "makeup", "dreamweaver"];
  let hasPose = false;
  for (const sl of coreList) {
    const it = pickRand(avail(sl));
    if (it) {
      if (Engine?.isPosed?.(it.id)) hasPose = true;
      outfit.push({ ...it, score: scoreItem(it, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(it.id) });
    }
  }
  if (!hasPose) {
    const sk = pickRand(avail("skin"));
    if (sk) outfit.push({ ...sk, score: scoreItem(sk, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(sk.id) });
  }
  // Add 6 random accessories
  const accSlots = [...state.itemsBySlot.keys()].filter((s) => !CORE_SLOTS.has(s) && s !== "skin" && s !== "both_holding");
  for (let i = accSlots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [accSlots[i], accSlots[j]] = [accSlots[j], accSlots[i]]; }
  for (const sl of accSlots.slice(0, 6)) {
    const it = pickRand(avail(sl));
    if (it && !(hasPose && Engine?.isPosed?.(it.id))) {
      outfit.push({ ...it, score: scoreItem(it, state.currentWeights), isOwned: !state.ownedIds || state.ownedIds.has(it.id) });
    }
  }
  state.outfit = outfit;
  renderScores(); renderWornStrip(); renderWardrobeDrawer();
  showToast(`🎲 Đã phối ngẫu nhiên ${outfit.length} món!`);
}

function exportOutfitCardPng() {
  if (!state.outfit?.length || !state.lastSim) { showToast("Chưa có bộ đồ để xuất ảnh!"); return; }
  const W = 900, H = 520;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#fff5f9");
  grad.addColorStop(1, "#fce7f1");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Header bar
  ctx.fillStyle = "#e45d96";
  ctx.fillRect(0, 0, W, 68);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 24px 'Be Vietnam Pro', sans-serif";
  const stTitle = state.currentStage ? `${state.currentStage.stageNum || ""} ${state.currentStage.name}`.trim() : "Bộ Phối Đồ Tùy Chọn";
  ctx.fillText(`NSTT Studio · ${stTitle}`, 24, 42);

  // Score boxes
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(24, 88, 410, 82);
  ctx.fillRect(466, 88, 410, 82);
  ctx.strokeStyle = "#f0c8da"; ctx.lineWidth = 2;
  ctx.strokeRect(24, 88, 410, 82); ctx.strokeRect(466, 88, 410, 82);

  ctx.fillStyle = "#846175"; ctx.font = "600 14px sans-serif";
  ctx.fillText("ĐIỂM GỐC (BASE)", 42, 114);
  ctx.fillText("ĐIỂM TỐI ĐA (MAX SKILL)", 484, 114);
  ctx.fillStyle = "#059669"; ctx.font = "bold 30px sans-serif";
  ctx.fillText(fmt(state.lastSim.baseScore) + " đ", 42, 152);
  ctx.fillStyle = "#c6862a";
  ctx.fillText(fmt(state.lastSim.maxScore) + " đ", 484, 152);

  // 5 attribute breakdown pills
  const bd = state.lastSim.breakdown || [];
  let ax = 24;
  ctx.font = "bold 13px sans-serif";
  for (const b of bd.slice(0, 5)) {
    const lbl = `${b.vn} ${b.weight}%`;
    const tw = ctx.measureText(lbl).width + 20;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(ax, 186, tw, 28);
    ctx.strokeStyle = "#e45d96"; ctx.lineWidth = 1; ctx.strokeRect(ax, 186, tw, 28);
    ctx.fillStyle = "#3f2334"; ctx.fillText(lbl, ax + 10, 205);
    ax += tw + 8;
  }

  // Top 14 equipped items in 2 columns
  ctx.fillStyle = "#3f2334"; ctx.font = "bold 15px sans-serif";
  ctx.fillText(`Trang phục đang mặc (${state.outfit.length} món):`, 24, 242);
  const topItems = state.outfit.slice().sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 14);
  ctx.font = "13px sans-serif";
  topItems.forEach((it, idx) => {
    const col = idx < 7 ? 0 : 1;
    const row = idx % 7;
    const x = col === 0 ? 24 : 466;
    const y = 268 + row * 31;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y - 18, 410, 25);
    ctx.fillStyle = "#c43c78"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(`[${it.slotVn}]`, x + 8, y);
    ctx.fillStyle = "#3f2334"; ctx.font = "13px sans-serif";
    ctx.fillText(String(it.name || "").slice(0, 26), x + 105, y);
    ctx.fillStyle = "#059669"; ctx.font = "bold 12px sans-serif";
    ctx.fillText(fmt(it.score || 0), x + 345, y);
  });

  ctx.fillStyle = "#846175"; ctx.font = "12px sans-serif";
  ctx.fillText("tnpthinh.github.io/nstt-studio-web", 24, H - 14);

  const a = document.createElement("a");
  a.download = `nstt-outfit-${state.currentStage?.id || "custom"}.png`;
  a.href = cv.toDataURL("image/png");
  a.click();
  showToast("📸 Đã tải thẻ ảnh bộ đồ PNG!");
}

function copyDiscordMarkdown() {
  if (!state.outfit?.length || !state.lastSim) { showToast("Chưa có bộ đồ để copy!"); return; }
  const stTitle = state.currentStage ? `${state.currentStage.stageNum || ""} ${state.currentStage.name}`.trim() : "Tự nhập";
  const lines = [
    `**👗 ${stTitle}**`,
    `> Base: **${fmt(state.lastSim.baseScore)}đ** · MAX: **${fmt(state.lastSim.maxScore)}đ** (${state.outfit.length} món)`,
    ""
  ];
  for (const it of sortInGameOrder(state.outfit)) {
    lines.push(`• **${it.slotVn}**: ${it.name} \`#${it.id}\` (${fmt(it.score || 0)}đ)`);
  }
  copyText(lines.join("\n"), "bảng Discord/Zalo");
}

function updateStaminaAndForecast() {
  // 1. Stamina regen (1 per 5 min) + next bonus window (12:00-14:00 & 19:00-21:00)
  const cur = Math.max(0, Number($("txtStamCur")?.value || 0));
  const max = Math.max(1, Number($("txtStamMax")?.value || 120));
  const stamEl = $("lblStamFull");
  if (stamEl) {
    if (cur >= max) {
      stamEl.textContent = "✅ Đã đầy thể lực!";
    } else {
      const mins = (max - cur) * 5;
      const h = Math.floor(mins / 60), m = mins % 60;
      const fullTime = new Date(Date.now() + mins * 60000);
      const hh = String(fullTime.getHours()).padStart(2, "0");
      const mm = String(fullTime.getMinutes()).padStart(2, "0");
      stamEl.textContent = `Đầy sau ${h}g ${m}p (lúc ${hh}:${mm})`;
    }
  }
  const bonusEl = $("lblBonusStamClock");
  if (bonusEl) {
    const now = new Date();
    const minNow = now.getHours() * 60 + now.getMinutes();
    if (minNow >= 720 && minNow < 840) bonusEl.textContent = "🎁 ĐANG GIỜ VÀNG TRƯA (+30 TL)!";
    else if (minNow >= 1140 && minNow < 1260) bonusEl.textContent = "🎁 ĐANG GIỜ VÀNG TỐI (+60 TL)!";
    else {
      let nextMin = minNow < 720 ? 720 : (minNow < 1140 ? 1140 : 1440 + 720);
      const diff = nextMin - minNow;
      const lbl = nextMin === 1140 ? "19:00 (+60)" : "12:00 (+30)";
      bonusEl.textContent = `🎁 ${lbl} sau ${Math.floor(diff / 60)}g ${diff % 60}p`;
    }
  }

  // 2. Diamond Target Forecast
  const fcEl = $("lblDiaForecast");
  if (fcEl) {
    const myDia = Math.max(0, Number($("txtMyDiamonds")?.value || 0));
    const target = Math.max(0, Number($("txtDiaTarget")?.value || 0));
    const perDay = ($("chkDaily65")?.checked ? 65 : 0) + ($("chkMonthly60")?.checked ? 60 : 0) + ($("chkShare15")?.checked ? 15 : 0);
    if (myDia >= target) {
      fcEl.textContent = "✅ Đã đủ kim cương!";
    } else if (perDay <= 0) {
      fcEl.textContent = "Chọn nguồn KC/ngày để tính.";
    } else {
      const days = Math.ceil((target - myDia) / perDay);
      const dt = new Date(Date.now() + days * 86400000);
      fcEl.textContent = `Còn thiếu ${fmt(target - myDia)} KC → đủ sau ${days} ngày (${dt.getDate()}/${dt.getMonth() + 1})`;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderPinnedStagesBar();
  renderStageHistoryBox();
  updateStaminaAndForecast();
  setInterval(updateStaminaAndForecast, 30000);

  // Pin current stage
  $("btnPinStage")?.addEventListener("click", () => {
    const st = state.currentStage;
    if (!st) { showToast("Hãy chọn 1 ải để ghim!"); return; }
    const sid = String(st.id);
    if (state.pinnedStages.some((x) => x.id === sid)) {
      state.pinnedStages = state.pinnedStages.filter((x) => x.id !== sid);
      showToast(`Đã bỏ ghim "${st.name}"`);
    } else {
      const label = `${st.stageNum ? st.stageNum + " " : ""}${st.name}`.trim().slice(0, 24);
      state.pinnedStages.unshift({ id: sid, label });
      if (state.pinnedStages.length > 10) state.pinnedStages.pop();
      showToast(`📌 Đã ghim "${st.name}"!`);
    }
    saveJsonLS(LS_PINNED_STAGES, state.pinnedStages);
    renderPinnedStagesBar();
  });

  // Upgrade Radar, Random Outfit, PNG Export, Discord Copy, History Toggle
  $("btnUpgradeRadar")?.addEventListener("click", openUpgradeRadarModal);
  $("btnCloseUpgradeRadar")?.addEventListener("click", () => $("upgradeRadarModal")?.classList.add("hidden"));
  $("upgradeRadarModal")?.addEventListener("click", (e) => { if (e.target === $("upgradeRadarModal")) $("upgradeRadarModal").classList.add("hidden"); });
  $("btnRandomOutfit")?.addEventListener("click", generateRandomOutfit);
  $("btnExportCardPng")?.addEventListener("click", exportOutfitCardPng);
  $("btnCopyDiscord")?.addEventListener("click", copyDiscordMarkdown);
  $("btnToggleHistory")?.addEventListener("click", () => {
    renderStageHistoryBox();
    $("stageHistoryBox")?.classList.toggle("hidden");
  });

  // Custom Stage Archetype Presets + Random + Flip
  const setCustomSliders = (vals) => {
    vals.forEach((v, i) => {
      const sl = $(`cwSlide${i}`), nm = $(`cwNum${i}`);
      if (sl) sl.value = String(v);
      if (nm) nm.value = String(v);
    });
  };
  $("customPresetsRow")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cp]");
    if (!b) return;
    const vals = b.dataset.cp.split(",").map(Number);
    setCustomSliders(vals);
    showToast(`🎚️ Đã nạp mẫu ${b.textContent.trim()}`);
  });
  $("btnCustomRandom")?.addEventListener("click", () => {
    const vals = Array.from({ length: 5 }, () => {
      const mag = [15, 20, 25, 30, 35, 40][Math.floor(Math.random() * 6)];
      return Math.random() < 0.5 ? mag : -mag;
    });
    setCustomSliders(vals);
    showToast("🎲 Đã tạo trọng số ngẫu nhiên!");
  });
  $("btnCustomFlip")?.addEventListener("click", () => {
    const vals = Array.from({ length: 5 }, (_, i) => -Number($(`cwNum${i}`)?.value || 0));
    setCustomSliders(vals);
    showToast("⇄ Đã đảo ngược 5 cặp thuộc tính!");
  });

  // Stamina & Diamond Forecast inputs
  ["txtStamCur", "txtStamMax", "txtDiaTarget", "txtMyDiamonds", "chkDaily65", "chkMonthly60", "chkShare15"].forEach((id) => {
    $(id)?.addEventListener("input", updateStaminaAndForecast);
    $(id)?.addEventListener("change", updateStaminaAndForecast);
  });

  // Esc also closes Upgrade Radar modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("upgradeRadarModal")?.classList.add("hidden");
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   PRO PACK v4: 32-SHARD FULL DETAILS · HD LIGHTBOX · KHO WEB · 9-TAB SYNC
   ══════════════════════════════════════════════════════════════════════════ */
const DETAIL_SHARD_CACHE = new Map();
const DETAIL_SHARD_INFLIGHT = new Map();

async function loadItemDetailShard(id) {
  const sid = Number(id) % 32;
  if (DETAIL_SHARD_CACHE.has(sid)) {
    return DETAIL_SHARD_CACHE.get(sid)?.[String(id)] || null;
  }
  if (!DETAIL_SHARD_INFLIGHT.has(sid)) {
    DETAIL_SHARD_INFLIGHT.set(
      sid,
      fetch(`data/details/s${sid}.json`)
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({}))
        .then((data) => { DETAIL_SHARD_CACHE.set(sid, data); DETAIL_SHARD_INFLIGHT.delete(sid); return data; })
    );
  }
  const shard = await DETAIL_SHARD_INFLIGHT.get(sid);
  return shard?.[String(id)] || null;
}

/* ── HD Image Lightbox ── */
function openLightbox(src, caption = "") {
  const modal = $("imgLightboxModal");
  const img = $("lightboxImg");
  if (!modal || !img || !src) return;
  img.src = src;
  if ($("lightboxCaption")) $("lightboxCaption").textContent = caption;
  modal.classList.remove("hidden");
}

/* ── Kho Web Hub (5 integrated sites with iframe preview + open external) ── */
let _webHubSrc = "annie_vn";
let _webHubItem = null;

function buildWebHubUrl(src, qText, item) {
  const id = item?.id || (/^\d{4,7}$/.test(qText) ? qText : "");
  const q = encodeURIComponent(qText || item?.nameEn || item?.nameVn || "");
  if (src === "annie_vn") return id ? `https://annie-nikki.homes/vi/items/${id}` : "https://annie-nikki.homes";
  if (src === "annie_cn") return id ? `https://annie-nikki.homes/vi/items/${id}?server=cn` : "https://annie-nikki.homes/?server=cn";
  if (src === "wiki_en") {
    const qEn = encodeURIComponent(qText || item?.nameEn || item?.nameVn || "Love Nikki");
    return `https://lovenikki.fandom.com/wiki/Special:Search?query=${qEn}`;
  }
  if (src === "nikkicalc") return "https://nikkicalc.com/";
  if (src === "bwiki_cn") {
    const qCn = encodeURIComponent(qText || item?.nameCn || "奇迹暖暖");
    return `https://wiki.biligame.com/qjnn/index.php?search=${qCn}`;
  }
  return "https://annie-nikki.homes";
}

const WEB_HUB_SOURCES = [
  { id: "annie_vn", title: "🇻🇳 Annie VN", sub: "Mô tả · Cách chế · Bộ" },
  { id: "annie_cn", title: "🇨🇳 Annie CN", sub: "Bản gốc · Sự kiện CN" },
  { id: "wiki_en",  title: "🇺🇸 Wiki EN", sub: "Tên EN · Mẹo ải" },
  { id: "nikkicalc", title: "📊 Nikki Calc", sub: "Đối chiếu điểm" },
  { id: "bwiki_cn", title: "📖 BiliBili CN", sub: "Từ điển CN" }
];

function renderWebHubCards() {
  const wrap = $("webHubCards");
  if (!wrap) return;
  const q = ($("txtWebHubQuery")?.value || "").trim();
  wrap.innerHTML = WEB_HUB_SOURCES.map((s) => {
    const u = buildWebHubUrl(s.id, q, _webHubItem);
    return `<div class="wh-card">
      <div>
        <div class="wh-card-top"><span class="wh-card-title">${s.title}</span></div>
        <div class="wh-card-sub">${s.sub}</div>
      </div>
      <a class="wh-card-btn" href="${esc(u)}" target="_blank" rel="noopener">↗ Mở tra cứu</a>
    </div>`;
  }).join("");
}

function updateWebHubFrame() {
  renderWebHubCards();
  const q = ($("txtWebHubQuery")?.value || "").trim();
  const url = buildWebHubUrl(_webHubSrc, q, _webHubItem);
  if ($("lblWebHubUrl")) $("lblWebHubUrl").textContent = url;
  if ($("btnWebHubOpenExt")) $("btnWebHubOpenExt").href = url;
  const fr = $("webHubFrame");
  const emb = $("webHubEmbedWrap");
  if (fr && emb && !emb.classList.contains("hidden") && $("view-weblinks")?.classList.contains("active")) {
    if (fr.src !== url) fr.src = url;
  }
}

function syncWebHubItem(it) {
  if (!it) return;
  _webHubItem = it;
  if ($("txtWebHubQuery")) $("txtWebHubQuery").value = it.name || String(it.id);
  updateWebHubFrame();
}

/* ── Global 9-Tab Synchronization Dispatcher ── */
function syncAllViews(reason = "") {
  if (typeof renderHomeDashboard === "function") renderHomeDashboard();
  if (typeof renderCompareView === "function" && $("view-compare")?.classList.contains("active")) renderCompareView();
  if (typeof renderBrowseGallery === "function" && $("view-wardrobe")?.classList.contains("active")) renderBrowseGallery();
  if (activeDetailItem && !$("gwDetailContent")?.classList.contains("hidden")) showWardrobeDetail(activeDetailItem);
  if (typeof renderEnemySkillSim === "function") renderEnemySkillSim();
  if (typeof updateStaminaAndForecast === "function") updateStaminaAndForecast();
  if (reason === "server" && state.currentWeights?.some((w) => w > 0)) runOptimization();
}

document.addEventListener("DOMContentLoaded", () => {
  // Lightbox triggers
  $("btnCloseLightbox")?.addEventListener("click", () => $("imgLightboxModal")?.classList.add("hidden"));
  $("imgLightboxModal")?.addEventListener("click", (e) => { if (e.target === $("imgLightboxModal")) $("imgLightboxModal").classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("imgLightboxModal")?.classList.add("hidden"); });

  ["imgHeroArtwork", "gwdImg", "idmImg"].forEach((id) => {
    $(id)?.addEventListener("click", () => {
      const el = $(id);
      const cap = id === "imgHeroArtwork" ? ($("lblPreviewName")?.textContent || "") : (activeDetailItem?.name || "");
      if (el?.src && !el.src.startsWith("data:image/svg")) openLightbox(el.src, cap);
    });
  });
  $("cmpResultWrap")?.addEventListener("click", (e) => {
    const img = e.target.closest(".cmp-art img");
    if (img?.src && !img.src.startsWith("data:image/svg")) openLightbox(img.src, "");
  });

  // Kho Web Tab wiring
  $("webHubTabs")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-wsrc]");
    if (!b) return;
    _webHubSrc = b.dataset.wsrc;
    document.querySelectorAll("#webHubTabs button").forEach((x) => x.classList.toggle("active", x === b));
    updateWebHubFrame();
  });
  $("btnToggleWebIframe")?.addEventListener("click", () => {
    $("webHubEmbedWrap")?.classList.toggle("hidden");
    updateWebHubFrame();
  });
  $("txtWebHubQuery")?.addEventListener("input", renderWebHubCards);
  $("txtWebHubQuery")?.addEventListener("keydown", (e) => { if (e.key === "Enter") updateWebHubFrame(); });
  document.querySelectorAll('.nav-item[data-view="weblinks"]').forEach((b) => {
    b.addEventListener("click", () => setTimeout(updateWebHubFrame, 40));
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v22 OVERHAUL CONTROLS: ⋯ TIỆN ÍCH · BỘ LỌC ▾ · XÓA LỌC · NGÔN NGỮ MÔ TẢ
   ══════════════════════════════════════════════════════════════════════════ */
state.descLangMode = localStorage.getItem("nstt_desc_lang_v1") || "all";

function updateGwFilterBadge() {
  const btn = $("btnToggleGwFilters");
  if (!btn) return;
  let active = 0;
  if (Number($("selBrowseStar")?.value || 0) > 0) active++;
  if (($("selBrowseSort")?.value || "id") !== "id") active++;
  if (($("selBrowseAttr")?.value ?? "") !== "") active++;
  if (($("selBrowseTag")?.value || "") !== "") active++;
  if (($("selBrowseFolder")?.value || "") !== "") active++;
  if ($("chkBrowseFav")?.checked) active++;
  if ($("chkBrowsePosed")?.checked) active++;
  if ($("chkBrowseHasDesc")?.checked) active++;
  const open = !$("gwFilterDrawer")?.classList.contains("hidden");
  btn.textContent = active > 0 ? `⚙️ Lọc (${active}) ${open ? "▴" : "▾"}` : `⚙️ Bộ lọc ${open ? "▴" : "▾"}`;
  btn.classList.toggle("btn-primary", active > 0);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Phối Đồ: ⋯ Tiện ích drawer & ℹ️ Preview detail button
  $("btnToggleStageMore")?.addEventListener("click", () => {
    $("stageMoreDrawer")?.classList.toggle("hidden");
  });
  $("btnPreviewDetail")?.addEventListener("click", () => {
    if (state.selectedItem) openItemDetailModal(state.selectedItem);
    else showToast("Chọn 1 món trước!");
  });

  // 2. Tủ Đồ: Bộ lọc ▾ drawer + live badge + Xóa lọc
  $("btnToggleGwFilters")?.addEventListener("click", () => {
    $("gwFilterDrawer")?.classList.toggle("hidden");
    updateGwFilterBadge();
  });
  ["selBrowseStar", "selBrowseSort", "selBrowseAttr", "selBrowseTag", "selBrowseFolder", "chkBrowseFav", "chkBrowsePosed", "chkBrowseHasDesc"].forEach((id) => {
    $(id)?.addEventListener("change", updateGwFilterBadge);
  });
  $("btnClearGwFilters")?.addEventListener("click", () => {
    if ($("selBrowseStar")) $("selBrowseStar").value = "0";
    if ($("selBrowseSort")) $("selBrowseSort").value = "id";
    if ($("selBrowseAttr")) $("selBrowseAttr").value = "";
    if ($("selBrowseTag")) $("selBrowseTag").value = "";
    if ($("selBrowseFolder")) $("selBrowseFolder").value = "";
    if ($("chkBrowseFav")) $("chkBrowseFav").checked = false;
    if ($("chkBrowsePosed")) $("chkBrowsePosed").checked = false;
    if ($("chkBrowseHasDesc")) $("chkBrowseHasDesc").checked = false;
    if ($("txtBrowseSearch")) $("txtBrowseSearch").value = "";
    state.suitsMode = false;
    state.activeSuitFilter = null;
    $("btnToggleSuitsMode")?.classList.remove("btn-primary");
    updateGwFilterBadge();
    renderBrowseGallery();
    showToast("↺ Đã xóa tất cả bộ lọc!");
  });
  updateGwFilterBadge();

  // 3. Description Language Switcher (all / vn / en / cn)
  const syncDescLangBtns = () => {
    document.querySelectorAll("#gwdDescLangBtns .dlt-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.dl === state.descLangMode);
    });
  };
  syncDescLangBtns();
  $("gwdDescLangBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest(".dlt-btn[data-dl]");
    if (!b) return;
    state.descLangMode = b.dataset.dl;
    try { localStorage.setItem("nstt_desc_lang_v1", state.descLangMode); } catch {}
    syncDescLangBtns();
    if (activeDetailItem) showWardrobeDetail(activeDetailItem);
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v24 GPU 120HZ EFFECTS CONTROLLER (✨ Đầy đủ · 🍃 Nhẹ · ⛔ Tắt)
   ══════════════════════════════════════════════════════════════════════════ */
const LS_FX_MODE = "nstt_fx_mode_v1";
let _prevMaxFx = 0;

function triggerFxClass(el, cls) {
  if (!el || document.body.classList.contains("fx-off")) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function triggerScoreFx(sim) {
  if (!sim || document.body.classList.contains("fx-off")) return;
  if (sim.maxScore !== _prevMaxFx && _prevMaxFx > 0) {
    triggerFxClass($("valBaseScore"), "fx-score-pop");
    triggerFxClass($("valMaxScore"), "fx-score-pop");
  }
  _prevMaxFx = sim.maxScore;
}

function applyFxMode(mode) {
  const m = (mode === "lite" || mode === "off") ? mode : "full";
  document.body.classList.remove("fx-full", "fx-lite", "fx-off");
  document.body.classList.add("fx-" + m);
  document.querySelectorAll("#fxModeBtns button[data-fx]").forEach((b) => {
    b.classList.toggle("active", b.dataset.fx === m);
  });
  try { localStorage.setItem(LS_FX_MODE, m); } catch {}
}

document.addEventListener("DOMContentLoaded", () => {
  applyFxMode(localStorage.getItem(LS_FX_MODE) || "full");
  $("fxModeBtns")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-fx]");
    if (!b) return;
    applyFxMode(b.dataset.fx);
    showToast(`✨ Hiệu ứng: ${b.textContent.trim()}`);
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v27 WAVE 1: SLOT LOCK · COMMAND PALETTE (CTRL+K) · MULTI-MODE SCOREBOARD · BASE↔SKILL DIFF
   ══════════════════════════════════════════════════════════════════════════ */
state.lockedSlots = new Map();
state.scoreboardMode = "arena";

function updateLocksUI() {
  const btn = $("btnClearLocks"), cnt = $("cntLocks");
  if (!btn) return;
  const n = state.lockedSlots.size;
  if (cnt) cnt.textContent = String(n);
  btn.classList.toggle("hidden", n === 0);
}

function toggleLockSlot(it) {
  if (!it) return;
  const id = Number(it.id);
  if (state.lockedSlots.get(it.slot) === id) {
    state.lockedSlots.delete(it.slot);
    showToast(`🔓 Đã mở khóa [${it.slotVn}] ${it.name}`);
  } else {
    // Enforce mutual exclusion when locking
    if (it.slot === "dress") { state.lockedSlots.delete("top"); state.lockedSlots.delete("bottom"); }
    else if (it.slot === "top" || it.slot === "bottom") state.lockedSlots.delete("dress");
    if (it.slot === "both_holding") { state.lockedSlots.delete("left_holding"); state.lockedSlots.delete("right_holding"); }
    else if (it.slot === "left_holding" || it.slot === "right_holding") state.lockedSlots.delete("both_holding");
    state.lockedSlots.set(it.slot, id);
    showToast(`🔒 Đã khóa [${it.slotVn}] ${it.name} — tự tối ưu các ô còn lại!`);
  }
  updateLocksUI();
  runOptimization();
}

/* ── Jump to any stage cleanly (switches category/chapter/stage & opens Phối Đồ) ── */
function jumpToStageById(stageId) {
  const st = state.stages.find((s) => String(s.id) === String(stageId));
  if (!st) return;
  state.activeCategory = st.category;
  if ($("selCategory")) $("selCategory").value = st.category;
  document.querySelectorAll(".cat-tab").forEach((x) => x.classList.toggle("active", x.dataset.cat === st.category));
  if ($("txtGlobalSearch")) $("txtGlobalSearch").value = "";
  if ($("selChapter")) $("selChapter").value = "__ALL__";
  populateStages();
  if ($("selStage")) $("selStage").value = st.id;
  selectStage(st.id);
  switchView("dressing");
}

/* ── Multi-Mode Scoreboard (Arena 17 · Đấu Hội 19 · Hội Stylist · Cốt Truyện) ── */
window._sbLastRows = [];
async function renderArena17() {
  const mode = state.scoreboardMode || "arena";
  const titles = {
    arena: ["🏆 STYLIST ARENA", "Bảng Điểm 17 Chủ Đề Khu Thi Đấu"],
    coop: ["⚔️ ĐẤU HỘI (CO-OP)", "Bảng Điểm 19 Chủ Đề Đấu Hội"],
    association: ["🏛️ HỘI STYLIST", "Bảng Điểm Hội Stylist"],
    story: ["📖 CỐT TRUYỆN", "Bảng Điểm Các Ải Cốt Truyện"]
  };
  if ($("lblScoreboardEyebrow")) $("lblScoreboardEyebrow").textContent = titles[mode][0];
  if ($("lblScoreboardTitle")) $("lblScoreboardTitle").textContent = titles[mode][1];

  let pool = [];
  if (mode === "arena") pool = state.stages.filter((s) => s.volId === "arena" || (s.category && s.category.startsWith("🏆")));
  else if (mode === "coop") pool = state.stages.filter((s) => s.volId === "coop" || (s.category && s.category.startsWith("⚔️")));
  else if (mode === "association") pool = state.stages.filter((s) => s.volId === "association" || (s.category && s.category.startsWith("🏛️")));
  else pool = state.stages.filter((s) => s.volId === "1" || s.volId === "2" || s.volId === "3");

  // Lazy-load official rankings bucket for this scoreboard mode if needed
  const neededVols = [...new Set(pool.map((s) => s.volId).filter(Boolean))];
  if (neededVols.some((v) => RANKING_BUCKET_MAP[v] && !state.officialRankings[RANKING_BUCKET_MAP[v]])) {
    if ($("lblArena17Meta")) $("lblArena17Meta").textContent = "⏳ Đang nạp bảng điểm APK...";
    await Promise.all(neededVols.map((v) => ensureRankingBucket(v)));
  }

  // Chapter selector for Association & Story
  const chSel = $("selScoreboardChapter");
  if (chSel) {
    if (mode === "association" || mode === "story") {
      const chs = [...new Set(pool.map((s) => `${s.category.replace(/^[^\s]+\s/, "")} · ${s.chapter}`))];
      const prev = chSel.value;
      chSel.innerHTML = chs.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
      chSel.classList.remove("hidden");
      if (chs.includes(prev)) chSel.value = prev;
      const curCh = chSel.value;
      pool = pool.filter((s) => `${s.category.replace(/^[^\s]+\s/, "")} · ${s.chapter}` === curCh);
    } else {
      chSel.classList.add("hidden");
    }
  }

  const q = normalizeVi(($("txtScoreboardFilter")?.value || "").trim());
  if (q) pool = pool.filter((s) => normalizeVi(`${s.stageNum} ${s.name}`).includes(q));

  const rows = pool.map((st) => {
    const opt = optimizeForWeights(st.weights, state.ownedIds, st.stageTags || null, st);
    const sim = computeTotals(opt.slots, st.weights, $("chkNoSkin").checked, st.stageTags || null, st);
    return { id: st.id, label: st.stageNum && mode !== "arena" ? `${st.stageNum} — ${st.name}` : st.name, base: sim.baseScore, min: sim.minScore, max: sim.maxScore, guide: sim.timingGuide };
  }).sort((a, b) => b.max - a.max);

  window._sbLastRows = rows;
  const avgB = Math.round(rows.reduce((s, r) => s + r.base, 0) / Math.max(1, rows.length));
  const avgM = Math.round(rows.reduce((s, r) => s + r.max, 0) / Math.max(1, rows.length));
  $("lblArena17Meta").textContent = `${rows.length} ải · Tủ đồ: ${state.wardrobeName || "Full Top 1"} · TB Gốc: ${fmt(avgB)}đ · 🔥 TB MAX: ${fmt(avgM)}đ`;
  $("arena17Body").innerHTML = rows.map((r, i) => `
    <tr class="sb-row-click" data-stid="${esc(r.id)}" title="Bấm để mở ải này trong Phối Đồ">
      <td>${i + 1}</td>
      <td><strong>${esc(r.label)}</strong></td>
      <td>${fmt(r.base)}</td>
      <td>${fmt(r.min)}</td>
      <td class="max-col">${fmt(r.max)}</td>
      <td class="muted">${esc(r.guide)}</td>
    </tr>
  `).join("") || `<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">Không tìm thấy ải phù hợp.</td></tr>`;
  window._arena17Report = rows.map((r, i) => `${i + 1}. ${r.label} | Gốc: ${fmt(r.base)} | Sàn: ${fmt(r.min)} | MAX: ${fmt(r.max)} | ${r.guide}`).join("\n");
}

function exportScoreboardCsv() {
  const rows = window._sbLastRows || [];
  if (!rows.length) { showToast("Chưa có dữ liệu bảng điểm!"); return; }
  const csv = ["STT,Ải,Điểm Gốc,Sàn,MAX Skill,Mẹo Skill"]
    .concat(rows.map((r, i) => `${i + 1},"${String(r.label).replace(/"/g, '""')}",${r.base},${r.min},${r.max},"${String(r.guide).replace(/"/g, '""')}"`))
    .join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `nstt-scoreboard-${state.scoreboardMode || "arena"}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  showToast("📥 Đã xuất bảng điểm CSV!");
}

/* ── Base vs Skill Diff Modal ── */
function openBaseSkillDiffModal() {
  const modal = $("baseSkillDiffModal"), body = $("bsDiffBody");
  if (!modal || !body || !Engine || !state.engineIndex) return;
  const w10 = state.currentWeights;
  const noSkin = !!$("chkNoSkin")?.checked;
  const guildPct = Number($("selGuildBonus")?.value || 0);
  const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9), casts = Number($("selSmileCasts")?.value || 2);
  const stageTags = state.currentStage?.stageTags || null;
  const officialScores = getStageOfficialScores(state.currentStage);
  const blacklist = getStageBlacklistSet(state.currentStage);
  const lockedBySlot = state.lockedSlots?.size > 0 ? state.lockedSlots : null;
  let ownedIds = state.ownedIds || null;
  if (state.bannedIds?.size > 0) {
    ownedIds = ownedIds
      ? new Set([...ownedIds].filter((id) => !state.bannedIds.has(Number(id))))
      : new Set(state.items.filter((x) => !state.bannedIds.has(Number(x.id))).map((x) => x.id));
  }
  const baseOpts = { noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, lockedBySlot, smilePct: 0, charmPct: 0, casts: 1 };
  const skOpts = { noSkin, guildPct, ownedIds, stageTags, officialScores, blacklist, lockedBySlot, smilePct: SMILE_PCT[sLv] || 0, charmPct: CHARM_PCT[cLv] || 0, casts };
  const baseRes = Engine.optimizeExact(state.engineIndex, w10, baseOpts);
  const skRaw = Engine.optimizeExact(state.engineIndex, w10, skOpts);
  const skRes = skRaw ? Engine.polishExact(state.engineIndex, w10, skOpts, skRaw) : null;
  if (!baseRes || !skRes) { showToast("Chưa đủ dữ liệu để so sánh!"); return; }
  const bSim = Engine.computeTotals(baseRes.outfit, w10, skOpts);
  const sSim = skRes.sim;
  const dBase = sSim.baseScore - bSim.baseScore;
  const dMax = sSim.maxScore - bSim.maxScore;

  const bMap = new Map(baseRes.outfit.map((x) => [x.slot, x]));
  const sMap = new Map(skRes.outfit.map((x) => [x.slot, x]));
  const allSlots = [...new Set([...bMap.keys(), ...sMap.keys()])];
  const diffs = [];
  for (const sl of allSlots) {
    const bi = bMap.get(sl), si = sMap.get(sl);
    if (bi?.id === si?.id) continue;
    diffs.push({ slotVn: (bi || si).slotVn, bi, si });
  }

  body.innerHTML = `
    <div class="bs-summary-grid">
      <div class="bs-sum-card">
        <div class="bs-sum-lbl">🎯 Bộ Base (Khớp Annie Nikki)</div>
        <div class="bs-sum-val">${fmt(bSim.baseScore)} <small class="muted" style="font-size:12px">gốc</small></div>
        <div class="muted" style="font-size:12px;margin-top:2px">MAX Skill: <b>${fmt(bSim.maxScore)}đ</b></div>
      </div>
      <div class="bs-sum-card gold">
        <div class="bs-sum-lbl">⚡ Bộ Tối Ưu Skill (${skRes.targets?.k1Vn || ""}${skRes.targets?.k2Vn ? " + " + skRes.targets.k2Vn : ""})</div>
        <div class="bs-sum-val" style="color:var(--gold)">${fmt(sSim.maxScore)} <small style="font-size:12px">MAX (+${fmt(Math.max(0, dMax))})</small></div>
        <div class="muted" style="font-size:12px;margin-top:2px">Base: <b>${fmt(sSim.baseScore)}đ</b> (${dBase >= 0 ? "+" : ""}${fmt(dBase)})</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:12px">
      <button type="button" class="btn-soft sm-btn" id="btnApplyBaseFromDiff">🎯 Dùng Bộ Base</button>
      <button type="button" class="btn-primary sm-btn" id="btnApplySkillFromDiff">⚡ Dùng Bộ Tối Ưu Skill</button>
    </div>
    ${diffs.length
      ? `<div class="muted" style="font-size:11.5px;margin-bottom:8px">Có <b>${diffs.length} ô</b> khác nhau giữa Base và Skill:</div>` +
        diffs.map((d) => `<div class="bs-diff-row">
          <div class="bs-diff-slot">${esc(d.slotVn)}</div>
          <div class="bs-diff-item">${d.bi ? `<img src="${iconUrl(d.bi.id)}" onerror="__nsttImgErr(this,${d.bi.id},0)" /><span>${esc(d.bi.name)}</span>` : '<span class="muted">(Trống)</span>'}</div>
          <div class="bs-diff-arr">→</div>
          <div class="bs-diff-item">${d.si ? `<img src="${iconUrl(d.si.id)}" onerror="__nsttImgErr(this,${d.si.id},0)" /><span>${esc(d.si.name)}</span>` : '<span class="muted">(Bỏ)</span>'}</div>
        </div>`).join("")
      : `<div class="muted" style="text-align:center;padding:16px">✅ Hai bộ trùng khớp 100% — bộ Base đã đạt điểm MAX Skill tối ưu nhất ở ải này!</div>`
    }
  `;
  $("btnApplyBaseFromDiff")?.addEventListener("click", () => {
    if ($("chkOptSkill")) $("chkOptSkill").checked = false;
    $("chkOptSkill")?.dispatchEvent(new Event("change"));
    modal.classList.add("hidden");
  });
  $("btnApplySkillFromDiff")?.addEventListener("click", () => {
    if ($("chkOptSkill")) $("chkOptSkill").checked = true;
    $("chkOptSkill")?.dispatchEvent(new Event("change"));
    modal.classList.add("hidden");
  });
  modal.classList.remove("hidden");
}

/* ── Command Palette (Ctrl+K Spotlight Search across Stages · Items · Suits · Actions) ── */
let _cmdItems = [];
let _cmdIdx = 0;

function openCmdPalette() {
  const modal = $("cmdPaletteModal"), inp = $("txtCmdInput");
  if (!modal || !inp) return;
  modal.classList.remove("hidden");
  inp.value = "";
  renderCmdResults("");
  setTimeout(() => inp.focus(), 20);
}

function closeCmdPalette() {
  $("cmdPaletteModal")?.classList.add("hidden");
}

function renderCmdResults(rawQ) {
  const box = $("cmdResults"), meta = $("cmdCountMeta");
  if (!box) return;
  const q = normalizeVi((rawQ || "").trim());
  const out = [];

  const quickActions = [
    { ico: "👗", title: "Mở Phòng Phối Đồ", sub: "Tối ưu & thử đồ ải hiện tại", tag: "Tab", run: () => switchView("dressing") },
    { ico: "⚔️", title: "Mở Kỹ Năng & Mô Phỏng", sub: "Mi Gió · Mỉm Cười · Kiểm chứng", tag: "Tab", run: () => switchView("skills") },
    { ico: "📊", title: "Mở Bảng Điểm (KTĐ / Đấu Hội / Hội / Truyện)", sub: "Xem & xuất CSV toàn bộ bảng điểm", tag: "Tab", run: () => switchView("arena17") },
    { ico: "🗂️", title: "Mở Tủ Đồ (31.710 món & 2.136 bộ)", sub: "Tra cứu 3 ngôn ngữ · Cách chế · Tag", tag: "Tab", run: () => switchView("wardrobe") },
    { ico: "🎚️", title: "Tự Nhập Ải Sự Kiện (5 Cặp + Tag)", sub: "Chấm điểm ải tùy chỉnh", tag: "Tab", run: () => switchView("custom") },
    { ico: "⚖️", title: "So Sánh Bộ Base ↔ Bộ Skill", sub: "Xem từng ô chênh lệch Base/MAX", tag: "Lệnh", run: () => openBaseSkillDiffModal() },
    { ico: "🎯", title: "Đổi Chế Độ Base ↔ Skill", sub: "Bật/tắt tối ưu theo kỹ năng", tag: "Lệnh", run: () => $("btnToggleOptMode")?.click() },
    { ico: "⚙️", title: "Mở Cài Đặt & Giao Diện", sub: "Chủ đề · Font · Hiệu ứng · Nhạc", tag: "Lệnh", run: () => $("btnOpenSettings")?.click() }
  ];

  if (!q) {
    out.push({ group: "⚡ Thao Tác Nhanh" });
    quickActions.forEach((a) => out.push({ type: "action", ...a }));
    const arenas = state.stages.filter((s) => s.volId === "arena").slice(0, 6);
    if (arenas.length) {
      out.push({ group: "🏆 Khu Thi Đấu Nổi Bật" });
      arenas.forEach((st) => out.push({ type: "stage", ico: "🏆", title: st.name, sub: st.category, tag: "Ải", run: () => jumpToStageById(st.id) }));
    }
  } else {
    // 1. Matching stages (up to 8) — pre-indexed _q
    const stHits = [];
    for (const st of state.stages) {
      if ((st._q || st.searchKey).includes(q)) {
        stHits.push(st);
        if (stHits.length >= 8) break;
      }
    }
    if (stHits.length) {
      out.push({ group: `🗺️ Ải (${stHits.length})` });
      stHits.forEach((st) => out.push({
        type: "stage", ico: "🗺️",
        title: st.stageNum ? `${st.stageNum} — ${st.name}` : st.name,
        sub: `${st.category} · ${st.chapter}`,
        tag: "Mở ải",
        run: () => jumpToStageById(st.id)
      }));
    }

    // 2. Matching items (VN / EN / CN / ID, up to 12) — pre-indexed _q (30x faster!)
    const itHits = [];
    for (const it of state.items) {
      if (it._q ? it._q.includes(q) : (String(it.id).includes(q) || normalizeVi(it.nameVn || it.name).includes(q))) {
        itHits.push(it);
        if (itHits.length >= 12) break;
      }
    }
    if (itHits.length) {
      out.push({ group: `👗 Món Đồ (${itHits.length})` });
      itHits.forEach((it) => out.push({
        type: "item", img: iconUrl(it.id), id: it.id,
        title: it.name,
        sub: `${it.slotVn} · #${it.id}${it.nameEn ? " · " + it.nameEn : ""}`,
        tag: `${it.rarity || 0}♥`,
        run: () => openItemDetailModal(it)
      }));
    }

    // 3. Matching suits (up to 6)
    const suHits = [];
    for (const s of (state.suitsList || [])) {
      if (normalizeVi(s[1] || "").includes(q)) {
        suHits.push(s);
        if (suHits.length >= 6) break;
      }
    }
    if (suHits.length) {
      out.push({ group: `👑 Bộ Trang Phục (${suHits.length})` });
      suHits.forEach((s) => out.push({
        type: "suit", ico: "👑",
        title: s[1],
        sub: `${(s[4] || []).length} món · ${s[2] || "NSTT"}`,
        tag: "Xem bộ",
        run: () => {
          state.activeSuitFilter = { id: s[0], name: s[1], ids: new Set((s[4] || []).map(Number)) };
          state.suitsMode = false;
          switchView("wardrobe");
          renderBrowseGallery();
        }
      }));
    }

    // 4. Matching actions
    const actHits = quickActions.filter((a) => normalizeVi(a.title + " " + a.sub).includes(q));
    if (actHits.length) {
      out.push({ group: "⚡ Lệnh" });
      actHits.forEach((a) => out.push({ type: "action", ...a }));
    }
  }

  _cmdItems = out.filter((x) => !x.group);
  _cmdIdx = 0;
  if (meta) meta.textContent = `${_cmdItems.length} kết quả`;
  if (!_cmdItems.length) {
    box.innerHTML = `<div class="muted" style="text-align:center;padding:24px">Không tìm thấy kết quả cho "${esc(rawQ)}".</div>`;
    return;
  }
  let idx = 0;
  box.innerHTML = out.map((x) => {
    if (x.group) return `<div class="cmd-group-lbl">${esc(x.group)}</div>`;
    const cur = idx++;
    return `<div class="cmd-item${cur === 0 ? " active" : ""}" data-cidx="${cur}">
      ${x.img ? `<img src="${x.img}" onerror="__nsttImgErr(this,${x.id},0)" />` : `<div class="cmd-item-ico">${x.ico || "✨"}</div>`}
      <div class="cmd-item-main">
        <div class="cmd-item-title">${esc(x.title)}</div>
        <div class="cmd-item-sub">${esc(x.sub)}</div>
      </div>
      <span class="cmd-item-tag">${esc(x.tag)}</span>
    </div>`;
  }).join("");
}

function execCmdIdx(i) {
  const rec = _cmdItems[i];
  if (!rec) return;
  closeCmdPalette();
  rec.run();
}

document.addEventListener("DOMContentLoaded", () => {
  $("btnClearLocks")?.addEventListener("click", () => {
    state.lockedSlots.clear();
    updateLocksUI();
    runOptimization();
    showToast("🔓 Đã mở khóa tất cả các ô!");
  });

  $("btnBaseSkillDiff")?.addEventListener("click", openBaseSkillDiffModal);
  $("btnCloseBsDiff")?.addEventListener("click", () => $("baseSkillDiffModal")?.classList.add("hidden"));
  $("baseSkillDiffModal")?.addEventListener("click", (e) => { if (e.target === $("baseSkillDiffModal")) $("baseSkillDiffModal").classList.add("hidden"); });

  // Scoreboard controls
  $("scoreboardModeRow")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-sbm]");
    if (!b) return;
    state.scoreboardMode = b.dataset.sbm;
    document.querySelectorAll("#scoreboardModeRow button[data-sbm]").forEach((x) => x.classList.toggle("active", x === b));
    renderArena17();
  });
  $("selScoreboardChapter")?.addEventListener("change", () => renderArena17());
  $("txtScoreboardFilter")?.addEventListener("input", () => renderArena17());
  $("btnExportScoreboardCsv")?.addEventListener("click", exportScoreboardCsv);
  $("arena17Body")?.addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-stid]");
    if (tr?.dataset.stid) jumpToStageById(tr.dataset.stid);
  });

  // Command Palette wiring
  $("btnOpenCmdPalette")?.addEventListener("click", openCmdPalette);
  $("cmdPaletteModal")?.addEventListener("click", (e) => { if (e.target === $("cmdPaletteModal")) closeCmdPalette(); });
  $("txtCmdInput")?.addEventListener("input", (e) => renderCmdResults(e.target.value));
  $("cmdResults")?.addEventListener("click", (e) => {
    const el = e.target.closest(".cmd-item[data-cidx]");
    if (el) execCmdIdx(Number(el.dataset.cidx));
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("cmdPaletteModal")?.classList.contains("hidden")) openCmdPalette(); else closeCmdPalette();
      return;
    }
    if (!$("cmdPaletteModal")?.classList.contains("hidden")) {
      if (e.key === "Escape") { closeCmdPalette(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!_cmdItems.length) return;
        _cmdIdx = (_cmdIdx + (e.key === "ArrowDown" ? 1 : -1) + _cmdItems.length) % _cmdItems.length;
        const nodes = $("cmdResults")?.querySelectorAll(".cmd-item");
        nodes?.forEach((n, i) => {
          n.classList.toggle("active", i === _cmdIdx);
          if (i === _cmdIdx) n.scrollIntoView({ block: "nearest" });
        });
      } else if (e.key === "Enter") {
        e.preventDefault();
        execCmdIdx(_cmdIdx);
      }
    } else if (e.key === "Escape") {
      $("baseSkillDiffModal")?.classList.add("hidden");
    }
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v28 WAVE 2: CRAFT SHOPPING LIST · SUIT RADAR · CUSTOM EVENT TAGS · GLOBAL HUNTER
   ══════════════════════════════════════════════════════════════════════════ */
const LS_CRAFT_QUEUE = "nstt_craft_queue_v1";
const LS_CRAFT_DONE = "nstt_craft_done_v1";
const LS_CUSTOM_STAGES = "nstt_custom_stages_v1";

state.craftQueue = loadJsonLS(LS_CRAFT_QUEUE, []);
state.craftDone = new Set((loadJsonLS(LS_CRAFT_DONE, []) || []).map(Number));
state.savedCustomStages = loadJsonLS(LS_CUSTOM_STAGES, []);
state.suitRadarFilter = "all";
state.globalHunterMode = "all";

function updateCraftBadge() {
  if ($("cntCraftQueue")) $("cntCraftQueue").textContent = String(state.craftQueue.length);
}

function addIdsToCraftQueue(ids, label = "") {
  const cur = new Set(state.craftQueue.map(Number));
  let added = 0;
  for (const id of ids) {
    const n = Number(id);
    if (n > 0 && !cur.has(n)) { cur.add(n); state.craftQueue.push(n); added++; }
  }
  saveJsonLS(LS_CRAFT_QUEUE, state.craftQueue);
  updateCraftBadge();
  showToast(added > 0 ? `🪡 Đã thêm ${added} món ${label} vào Sổ Chế Tạo!` : `Món ${label} đã có sẵn trong Sổ Chế Tạo!`);
}

async function renderCraftPlanner() {
  const body = $("craftPlannerBody");
  if (!body) return;
  if (!state.craftQueue.length) {
    body.innerHTML = `<div class="muted" style="text-align:center;padding:28px">Chưa có món nào trong Sổ Chế Tạo.<br>Mở <b>Tủ Đồ</b> → bấm nút <b>🪡</b> trên món đồ hoặc góc phải thẻ <b>👑 Bộ đồ</b> để gom toàn bộ nguyên liệu cần farm!</div>`;
    return;
  }
  body.innerHTML = `<div class="muted" style="text-align:center;padding:20px">⏳ Đang tải công thức chế tạo / tiến hóa / nhuộm từ 32 gói dữ liệu...</div>`;
  const details = await Promise.all(state.craftQueue.map((id) => loadItemDetailShard(id)));
  const agg = new Map(); // matId -> { id, name, qty, type, sources: Set }
  const noRecipe = [];

  state.craftQueue.forEach((tid, idx) => {
    const d = details[idx];
    const tItem = state.itemsById?.get(Number(tid));
    const tName = tItem?.name || `#${tid}`;
    let found = false;
    const pushMats = (arr, kind) => {
      if (!Array.isArray(arr) || !arr.length) return;
      found = true;
      for (const m of arr) {
        const mid = Number(m[0]), qty = Number(m[1] || 1), mName = m[2] || state.itemsById?.get(mid)?.name || `#${mid}`;
        const prev = agg.get(mid);
        if (prev) { prev.qty += qty; prev.forItems.add(tName); }
        else agg.set(mid, { id: mid, name: mName, qty, kind, forItems: new Set([tName]) });
      }
    };
    if (d) { pushMats(d.rc, "Chế"); pushMats(d.up, "Tiến hóa"); pushMats(d.cu, "Nhuộm"); }
    if (!found) noRecipe.push({ id: tid, name: tName, ob: d?.ob || [] });
  });

  // Load drop info for aggregated materials
  const matIds = [...agg.keys()];
  const matDetails = await Promise.all(matIds.map((id) => loadItemDetailShard(id)));
  matIds.forEach((mid, i) => {
    const md = matDetails[i];
    const rec = agg.get(mid);
    rec.ob = md?.ob || [];
    rec.dr = md?.dr || [];
    rec.owned = !!(state.ownedIds && state.ownedIds.has(mid));
  });

  const matsSorted = [...agg.values()].sort((a, b) => {
    const da = state.craftDone.has(a.id) ? 1 : 0, db = state.craftDone.has(b.id) ? 1 : 0;
    if (da !== db) return da - db;
    return b.qty - a.qty;
  });
  const doneCnt = matsSorted.filter((m) => state.craftDone.has(m.id)).length;
  const pct = matsSorted.length ? Math.round((doneCnt / matsSorted.length) * 100) : 0;

  body.innerHTML = `
    <div class="idm-lbl">🎯 Mục tiêu chế tạo (${state.craftQueue.length} món)</div>
    <div class="craft-targets-row">
      ${state.craftQueue.map((id) => {
        const it = state.itemsById?.get(Number(id));
        return `<span class="craft-target-pill">
          <img src="${iconUrl(id)}" onerror="__nsttImgErr(this,${id},0)" />
          <span>${esc(it?.name || "#" + id)}</span>
          <button type="button" data-rmcraft="${id}" title="Bỏ món này">✕</button>
        </span>`;
      }).join("")}
    </div>
    ${matsSorted.length ? `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div class="idm-lbl" style="margin:0">📦 Nguyên liệu gộp (${doneCnt}/${matsSorted.length} đã đánh dấu · ${pct}%)</div>
        <button type="button" class="btn-soft sm-btn" id="btnCopyCraftList">📋 Copy danh sách</button>
      </div>
      <div>
        ${matsSorted.map((m) => {
          const isDone = state.craftDone.has(m.id);
          const srcTxt = m.ob.length ? m.ob.slice(0, 2).join(" · ") : (m.dr.length ? "Rơi ải: " + m.dr.join(", ") : "Tra nguồn trong Tủ Đồ");
          return `<div class="craft-mat-row${isDone ? " done" : ""}">
            <input type="checkbox" data-donecraft="${m.id}" ${isDone ? "checked" : ""} />
            <img src="${iconUrl(m.id)}" onerror="__nsttImgErr(this,${m.id},0)" />
            <div class="craft-mat-info">
              <div class="craft-mat-name">${esc(m.name)} <span class="muted" style="font-weight:500">#${m.id}</span>${m.owned ? ' <span style="color:var(--emerald);font-size:11px">✓ Có trong tủ</span>' : ""}</div>
              <div class="craft-mat-sub">${esc(srcTxt)} · Dùng cho: ${esc([...m.forItems].slice(0, 3).join(", "))}</div>
            </div>
            <span class="craft-qty-badge">×${m.qty}</span>
          </div>`;
        }).join("")}
      </div>
    ` : ""}
    ${noRecipe.length ? `
      <div class="idm-lbl" style="margin-top:12px">ℹ️ Món không cần chế tạo (nhận trực tiếp / sự kiện: ${noRecipe.length})</div>
      <div class="muted" style="font-size:12px;line-height:1.6">
        ${noRecipe.map((x) => `• <b>${esc(x.name)}</b>: ${esc(x.ob.join(", ") || "Sự kiện / Cửa hàng")}`).join("<br>")}
      </div>
    ` : ""}
  `;

  body.querySelectorAll("button[data-rmcraft]").forEach((b) => b.addEventListener("click", () => {
    const rid = Number(b.dataset.rmcraft);
    state.craftQueue = state.craftQueue.filter((x) => Number(x) !== rid);
    saveJsonLS(LS_CRAFT_QUEUE, state.craftQueue);
    updateCraftBadge();
    renderCraftPlanner();
  }));
  body.querySelectorAll("input[data-donecraft]").forEach((chk) => chk.addEventListener("change", () => {
    const mid = Number(chk.dataset.donecraft);
    if (chk.checked) state.craftDone.add(mid); else state.craftDone.delete(mid);
    saveJsonLS(LS_CRAFT_DONE, [...state.craftDone]);
    renderCraftPlanner();
  }));
  $("btnCopyCraftList")?.addEventListener("click", () => {
    const lines = matsSorted.map((m) => `${state.craftDone.has(m.id) ? "[x]" : "[ ]"} ${m.name} ×${m.qty} (${m.ob[0] || ""})`);
    copyText(lines.join("\n"), "danh sách nguyên liệu");
  });
}

/* ── Global Top-Scoring Hunter ── */
function renderGlobalHunter() {
  const box = $("ghList");
  if (!box || !state.topScoring) return;
  const mode = state.globalHunterMode || "all";
  const onlyMissing = !!$("chkGhOnlyMissing")?.checked && !!state.ownedIds;
  const rows = [];
  for (const [idStr, ts] of Object.entries(state.topScoring)) {
    const id = Number(idStr);
    if (onlyMissing && state.ownedIds.has(id)) continue;
    const it = state.itemsById?.get(id);
    if (!it) continue;
    const [tot, t1, a, c, g, s, ex] = ts;
    let score = 0;
    if (mode === "all") score = t1 * 3 + tot;
    else if (mode === "arena") score = a * 10 + t1;
    else if (mode === "coop") score = c * 10 + t1;
    else if (mode === "assoc") score = g * 5 + t1;
    else if (mode === "story") score = s * 3 + t1;
    if (mode !== "all" && ((mode === "arena" && !a) || (mode === "coop" && !c) || (mode === "assoc" && !g) || (mode === "story" && !s))) continue;
    rows.push({ it, tot, t1, a, c, g, s, ex, score });
  }
  rows.sort((x, y) => y.score - x.score || y.t1 - x.t1 || y.tot - x.tot);
  const top = rows.slice(0, 40);
  if (!top.length) {
    box.innerHTML = `<div class="muted" style="text-align:center;padding:24px">${onlyMissing ? "🎉 Tuyệt đỉnh! Bạn đã sở hữu toàn bộ món Top ở mục này!" : "Chưa có dữ liệu Top-Scoring."}</div>`;
    return;
  }
  box.innerHTML = top.map((r, i) => `
    <div class="gh-row">
      <div class="gh-rank">#${i + 1}</div>
      <img src="${iconUrl(r.it.id)}" onerror="__nsttImgErr(this,${r.it.id},0)" data-ghview="${r.it.id}" title="Xem chi tiết món" />
      <div class="gh-main">
        <div class="gh-name">${esc(r.it.name)} <span class="muted" style="font-weight:500">${esc(r.it.slotVn)} · #${r.it.id}</span></div>
        <div class="gh-pills">
          <span class="ts-pill gold">🥇 Top #1: ${r.t1}</span>
          <span class="ts-pill">Top 3: ${r.tot}</span>
          ${r.a ? `<span class="ts-pill">KTĐ: ${r.a}</span>` : ""}
          ${r.c ? `<span class="ts-pill">ĐH: ${r.c}</span>` : ""}
          ${r.g ? `<span class="ts-pill">Hội: ${r.g}</span>` : ""}
          ${r.s ? `<span class="ts-pill">Truyện: ${r.s}</span>` : ""}
        </div>
        ${r.ex?.length ? `<div class="gh-sub">VD: ${esc(r.ex.join(" · "))}</div>` : ""}
      </div>
      <button type="button" class="btn-soft sm-btn" data-ghcraft="${r.it.id}" title="Thêm vào Sổ Chế Tạo">🪡</button>
      <button type="button" class="btn-soft sm-btn" data-ghview="${r.it.id}" title="Xem nguồn nhận & công thức">ℹ️</button>
    </div>
  `).join("");

  box.querySelectorAll("[data-ghview]").forEach((el) => el.addEventListener("click", () => {
    const it = state.itemsById?.get(Number(el.dataset.ghview));
    if (it) { $("globalHunterModal")?.classList.add("hidden"); openItemDetailModal(it); }
  }));
  box.querySelectorAll("[data-ghcraft]").forEach((el) => el.addEventListener("click", () => {
    const it = state.itemsById?.get(Number(el.dataset.ghcraft));
    if (it) addIdsToCraftQueue([it.id], it.name);
  }));
}

/* ── Custom Stage Tag Selectors + Saved Custom Event Stages ── */
function populateCustomTagSelects() {
  if (!Engine?.STAGE_TAG_MAP) return;
  const entries = Object.entries(Engine.STAGE_TAG_MAP).sort((a, b) => a[1].vn.localeCompare(b[1].vn, "vi"));
  ["selCustomTag1", "selCustomTag2"].forEach((sid, idx) => {
    const sel = $(sid);
    if (!sel || sel.options.length > 1) return;
    sel.innerHTML = `<option value="">— Tag ${idx + 1} (không có) —</option>` +
      entries.map(([tid, obj]) => `<option value="${tid}">${esc(obj.vn)}</option>`).join("");
  });
}

function renderSavedCustomStages() {
  const wrap = $("savedCustomStagesWrap");
  if (!wrap) return;
  if (!state.savedCustomStages.length) { wrap.innerHTML = ""; return; }
  wrap.innerHTML = state.savedCustomStages.map((cs, i) => `
    <span class="saved-custom-chip" data-csidx="${i}" title="Bấm để nạp ải này">
      <span>🎪 ${esc(cs.name)}</span>
      <button type="button" data-rmcs="${i}" title="Xóa">✕</button>
    </span>
  `).join("");
  wrap.querySelectorAll(".saved-custom-chip").forEach((el) => el.addEventListener("click", (e) => {
    if (e.target.dataset.rmcs !== undefined) {
      e.stopPropagation();
      state.savedCustomStages.splice(Number(e.target.dataset.rmcs), 1);
      saveJsonLS(LS_CUSTOM_STAGES, state.savedCustomStages);
      renderSavedCustomStages();
      return;
    }
    const cs = state.savedCustomStages[Number(el.dataset.csidx)];
    if (!cs) return;
    (cs.sliders || []).forEach((v, i) => {
      if ($(`cwSlide${i}`)) $(`cwSlide${i}`).value = String(v);
      if ($(`cwNum${i}`)) $(`cwNum${i}`).value = String(v);
    });
    if ($("txtCustomStageName")) $("txtCustomStageName").value = cs.name || "";
    if ($("selCustomTag1")) $("selCustomTag1").value = cs.t1 || "";
    if ($("numCustomTag1")) $("numCustomTag1").value = String(cs.v1 || 10000);
    if ($("selCustomTag2")) $("selCustomTag2").value = cs.t2 || "";
    if ($("numCustomTag2")) $("numCustomTag2").value = String(cs.v2 || 10000);
    $("btnCalcCustom")?.click();
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  updateCraftBadge();
  populateCustomTagSelects();
  renderSavedCustomStages();

  $("btnOpenCraftPlanner")?.addEventListener("click", () => {
    $("craftPlannerModal")?.classList.remove("hidden");
    renderCraftPlanner();
  });
  $("btnCloseCraftPlanner")?.addEventListener("click", () => $("craftPlannerModal")?.classList.add("hidden"));
  $("craftPlannerModal")?.addEventListener("click", (e) => { if (e.target === $("craftPlannerModal")) $("craftPlannerModal").classList.add("hidden"); });
  $("btnClearCraftQueue")?.addEventListener("click", () => {
    state.craftQueue = []; state.craftDone.clear();
    saveJsonLS(LS_CRAFT_QUEUE, []); saveJsonLS(LS_CRAFT_DONE, []);
    updateCraftBadge(); renderCraftPlanner();
    showToast("🗑️ Đã xóa Sổ Chế Tạo!");
  });
  $("btnGwdAddCraft")?.addEventListener("click", () => {
    if (activeDetailItem) addIdsToCraftQueue([activeDetailItem.id], activeDetailItem.name);
  });

  $("btnOpenGlobalHunter")?.addEventListener("click", () => {
    $("globalHunterModal")?.classList.remove("hidden");
    renderGlobalHunter();
  });
  $("btnCloseGlobalHunter")?.addEventListener("click", () => $("globalHunterModal")?.classList.add("hidden"));
  $("globalHunterModal")?.addEventListener("click", (e) => { if (e.target === $("globalHunterModal")) $("globalHunterModal").classList.add("hidden"); });
  $("ghFilterRow")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-gh]");
    if (!b) return;
    state.globalHunterMode = b.dataset.gh;
    document.querySelectorAll("#ghFilterRow button[data-gh]").forEach((x) => x.classList.toggle("active", x === b));
    renderGlobalHunter();
  });
  $("chkGhOnlyMissing")?.addEventListener("change", renderGlobalHunter);

  $("suitRadarBar")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-sf]");
    if (!b) return;
    state.suitRadarFilter = b.dataset.sf;
    document.querySelectorAll("#suitRadarBar button[data-sf]").forEach((x) => x.classList.toggle("active", x === b));
    renderBrowseGallery();
  });
  $("selSuitFaction")?.addEventListener("change", renderBrowseGallery);

  $("btnSaveCustomStage")?.addEventListener("click", () => {
    const sliders = Array.from({ length: 5 }, (_, i) => Number($(`cwNum${i}`)?.value || 0));
    if (sliders.every((x) => x === 0)) { showToast("⚠️ Kéo ít nhất 1 thanh thuộc tính trước khi lưu!"); return; }
    const name = ($("txtCustomStageName")?.value || "").trim() || `Ải SK #${state.savedCustomStages.length + 1}`;
    const rec = {
      name, sliders,
      t1: $("selCustomTag1")?.value || "", v1: Number($("numCustomTag1")?.value || 10000),
      t2: $("selCustomTag2")?.value || "", v2: Number($("numCustomTag2")?.value || 10000)
    };
    state.savedCustomStages.unshift(rec);
    if (state.savedCustomStages.length > 20) state.savedCustomStages.length = 20;
    saveJsonLS(LS_CUSTOM_STAGES, state.savedCustomStages);
    renderSavedCustomStages();
    showToast(`💾 Đã lưu ải sự kiện "${name}"!`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("craftPlannerModal")?.classList.add("hidden");
      $("globalHunterModal")?.classList.add("hidden");
    }
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v29 WAVE 3: 5-ROUND BATTLE TIMELINE · SHAREABLE OUTFIT URL · SHORTCUTS · FULL BACKUP
   ══════════════════════════════════════════════════════════════════════════ */
const battleSimState = {
  order: [], // array of breakdown indices [0..4]
  charmIdx: 0,
  smile1Idx: 0,
  smile2Idx: 2,
  critIdx: 1,
  shieldIdx: -1
};

function syncBattleSimFromLastSim(resetOrder = false) {
  const sim = state.lastSim;
  if (!sim || !sim.breakdown?.length) return;
  const n = sim.breakdown.length;
  if (resetOrder || battleSimState.order.length !== n) {
    battleSimState.order = Array.from({ length: n }, (_, i) => i);
    battleSimState.charmIdx = 0;
    battleSimState.smile1Idx = 0;
    battleSimState.smile2Idx = n >= 3 ? 2 : -1;
    battleSimState.critIdx = n >= 2 ? 1 : -1;
    battleSimState.shieldIdx = -1;
  }
  renderBattleSim();
}

function renderBattleSim() {
  const wrap = $("battleSimRounds"), foot = $("battleSimFooter");
  const sim = state.lastSim;
  if (!wrap || !foot || !sim?.breakdown?.length) return;
  const bd = sim.breakdown;
  if (battleSimState.order.length !== bd.length) {
    battleSimState.order = Array.from({ length: bd.length }, (_, i) => i);
  }
  const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;
  const times = ["0–3.6s", "3.6–7.2s", "7.2–10.8s", "10.8–14.4s", "14.4–18s"];
  let total = 0;

  wrap.innerHTML = battleSimState.order.map((bdIdx, r) => {
    const b = bd[bdIdx];
    if (!b) return "";
    let val = b.est;
    const hasCharm = battleSimState.charmIdx === r;
    const hasS1 = battleSimState.smile1Idx === r;
    const hasS2 = battleSimState.smile2Idx === r;
    const hasCrit = battleSimState.critIdx === r;
    const hasShield = battleSimState.shieldIdx === r;
    if (hasCharm) val *= (1 + cPct);
    if (hasS1 || hasS2) val *= (1 + sPct);
    if (hasCrit && !hasShield) val *= 0.80;
    const rndScore = Math.round(val);
    total += rndScore;
    const col = b.textColor || b.color;
    return `<div class="bsim-col">
      <div class="bsim-head"><span>Hiệp ${r + 1}</span><span>${times[r] || ""}</span></div>
      <div class="bsim-attr" style="color:${col}">${esc(b.vn)}</div>
      <div class="bsim-base">Gốc: ${fmt(Math.round(b.est))}</div>
      <div class="bsim-final">${fmt(rndScore)}đ</div>
      <div class="bsim-btns">
        <button type="button" class="bsim-btn${hasCharm ? " on-charm" : ""}" data-bsact="charm" data-r="${r}" title="💋 Mi Gió (+${Math.round(cPct * 100)}%)">💋</button>
        <button type="button" class="bsim-btn${hasS1 ? " on-smile" : ""}" data-bsact="s1" data-r="${r}" title="😊 Mỉm Cười 1 (+${Math.round(sPct * 100)}%)">😊1</button>
        <button type="button" class="bsim-btn${hasS2 ? " on-smile" : ""}" data-bsact="s2" data-r="${r}" title="😊 Mỉm Cười 2 (cách lần 1 ≥ 2 hiệp vì CD 10s)">😊2</button>
        <button type="button" class="bsim-btn${hasCrit ? " on-crit" : ""}" data-bsact="crit" data-r="${r}" title="👁️ Địch Soi Mói (-20%)">👁️</button>
        <button type="button" class="bsim-btn${hasShield ? " on-shield" : ""}" data-bsact="shield" data-r="${r}" title="🛡️ Khiên Miễn Soi">🛡️</button>
      </div>
    </div>`;
  }).join("");

  const delta = total - sim.baseScore;
  const enemyV = Number($("txtEnemyScore")?.value || 0);
  const verdict = enemyV > 0
    ? (total >= enemyV ? `<b style="color:var(--emerald)">✅ THẮNG (+${fmt(total - enemyV)}đ)</b>` : `<b style="color:#ef4444">⚠️ THUA (-${fmt(enemyV - total)}đ)</b>`)
    : `<span class="muted">Bấm biểu tượng mỗi hiệp để thử chiến thuật (CD Mỉm Cười = 2 hiệp)</span>`;
  foot.innerHTML = `<div>🏆 Tổng trận mô phỏng: <strong style="color:var(--gold);font-size:16px">${fmt(total)}đ</strong> <span class="muted">(${delta >= 0 ? "+" : ""}${fmt(delta)} so với Gốc)</span></div><div>${verdict}</div>`;
}

/* ── Shareable Outfit URL (#nstt=stageId|base36Ids) ── */
function shareCurrentOutfitUrl() {
  if (!state.outfit?.length) { showToast("Chưa có bộ đồ để chia sẻ!"); return; }
  const stId = state.currentStage?.id || "a114";
  const idsB36 = state.outfit.map((x) => Number(x.id).toString(36)).join(",");
  const hash = `#nstt=${encodeURIComponent(stId)}|${idsB36}`;
  const url = `${location.origin}${location.pathname}${hash}`;
  try { history.replaceState(null, "", hash); } catch {}
  copyText(url, "link chia sẻ bộ đồ");
}

function applyShareHashIfPresent() {
  const h = location.hash || "";
  if (!h.startsWith("#nstt=")) return;
  const raw = h.slice(6);
  const parts = raw.split("|");
  if (parts.length < 2) return;
  const stId = decodeURIComponent(parts[0]);
  const ids = parts[1].split(",").map((s) => parseInt(s, 36)).filter((n) => n > 0 && Number.isFinite(n));
  if (!ids.length) return;
  if (stId && stId !== "__custom__") jumpToStageById(stId);
  const found = ids.map((id) => state.itemsById?.get(id)).filter(Boolean);
  if (found.length) {
    equipFullSuit(found, `Link chia sẻ (${found.length} món)`);
    showToast(`🔗 Đã nạp bộ đồ chia sẻ (${found.length} món)!`);
  }
}

/* ── Full Profile Backup & Restore (all nstt_* localStorage keys) ── */
function exportFullBackup() {
  const dump = { _app: "NSTT-Studio-Web", _version: 29, _exportedAt: new Date().toISOString(), keys: {} };
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("nstt_")) dump.keys[k] = localStorage.getItem(k);
  }
  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `nstt-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  showToast(`💾 Đã xuất bản sao lưu (${Object.keys(dump.keys).length} mục)!`);
}

function importFullBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const keys = parsed?.keys && typeof parsed.keys === "object" ? parsed.keys : null;
      if (!keys) { showToast("⚠️ File sao lưu không hợp lệ!"); return; }
      let count = 0;
      for (const [k, v] of Object.entries(keys)) {
        if (k.startsWith("nstt_") && typeof v === "string") { localStorage.setItem(k, v); count++; }
      }
      showToast(`✅ Đã khôi phục ${count} mục dữ liệu! Đang tải lại...`);
      setTimeout(() => location.reload(), 700);
    } catch {
      showToast("⚠️ Lỗi đọc file JSON sao lưu!");
    }
  };
  reader.readAsText(file);
}

/* Hook Battle Sim refresh whenever scores re-render */
const _prevOnScoresRenderedV29 = typeof onScoresRendered === "function" ? onScoresRendered : null;
onScoresRendered = function (sim) {
  if (_prevOnScoresRenderedV29) _prevOnScoresRenderedV29(sim);
  if (typeof syncBattleSimFromLastSim === "function") syncBattleSimFromLastSim(false);
};

document.addEventListener("DOMContentLoaded", () => {
  // Battle Sim interactions
  $("battleSimRounds")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-bsact]");
    if (!b) return;
    const act = b.dataset.bsact, r = Number(b.dataset.r);
    if (act === "charm") battleSimState.charmIdx = battleSimState.charmIdx === r ? -1 : r;
    else if (act === "s1") {
      battleSimState.smile1Idx = battleSimState.smile1Idx === r ? -1 : r;
      if (battleSimState.smile1Idx >= 0 && battleSimState.smile2Idx >= 0 && Math.abs(battleSimState.smile2Idx - battleSimState.smile1Idx) < 2) {
        battleSimState.smile2Idx = -1;
      }
    } else if (act === "s2") {
      if (battleSimState.smile2Idx === r) battleSimState.smile2Idx = -1;
      else if (battleSimState.smile1Idx >= 0 && Math.abs(r - battleSimState.smile1Idx) < 2) {
        showToast("⏳ Mỉm Cười có CD 10 giây — lần 2 phải cách lần 1 ít nhất 2 hiệp!");
        return;
      } else battleSimState.smile2Idx = r;
    } else if (act === "crit") battleSimState.critIdx = battleSimState.critIdx === r ? -1 : r;
    else if (act === "shield") battleSimState.shieldIdx = battleSimState.shieldIdx === r ? -1 : r;
    renderBattleSim();
  });
  $("btnSimShuffle")?.addEventListener("click", () => {
    const n = state.lastSim?.breakdown?.length || 5;
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    battleSimState.order = arr;
    // Place Smile 1 + Charm on strongest round, Smile 2 on best valid round >= 2 away
    const rBest = arr.indexOf(0);
    battleSimState.charmIdx = rBest;
    battleSimState.smile1Idx = rBest;
    let r2 = -1, bestEst2 = -1;
    arr.forEach((bdIdx, r) => {
      if (Math.abs(r - rBest) >= 2 && (state.lastSim?.breakdown?.[bdIdx]?.est || 0) > bestEst2) {
        bestEst2 = state.lastSim.breakdown[bdIdx].est; r2 = r;
      }
    });
    battleSimState.smile2Idx = r2;
    renderBattleSim();
    showToast("🎲 Đã xáo thứ tự 5 hiệp ngẫu nhiên!");
  });
  $("btnSimBest")?.addEventListener("click", () => {
    const n = state.lastSim?.breakdown?.length || 5;
    battleSimState.order = n === 5 ? [0, 3, 1, 2, 4] : Array.from({ length: n }, (_, i) => i);
    battleSimState.charmIdx = 0; battleSimState.smile1Idx = 0; battleSimState.smile2Idx = n >= 3 ? 2 : -1;
    battleSimState.critIdx = n >= 5 ? 4 : -1; battleSimState.shieldIdx = battleSimState.critIdx;
    renderBattleSim();
    showToast("👑 Đã mô phỏng thứ tự đẹp nhất (Mi Gió+Cười #1, Cười 2 #2, Khiên chặn Soi)!");
  });
  $("btnSimWorst")?.addEventListener("click", () => {
    const n = state.lastSim?.breakdown?.length || 5;
    battleSimState.order = n === 5 ? [4, 3, 0, 1, 2] : Array.from({ length: n }, (_, i) => n - 1 - i);
    battleSimState.charmIdx = 0; battleSimState.smile1Idx = 0; battleSimState.smile2Idx = n >= 3 ? 3 : -1;
    battleSimState.critIdx = n >= 3 ? 2 : 0; battleSimState.shieldIdx = -1;
    renderBattleSim();
    showToast("💀 Đã mô phỏng thứ tự xui nhất (ăn Soi Mói vào ô mạnh nhất)!");
  });

  // Shareable URL
  $("btnShareOutfitUrl")?.addEventListener("click", shareCurrentOutfitUrl);

  // Backup & Restore
  $("btnExportFullBackup")?.addEventListener("click", exportFullBackup);
  $("fileImportFullBackup")?.addEventListener("change", (e) => {
    if (e.target.files?.[0]) importFullBackup(e.target.files[0]);
    e.target.value = "";
  });

  // Shortcuts Modal + Global Keyboard Shortcuts
  $("btnShowShortcuts")?.addEventListener("click", () => {
    $("settingsModal")?.classList.add("hidden");
    $("shortcutsModal")?.classList.remove("hidden");
  });
  $("btnCloseShortcuts")?.addEventListener("click", () => $("shortcutsModal")?.classList.add("hidden"));
  $("shortcutsModal")?.addEventListener("click", (e) => { if (e.target === $("shortcutsModal")) $("shortcutsModal").classList.add("hidden"); });

  const TAB_KEYS = ["home", "dressing", "skills", "custom", "arena17", "events", "wardrobe", "compare", "weblinks"];
  document.addEventListener("keydown", (e) => {
    const tag = (e.target?.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || e.target?.isContentEditable;
    if (e.key === "Escape") { $("shortcutsModal")?.classList.add("hidden"); return; }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "?") {
      e.preventDefault();
      $("shortcutsModal")?.classList.toggle("hidden");
    } else if (e.key.toLowerCase() === "b") {
      $("btnToggleOptMode")?.click();
    } else if (e.key === "[" || e.key === "]") {
      const sel = $("selStage");
      if (!sel || !sel.options.length) return;
      const next = (sel.selectedIndex + (e.key === "]" ? 1 : -1) + sel.options.length) % sel.options.length;
      sel.selectedIndex = next;
      selectStage(sel.value);
      showToast(`🗺️ ${sel.options[next].textContent}`);
    } else if (/^[1-9]$/.test(e.key)) {
      const v = TAB_KEYS[Number(e.key) - 1];
      if (v) switchView(v);
    }
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v30 WAVE 4: EXACT 120-PERM WIN RATE · ITEM STAGE ANALYZER · OUTFIT DIFF · EVENT COST
   ══════════════════════════════════════════════════════════════════════════ */

/* ── 1) Exact 5! = 120 Permutations Arena Win-Rate Probability ── */
const PERMS_5 = (() => {
  const res = [];
  const gen = (cur, rest) => {
    if (!rest.length) { res.push(cur); return; }
    for (let i = 0; i < rest.length; i++) gen(cur.concat(rest[i]), rest.slice(0, i).concat(rest.slice(i + 1)));
  };
  gen([], [0, 1, 2, 3, 4]);
  return res;
})();

function calcExactArenaWinRate(sim, enemyScore) {
  if (!sim || !sim.breakdown?.length || enemyScore <= 0) return null;
  const bd = sim.breakdown;
  const n = bd.length;
  const ests = bd.map((b) => b.est);
  const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9), casts = Number($("selSmileCasts")?.value || 2);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;
  const combo = (1 + cPct) * (1 + (casts >= 1 ? sPct : 0)) - 1;
  const perms = n === 5 ? PERMS_5 : [Array.from({ length: n }, (_, i) => i)];

  let winClean = 0, winCrit = 0, totCrit = 0, minOpt = Infinity, maxOpt = -Infinity;
  for (const p of perms) {
    // Optimal play for this round order: place Charm+Smile1 on strongest round (bd idx 0),
    // and if casts>=2, place Smile2 on strongest round at distance >= 2 from it!
    const rBest = p.indexOf(0);
    let best2 = 0;
    if (casts >= 2 && sPct > 0) {
      for (let r = 0; r < p.length; r++) {
        if (Math.abs(r - rBest) >= 2 && ests[p[r]] > best2) best2 = ests[p[r]];
      }
    }
    const cleanScore = Math.round(sim.baseScore + ests[0] * combo + best2 * sPct);
    if (cleanScore >= enemyScore) winClean++;
    if (cleanScore < minOpt) minOpt = cleanScore;
    if (cleanScore > maxOpt) maxOpt = cleanScore;
    // Also check enemy Critical Eye (-20%) landing on each of the n rounds uniformly
    for (let cr = 0; cr < p.length; cr++) {
      totCrit++;
      const crEst = ests[p[cr]];
      const multCr = (cr === rBest ? (1 + combo) : 1);
      const loss = crEst * multCr * 0.20;
      if (cleanScore - loss >= enemyScore) winCrit++;
    }
  }
  return {
    total: perms.length,
    winClean,
    pctClean: Math.round((winClean / perms.length) * 1000) / 10,
    pctCrit: Math.round((winCrit / Math.max(1, totCrit)) * 1000) / 10,
    minOpt, maxOpt
  };
}

const _origUpdateVerdictV30 = updateVerdict;
updateVerdict = function () {
  _origUpdateVerdictV30();
  const v = Number($("txtEnemyScore")?.value || 0), el = $("lblWinVerdict");
  if (!v || !el || !state.lastSim) return;
  const wr = calcExactArenaWinRate(state.lastSim, v);
  if (wr) {
    el.textContent += ` · 🎲 Thắng 120 hoán vị: ${wr.pctClean}% (bị Soi Mói: ${wr.pctCrit}%)`;
  }
};

/* ── 2) Item Stage-Impact Analyzer (KTĐ 17 + Đấu Hội 19) ── */
function openItemStageAnalyzer(it) {
  const modal = $("itemStagesModal"), title = $("isModalTitle"), body = $("isModalBody");
  if (!modal || !body || !it) return;
  if (title) title.textContent = `🎯 Ải Mạnh Của [${it.slotVn}] ${it.name}`;
  const stages = state.stages.filter((s) => s.volId === "arena" || s.volId === "coop");
  const slotList = state.engineIndex?.bySlot?.get(it.slot) || [];
  const results = [];

  for (const st of stages) {
    const off = getStageOfficialScores(st);
    const bl = getStageBlacklistSet(st);
    if (bl && bl.has(Number(it.id))) continue;
    const mySc = Engine.scoreItem(it, st.weights, 1, st.stageTags || null, off, bl);
    if (mySc <= 0) continue;
    // Compute exact rank in slot among all items (and among owned if personal wardrobe)
    let rankAll = 1, bestSc = mySc;
    for (const other of slotList) {
      if (other.id === it.id) continue;
      if (bl && bl.has(Number(other.id))) continue;
      const osc = Engine.scoreItem(other, st.weights, 1, st.stageTags || null, off, bl);
      if (osc > mySc) rankAll++;
      if (osc > bestSc) bestSc = osc;
    }
    results.push({ st, mySc, bestSc, rankAll, gap: bestSc - mySc });
  }
  results.sort((a, b) => a.rankAll - b.rankAll || b.mySc - a.mySc);
  const top = results.slice(0, 14);

  body.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;padding:8px 10px;border-radius:10px;background:var(--bg2);border:1px solid var(--line)">
      <img src="${iconUrl(it.id)}" onerror="__nsttImgErr(this,${it.id},0)" style="width:42px;height:42px;object-fit:contain;border-radius:8px;background:var(--panel2)" />
      <div>
        <div style="font-weight:800;font-size:13.5px">${esc(it.name)} <span class="muted" style="font-weight:600">#${it.id}</span></div>
        <div class="muted" style="font-size:11.5px">Đã quét ${stages.length} ải KTĐ &amp; Đấu Hội · Bấm vào ải để mở trong Phối Đồ</div>
      </div>
    </div>
    ${top.map((r) => {
      const cls = r.rankAll === 1 ? "top1" : (r.rankAll <= 5 ? "top5" : "");
      return `<div class="is-stage-row" data-isjump="${esc(r.st.id)}">
        <span class="is-rank-badge ${cls}">#${r.rankAll}</span>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:13px">${esc(r.st.name)}</div>
          <div class="muted" style="font-size:11px">${esc(r.st.category)}${r.gap > 0 ? ` · Kém Top 1: -${fmt(r.gap)}đ` : " · 🥇 TOP #1 CHUẨN GAME!"}</div>
        </div>
        <strong style="font-size:13px;color:var(--accent-deep)">${fmt(r.mySc)}đ</strong>
      </div>`;
    }).join("") || `<div class="muted" style="text-align:center;padding:20px">Không tìm thấy ải phù hợp.</div>`}
  `;
  body.querySelectorAll("[data-isjump]").forEach((el) => el.addEventListener("click", () => {
    modal.classList.add("hidden");
    jumpToStageById(el.dataset.isjump);
  }));
  modal.classList.remove("hidden");
}

/* ── 3) Outfit vs Outfit Comparator (in view-compare) ── */
function getComparableOutfits() {
  const list = [];
  if (state.outfit?.length) list.push({ id: "__cur__", name: `👗 Đang mặc (${state.outfit.length} món)`, items: state.outfit });
  const w10 = state.currentWeights;
  if (Engine && state.engineIndex && w10?.some((x) => x > 0)) {
    const noSkin = !!$("chkNoSkin")?.checked;
    const guildPct = Number($("selGuildBonus")?.value || 0);
    const stageTags = state.currentStage?.stageTags || null;
    const off = getStageOfficialScores(state.currentStage);
    const bl = getStageBlacklistSet(state.currentStage);
    const bRes = Engine.optimizeExact(state.engineIndex, w10, { noSkin, guildPct, ownedIds: state.ownedIds, stageTags, officialScores: off, blacklist: bl, smilePct: 0, charmPct: 0, casts: 1 });
    if (bRes?.outfit?.length) list.push({ id: "__base__", name: `🎯 Base Top-1 ải này (${bRes.outfit.length} món)`, items: bRes.outfit });
    const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9), casts = Number($("selSmileCasts")?.value || 2);
    const skOpts = { noSkin, guildPct, ownedIds: state.ownedIds, stageTags, officialScores: off, blacklist: bl, smilePct: SMILE_PCT[sLv] || 0, charmPct: CHARM_PCT[cLv] || 0, casts };
    const sRes = Engine.optimizeExact(state.engineIndex, w10, skOpts);
    if (sRes?.outfit?.length) list.push({ id: "__skill__", name: `⚡ Tối ưu Skill ải này (${sRes.outfit.length} món)`, items: sRes.outfit });
  }
  const presets = (state.savedPresets || []).concat(loadDiary().savedOutfits || []);
  presets.forEach((p, idx) => {
    const ids = p.ids || p.itemIds || [];
    const items = ids.map((id) => state.itemsById?.get(Number(id))).filter(Boolean);
    if (items.length) list.push({ id: `p_${idx}`, name: `⭐ ${p.name || p.title || "Bộ lưu #" + (idx + 1)} (${items.length} món)`, items });
  });
  return list;
}

function renderOutfitComparator() {
  const selA = $("selCmpOutfitA"), selB = $("selCmpOutfitB"), out = $("cmpOutfitResult");
  if (!selA || !selB || !out) return;
  const list = getComparableOutfits();
  if (list.length < 2) {
    out.innerHTML = `<div class="muted" style="text-align:center;padding:20px">Cần ít nhất 2 bộ đồ (hoặc chọn 1 ải ở Phối Đồ trước).</div>`;
    return;
  }
  const prevA = selA.value, prevB = selB.value;
  selA.innerHTML = list.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("");
  selB.innerHTML = selA.innerHTML;
  selA.value = list.some((x) => x.id === prevA) ? prevA : list[0].id;
  selB.value = list.some((x) => x.id === prevB) ? prevB : list[Math.min(1, list.length - 1)].id;

  const recA = list.find((x) => x.id === selA.value) || list[0];
  const recB = list.find((x) => x.id === selB.value) || list[1];
  const w10 = state.currentWeights;
  const noSkin = !!$("chkNoSkin")?.checked;
  const simA = computeTotals(recA.items, w10, noSkin, state.currentStage?.stageTags || null, state.currentStage);
  const simB = computeTotals(recB.items, w10, noSkin, state.currentStage?.stageTags || null, state.currentStage);

  const mapA = new Map(recA.items.map((x) => [x.slot, x]));
  const mapB = new Map(recB.items.map((x) => [x.slot, x]));
  const allSlots = [...new Set([...mapA.keys(), ...mapB.keys()])];
  const diffs = allSlots.filter((sl) => mapA.get(sl)?.id !== mapB.get(sl)?.id).map((sl) => ({
    slotVn: (mapA.get(sl) || mapB.get(sl)).slotVn, a: mapA.get(sl), b: mapB.get(sl)
  }));

  const dBase = simB.baseScore - simA.baseScore, dMax = simB.maxScore - simA.maxScore;
  const bdMapA = new Map(simA.breakdown.map((b) => [b.idx, b]));
  const bdMapB = new Map(simB.breakdown.map((b) => [b.idx, b]));

  out.innerHTML = `
    <div class="bs-summary-grid">
      <div class="bs-sum-card">
        <div class="bs-sum-lbl">👑 Bộ A · ${recA.items.length} món (${simA.accCount} PK · ${simA.accMult.toFixed(2)}×)</div>
        <div class="bs-sum-val">${fmt(simA.baseScore)} <small class="muted" style="font-size:12px">Base</small></div>
        <div class="muted" style="font-size:12px">MAX Skill: <b>${fmt(simA.maxScore)}đ</b></div>
      </div>
      <div class="bs-sum-card gold">
        <div class="bs-sum-lbl">✨ Bộ B · ${recB.items.length} món (${simB.accCount} PK · ${simB.accMult.toFixed(2)}×)</div>
        <div class="bs-sum-val" style="color:var(--gold)">${fmt(simB.baseScore)} <small style="font-size:12px">(${dBase >= 0 ? "+" : ""}${fmt(dBase)})</small></div>
        <div class="muted" style="font-size:12px">MAX Skill: <b>${fmt(simB.maxScore)}đ</b> (${dMax >= 0 ? "+" : ""}${fmt(dMax)})</div>
      </div>
    </div>
    <div class="idm-lbl" style="margin-bottom:6px">📊 So điểm 5 thuộc tính ải hiện tại</div>
    ${simA.breakdown.map((ba) => {
      const bb = bdMapB.get(ba.idx);
      const diff = Math.round((bb?.est || 0) - ba.est);
      return `<div class="co-attr-row">
        <strong style="color:${ba.textColor || ba.color}">${esc(ba.vn)}</strong>
        <div>A: <b>${fmt(Math.round(ba.est))}</b></div>
        <div>B: <b>${fmt(Math.round(bb?.est || 0))}</b> <span class="muted">(${diff >= 0 ? "+" : ""}${fmt(diff)})</span></div>
      </div>`;
    }).join("")}
    <div class="idm-lbl" style="margin:12px 0 6px">🔄 Các ô khác nhau (${diffs.length} ô)</div>
    ${diffs.length ? diffs.map((d) => `<div class="bs-diff-row">
      <div class="bs-diff-slot">${esc(d.slotVn)}</div>
      <div class="bs-diff-item">${d.a ? `<img src="${iconUrl(d.a.id)}" onerror="__nsttImgErr(this,${d.a.id},0)" /><span>${esc(d.a.name)}</span>` : '<span class="muted">(Trống)</span>'}</div>
      <div class="bs-diff-arr">vs</div>
      <div class="bs-diff-item">${d.b ? `<img src="${iconUrl(d.b.id)}" onerror="__nsttImgErr(this,${d.b.id},0)" /><span>${esc(d.b.name)}</span>` : '<span class="muted">(Trống)</span>'}</div>
    </div>`).join("") : `<div class="muted" style="text-align:center;padding:12px">✅ Hai bộ giống hệt nhau!</div>`}
  `;
}

/* ── 4) Event Currency & Diamond Cost Calculator ── */
function updateEventCostCalc() {
  const box = $("evCostResult");
  if (!box) return;
  const need = Math.max(1, Number($("evNeed")?.value || 0));
  const have = Math.max(0, Number($("evHave")?.value || 0));
  const perTry = Math.max(1, Number($("evPerTry")?.value || 1));
  const freeDay = Math.max(0, Number($("evFreeDay")?.value || 0));
  const days = Math.max(1, Number($("evDays")?.value || 1));
  const costTry = Math.max(0, Number($("evCostTry")?.value || 0));

  const freeCur = freeDay * days * perTry;
  const remain = Math.max(0, need - have - freeCur);
  const buyTries = Math.ceil(remain / perTry);
  const totalDia = buyTries * costTry;
  const myDia = Number($("txtMyDiamonds")?.value || 0);
  const diffDia = myDia - totalDia;

  box.innerHTML = `
    <div>🎁 Miễn phí: <b>${fmt(freeCur)}</b> · Còn thiếu: <b>${fmt(remain)}</b> · Cần mua: <b>${fmt(buyTries)} lượt</b></div>
    <div>💎 Tốn: <strong style="color:var(--accent-deep);font-size:15px">${fmt(totalDia)} KC</strong> ${
      diffDia >= 0
        ? `<span style="color:var(--emerald);font-weight:700"> (✅ Đủ, dư +${fmt(diffDia)} KC)</span>`
        : `<span style="color:#ef4444;font-weight:700"> (⚠️ Thiếu ${fmt(-diffDia)} KC)</span>`
    }</div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // Item Stage-Impact Analyzer
  $("btnGwdStageImpact")?.addEventListener("click", () => {
    if (activeDetailItem) openItemStageAnalyzer(activeDetailItem);
  });
  $("btnCloseItemStages")?.addEventListener("click", () => $("itemStagesModal")?.classList.add("hidden"));
  $("itemStagesModal")?.addEventListener("click", (e) => { if (e.target === $("itemStagesModal")) $("itemStagesModal").classList.add("hidden"); });

  // Compare Mode Switcher (2 Món vs 2 Bộ Đồ)
  $("cmpModeTabs")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cmpm]");
    if (!b) return;
    const isOutfit = b.dataset.cmpm === "outfit";
    document.querySelectorAll("#cmpModeTabs button[data-cmpm]").forEach((x) => x.classList.toggle("active", x === b));
    $("cmpItemPane")?.classList.toggle("hidden", isOutfit);
    $("cmpOutfitPane")?.classList.toggle("hidden", !isOutfit);
    if (isOutfit) renderOutfitComparator();
  });
  $("selCmpOutfitA")?.addEventListener("change", renderOutfitComparator);
  $("selCmpOutfitB")?.addEventListener("change", renderOutfitComparator);

  // Event Cost Calculator
  ["evNeed", "evHave", "evPerTry", "evFreeDay", "evDays", "evCostTry", "txtMyDiamonds"].forEach((id) => {
    $(id)?.addEventListener("input", updateEventCostCalc);
  });
  $("evCostPresets")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-evp]");
    if (!b) return;
    const [need, have, perTry, freeDay, days, costTry] = b.dataset.evp.split(",");
    if ($("evNeed")) $("evNeed").value = need;
    if ($("evHave")) $("evHave").value = have;
    if ($("evPerTry")) $("evPerTry").value = perTry;
    if ($("evFreeDay")) $("evFreeDay").value = freeDay;
    if ($("evDays")) $("evDays").value = days;
    if ($("evCostTry")) $("evCostTry").value = costTry;
    updateEventCostCalc();
    showToast(`💎 Đã nạp mẫu ${b.textContent.trim()}`);
  });
  updateEventCostCalc();

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("itemStagesModal")?.classList.add("hidden");
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v31 WAVE 5: STAGE GUIDE SHEET · WHAT-IF SIM · WARDROBE ANALYTICS · ARENA STREAK
   ══════════════════════════════════════════════════════════════════════════ */
const LS_ARENA_STREAK = "nstt_arena_streak_v1";

/* ── 1) Printable Stage Strategy Sheet (Top-3 per Core slot + Blacklist F-Traps) ── */
let _lastStageGuideText = "";
function openStageGuideSheet() {
  const modal = $("stageGuideModal"), title = $("sgModalTitle"), body = $("sgModalBody");
  if (!modal || !body || !Engine || !state.engineIndex) return;
  const st = state.currentStage;
  const stName = st ? `${st.stageNum ? st.stageNum + " — " : ""}${st.name}` : ($("lblStageTitle")?.textContent || "Ải hiện tại");
  if (title) title.textContent = `📖 Phiếu Hướng Dẫn · ${stName}`;

  const w10 = state.currentWeights || [];
  const maxW = Math.max(1, ...w10);
  const attrList = ATTRS.map((a, i) => w10[i] > 0 ? `${a.vn} (${Math.round((w10[i] / maxW) * 100)}%)` : null).filter(Boolean);
  const stTags = st?.stageTags || null;
  const tagList = [];
  if (stTags && Engine?.STAGE_TAG_MAP) {
    for (const [tid, val] of Object.entries(stTags)) {
      const tm = Engine.STAGE_TAG_MAP[String(tid)];
      if (tm) tagList.push(`🏷️ ${tm.vn} (+${fmt(val)})`);
    }
  }
  const bl = getStageBlacklistSet(st);
  const blNames = bl && bl.size
    ? [...bl].slice(0, 12).map((id) => state.itemsById?.get(id)?.name || `#${id}`)
    : [];

  const off = getStageOfficialScores(st);
  const rk = Engine.buildSlotRankings(state.engineIndex, w10, {
    noSkin: !!$("chkNoSkin")?.checked,
    ownedIds: state.ownedIds,
    stageTags: stTags,
    officialScores: off,
    blacklist: bl,
    smilePct: 0, charmPct: 0, casts: 1
  });

  const coreOrder = ["hair", "dress", "top", "bottom", "coat", "hosiery", "leglet", "shoes", "makeup", "dreamweaver"];
  const rowsHtml = [];
  const txtLines = [`📖 PHIẾU HƯỚNG DẪN: ${stName}`, `Thuộc tính: ${attrList.join(" · ")}`];
  if (tagList.length) txtLines.push(`Tag thưởng: ${tagList.join(" · ")}`);
  if (bl && bl.size) txtLines.push(`⚠️ Bẫy F (${bl.size} món bị cấm): ${blNames.slice(0, 6).join(", ")}...`);
  txtLines.push("");

  for (const sl of coreOrder) {
    const arr = (rk.get(sl) || []).slice(0, 3);
    if (!arr.length) continue;
    const slVn = arr[0].slotVn;
    txtLines.push(`• ${slVn}: ${arr.map((x, i) => `#${i + 1} ${x.name} (${fmt(x.score)})`).join(" | ")}`);
    rowsHtml.push(`<div class="sg-slot-row">
      <div class="sg-slot-name">${esc(slVn)}</div>
      <div class="sg-top3-list">
        ${arr.map((x, i) => `<span class="sg-top-chip${i === 0 ? " r1" : ""}" data-sgeq="${x.id}" title="Bấm để mặc ngay món này">${i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"} ${esc(x.name)} <b>${fmt(x.score)}</b></span>`).join("")}
      </div>
    </div>`);
  }
  _lastStageGuideText = txtLines.join("\n");

  body.innerHTML = `
    <div style="margin-bottom:10px;font-size:12.5px">
      <div><b>Thuộc tính:</b> ${esc(attrList.join(" · "))}</div>
      ${tagList.length ? `<div style="margin-top:4px"><b>Tag thưởng:</b> <span style="color:#B45309;font-weight:700">${esc(tagList.join(" · "))}</span></div>` : ""}
      <div class="muted" style="font-size:11.5px;margin-top:4px">Phạm vi: ${state.wardrobeName || "Full Top 1 Server VN"} · Bấm vào món bất kỳ để mặc thử ngay!</div>
    </div>
    ${bl && bl.size ? `<div class="sg-bl-box"><b>⚠️ Cảnh báo Bẫy F (${bl.size} món bị phạt F):</b> Tránh mặc ${esc(blNames.join(", "))}${bl.size > 12 ? ` (+${bl.size - 12} món khác)` : ""}.</div>` : ""}
    <div class="idm-lbl" style="margin-bottom:6px">👑 Top 3 Gợi Ý Cho Từng Ô Chính</div>
    ${rowsHtml.join("")}
  `;
  body.querySelectorAll("[data-sgeq]").forEach((el) => el.addEventListener("click", () => {
    const it = state.itemsById?.get(Number(el.dataset.sgeq));
    if (it) { equipItem(it); modal.classList.add("hidden"); }
  }));
  modal.classList.remove("hidden");
}

/* ── 2) What-If Owned Simulator (Net Score Gain if You Acquire an Item!) ── */
function openWhatIfSimulator(it) {
  const modal = $("whatIfModal"), title = $("wiModalTitle"), body = $("wiModalBody");
  if (!modal || !body || !it || !Engine || !state.engineIndex) return;
  if (title) title.textContent = `🧪 Giả Lập Sở Hữu: ${it.name}`;

  if (!state.ownedIds) {
    body.innerHTML = `<div class="muted" style="padding:18px;text-align:center">Bạn đang dùng chế độ <b>Full Top 1</b> (tất cả món đã được tính như sở hữu).<br>Hãy nạp file <b>clothes_date</b> tủ đồ cá nhân để đo chính xác mức tăng điểm nếu bạn chế/mua món này!</div>`;
    modal.classList.remove("hidden");
    return;
  }
  if (state.ownedIds.has(Number(it.id))) {
    body.innerHTML = `<div class="muted" style="padding:18px;text-align:center">✅ Bạn <b>đã sở hữu</b> món <b>${esc(it.name)}</b> trong tủ đồ rồi! Bấm nút <b>🎯</b> bên cạnh để xem nó mạnh nhất ở những ải nào.</div>`;
    modal.classList.remove("hidden");
    return;
  }

  const plusSet = new Set(state.ownedIds);
  plusSet.add(Number(it.id));
  const noSkin = !!$("chkNoSkin")?.checked;
  const guildPct = Number($("selGuildBonus")?.value || 0);
  const sLv = Number($("selSmileLv")?.value || 9), cLv = Number($("selCharmLv")?.value || 9), casts = Number($("selSmileCasts")?.value || 2);
  const sPct = SMILE_PCT[sLv] || 0, cPct = CHARM_PCT[cLv] || 0;

  // Test across current stage + all 17 Arena stages
  const arenas = state.stages.filter((s) => s.volId === "arena");
  const gains = [];
  let totBaseGain = 0;
  for (const st of arenas) {
    const off = getStageOfficialScores(st);
    const bl = getStageBlacklistSet(st);
    const before = Engine.optimizeExact(state.engineIndex, st.weights, { noSkin, guildPct, ownedIds: state.ownedIds, stageTags: st.stageTags, officialScores: off, blacklist: bl, smilePct: 0, charmPct: 0, casts: 1 });
    const after = Engine.optimizeExact(state.engineIndex, st.weights, { noSkin, guildPct, ownedIds: plusSet, stageTags: st.stageTags, officialScores: off, blacklist: bl, smilePct: 0, charmPct: 0, casts: 1 });
    const diff = (after?.sim?.baseScore || 0) - (before?.sim?.baseScore || 0);
    if (diff > 0) {
      totBaseGain += diff;
      gains.push({ st, before: before.sim.baseScore, after: after.sim.baseScore, diff });
    }
  }
  gains.sort((a, b) => b.diff - a.diff);

  // Also check current stage if not an Arena stage
  let curLine = "";
  if (state.currentStage && state.currentStage.volId !== "arena") {
    const st = state.currentStage, off = getStageOfficialScores(st), bl = getStageBlacklistSet(st);
    const b0 = Engine.optimizeExact(state.engineIndex, st.weights, { noSkin, guildPct, ownedIds: state.ownedIds, stageTags: st.stageTags, officialScores: off, blacklist: bl, smilePct: sPct, charmPct: cPct, casts });
    const b1 = Engine.optimizeExact(state.engineIndex, st.weights, { noSkin, guildPct, ownedIds: plusSet, stageTags: st.stageTags, officialScores: off, blacklist: bl, smilePct: sPct, charmPct: cPct, casts });
    const db = (b1?.sim?.baseScore || 0) - (b0?.sim?.baseScore || 0);
    const dm = (b1?.sim?.maxScore || 0) - (b0?.sim?.maxScore || 0);
    curLine = `<div class="bs-sum-card" style="margin-bottom:10px">
      <div class="bs-sum-lbl">🗺️ Ải đang mở: ${esc(st.name)}</div>
      <div style="margin-top:4px;font-weight:700">${db > 0 || dm > 0 ? `Tăng <span style="color:var(--emerald)">+${fmt(db)} Base</span> · <span style="color:var(--gold)">+${fmt(dm)} MAX</span>` : "Không vượt món hiện tại ở ải này"}</div>
    </div>`;
  }

  body.innerHTML = `
    ${curLine}
    <div class="bs-sum-card gold" style="margin-bottom:12px">
      <div class="bs-sum-lbl">🏆 Tổng hiệu quả trên 17 Chủ Đề Khu Thi Đấu</div>
      <div class="bs-sum-val" style="color:var(--gold)">${gains.length ? `+${fmt(totBaseGain)}đ Base` : "±0đ"}</div>
      <div class="muted" style="font-size:12px">${gains.length ? `Cải thiện trực tiếp <b>${gains.length}/17</b> chủ đề KTĐ nếu bạn sở hữu món này!` : "Bạn đã có món mạnh hơn hoặc bằng món này trên cả 17 chủ đề KTĐ."}</div>
    </div>
    ${gains.map((g) => `<div class="is-stage-row" data-wijump="${esc(g.st.id)}">
      <div style="flex:1"><b>${esc(g.st.name)}</b><div class="muted" style="font-size:11px">${fmt(g.before)} → ${fmt(g.after)}đ</div></div>
      <span class="delta-badge delta-pos">+${fmt(g.diff)}đ</span>
    </div>`).join("")}
  `;
  body.querySelectorAll("[data-wijump]").forEach((el) => el.addEventListener("click", () => {
    modal.classList.add("hidden");
    jumpToStageById(el.dataset.wijump);
  }));
  modal.classList.remove("hidden");
}

/* ── 3) Deep Wardrobe Analytics (upgrade renderWardrobeStarStats) ── */
const _origRenderStarStatsV31 = typeof renderWardrobeStarStats === "function" ? renderWardrobeStarStats : null;
renderWardrobeStarStats = function () {
  if (_origRenderStarStatsV31) _origRenderStarStatsV31();
  const panel = $("gwStatsPanel");
  if (!panel || !state.items.length) return;

  // Top-Scoring Coverage + 10 Categories + Top 3 Almost-Done Suits
  let tsTot = 0, tsOwn = 0, t1Tot = 0, t1Own = 0;
  if (state.topScoring) {
    for (const [idStr, arr] of Object.entries(state.topScoring)) {
      const id = Number(idStr);
      const isOwn = !state.ownedIds || state.ownedIds.has(id);
      tsTot++; if (isOwn) tsOwn++;
      if (arr[1] > 0) { t1Tot++; if (isOwn) t1Own++; }
    }
  }
  const catNames = (I18N[state.lang || "vi"] || I18N.vi).cats;
  const catStats = new Map();
  for (const it of state.items) {
    const rec = catStats.get(it.cat) || [0, 0];
    rec[1]++;
    if (!state.ownedIds || state.ownedIds.has(it.id)) rec[0]++;
    catStats.set(it.cat, rec);
  }
  const nearSuits = (state.suitsList || []).map((s) => {
    const ids = s[4] || [];
    const own = ids.filter((x) => !state.ownedIds || state.ownedIds.has(Number(x))).length;
    return { s, own, tot: ids.length, miss: ids.length - own, pct: ids.length ? Math.round((own / ids.length) * 100) : 0 };
  }).filter((x) => x.miss >= 1 && x.miss <= 3 && x.tot >= 4).sort((a, b) => b.pct - a.pct || a.miss - b.miss).slice(0, 3);

  const pro = document.createElement("div");
  pro.className = "gws-pro-wrap";
  pro.innerHTML = `
    <div class="gws-pro-box">
      <div class="idm-lbl">🏆 Độ Phủ Top-Scoring &amp; Danh Mục</div>
      <div style="margin-bottom:6px">Top-3: <b>${fmt(tsOwn)}/${fmt(tsTot)}</b> (${tsTot ? Math.round((tsOwn / tsTot) * 100) : 0}%) · 🥇 Top-1: <b>${fmt(t1Own)}/${fmt(t1Tot)}</b></div>
      <div class="gws-cat-mini-grid">
        ${[...catStats.entries()].map(([k, [o, t]]) => `<div class="gws-cat-chip" data-gwscat="${k}"><span>${esc(catNames[k] || k)}</span><b>${Math.round((o / Math.max(1, t)) * 100)}%</b></div>`).join("")}
      </div>
    </div>
    <div class="gws-pro-box">
      <div class="idm-lbl">🔥 Bộ Đồ Sắp Hoàn Thành (Thiếu 1–3 món)</div>
      ${nearSuits.length ? nearSuits.map((x) => `<div class="gws-cat-chip" style="margin-top:6px" data-gwssuit="${x.s[0]}"><span>👑 ${esc(x.s[1])} (${x.own}/${x.tot})</span><b style="color:var(--accent-deep)">Thiếu ${x.miss}</b></div>`).join("") : `<div class="muted" style="margin-top:8px">Nạp tủ đồ cá nhân để phát hiện các bộ thiếu 1–3 món sắp nhận thưởng KC!</div>`}
    </div>
  `;
  pro.querySelectorAll("[data-gwscat]").forEach((el) => el.addEventListener("click", () => {
    const c = el.dataset.gwscat;
    if ($("selBrowseCat")) $("selBrowseCat").value = c;
    document.querySelectorAll("#gwCatNav .gw-cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.bcat === c));
    state.suitsMode = false; state.activeSuitFilter = null;
    renderBrowseGallery();
  }));
  pro.querySelectorAll("[data-gwssuit]").forEach((el) => el.addEventListener("click", () => {
    const s = (state.suitsList || []).find((x) => String(x[0]) === String(el.dataset.gwssuit));
    if (s) { state.activeSuitFilter = { id: s[0], name: s[1], ids: s[4] }; state.suitsMode = false; renderBrowseGallery(); }
  }));
  panel.appendChild(pro);
};

/* ── 4) Arena Win Streak Tracker & Home Quick-Launch ── */
function renderArenaStreak() {
  const st = loadJsonLS(LS_ARENA_STREAK, { cur: 0, best: 0 });
  if ($("lblArenaStreak")) $("lblArenaStreak").textContent = String(st.cur || 0);
  if ($("lblArenaStreakBest")) $("lblArenaStreakBest").textContent = String(st.best || 0);
}

function updateArenaStreak(delta, reset = false) {
  const st = loadJsonLS(LS_ARENA_STREAK, { cur: 0, best: 0 });
  st.cur = reset ? 0 : Math.max(0, (st.cur || 0) + delta);
  if (st.cur > (st.best || 0)) st.best = st.cur;
  saveJsonLS(LS_ARENA_STREAK, st);
  renderArenaStreak();
}

document.addEventListener("DOMContentLoaded", () => {
  renderArenaStreak();
  $("btnStreakPlus")?.addEventListener("click", () => { updateArenaStreak(1); showToast(`🔥 Chuỗi thắng: ${$("lblArenaStreak")?.textContent} trận!`); });
  $("btnStreakMinus")?.addEventListener("click", () => updateArenaStreak(-1));
  $("btnStreakReset")?.addEventListener("click", () => { updateArenaStreak(0, true); showToast("↺ Đã đặt lại chuỗi thắng về 0"); });

  // Home Quick-Launch buttons
  $("qlCmd")?.addEventListener("click", openCmdPalette);
  $("qlCraft")?.addEventListener("click", () => { switchView("wardrobe"); $("craftPlannerModal")?.classList.remove("hidden"); renderCraftPlanner(); });
  $("qlHunter")?.addEventListener("click", () => { switchView("wardrobe"); $("globalHunterModal")?.classList.remove("hidden"); renderGlobalHunter(); });
  $("qlEvCost")?.addEventListener("click", () => { switchView("events"); setTimeout(() => $("eventCostCard")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60); });
  $("qlCustom")?.addEventListener("click", () => switchView("custom"));
  $("qlKeys")?.addEventListener("click", () => $("shortcutsModal")?.classList.remove("hidden"));

  // Stage Guide Sheet
  $("btnStageGuideSheet")?.addEventListener("click", openStageGuideSheet);
  $("btnCloseStageGuide")?.addEventListener("click", () => $("stageGuideModal")?.classList.add("hidden"));
  $("stageGuideModal")?.addEventListener("click", (e) => { if (e.target === $("stageGuideModal")) $("stageGuideModal").classList.add("hidden"); });
  $("btnCopyStageGuide")?.addEventListener("click", () => copyText(_lastStageGuideText, "phiếu hướng dẫn ải"));

  // What-If Owned Simulator
  $("btnGwdWhatIf")?.addEventListener("click", () => { if (activeDetailItem) openWhatIfSimulator(activeDetailItem); });
  $("btnCloseWhatIf")?.addEventListener("click", () => $("whatIfModal")?.classList.add("hidden"));
  $("whatIfModal")?.addEventListener("click", (e) => { if (e.target === $("whatIfModal")) $("whatIfModal").classList.add("hidden"); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("stageGuideModal")?.classList.add("hidden");
      $("whatIfModal")?.classList.add("hidden");
    }
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v32 WAVE 6: 44-TAG WIKI · BATCH SUIT OWN · GUILD GUIDE EXPORT · QUICK UPGRADE
   ══════════════════════════════════════════════════════════════════════════ */

/* ── 1) Batch Mark Entire Suit as Owned / Unowned (great for iOS/manual users!) ── */
function toggleBatchOwnSuit(suitName, ids, currentlyFull) {
  if (!state.ownedIds) {
    state.ownedIds = new Set();
    state.wardrobeName = "Tủ đồ tự đánh dấu";
  }
  const numIds = (ids || []).map(Number).filter((n) => n > 0);
  if (currentlyFull) {
    numIds.forEach((id) => state.ownedIds.delete(id));
    showToast(`🧹 Đã bỏ đánh dấu ${numIds.length} món của bộ "${suitName}"`);
  } else {
    numIds.forEach((id) => state.ownedIds.add(id));
    showToast(`✅ Đã đánh dấu sở hữu cả bộ "${suitName}" (${numIds.length} món)!`);
  }
  try {
    localStorage.setItem("nstt_owned_ids_v1", JSON.stringify([...state.ownedIds]));
    localStorage.setItem("nstt_wardrobe_name_v1", state.wardrobeName || "Tủ đồ cá nhân");
  } catch {}
  if ($("lblWardrobePill")) $("lblWardrobePill").textContent = `${fmt(state.ownedIds.size)} món`;
  if ($("lblSettingsWardrobeInfo")) $("lblSettingsWardrobeInfo").textContent = `Đang dùng: ${state.wardrobeName} (${fmt(state.ownedIds.size)} món)`;
  $("btnClearWardrobe")?.classList.remove("hidden");
  renderBrowseGallery();
  if (typeof syncAllViews === "function") syncAllViews("wardrobe");
}

/* ── 2) 44-Tag Encyclopedia Modal ── */
let _tagWikiStatsCache = null;
function computeTagWikiStats() {
  if (_tagWikiStatsCache && _tagWikiStatsCache.ownedSize === (state.ownedIds?.size || -1)) return _tagWikiStatsCache.rows;
  const map = Engine?.STAGE_TAG_MAP || {};
  const itemCounts = new Map(); // tid -> { tot, own }
  const stageCounts = new Map(); // tid -> count
  for (const tid of Object.keys(map)) { itemCounts.set(tid, { tot: 0, own: 0 }); stageCounts.set(tid, 0); }

  const zhToTid = new Map();
  for (const [tid, obj] of Object.entries(map)) for (const z of obj.zh) zhToTid.set(z, tid);

  for (const it of state.items) {
    const tags = (Engine?.getTags ? Engine.getTags(it.id) : null) || [];
    if (!tags.length) continue;
    const isOwn = !state.ownedIds || state.ownedIds.has(it.id);
    const seen = new Set();
    for (const z of tags) {
      const tid = zhToTid.get(z);
      if (tid && !seen.has(tid)) {
        seen.add(tid);
        const rec = itemCounts.get(tid);
        rec.tot++; if (isOwn) rec.own++;
      }
    }
  }
  for (const st of state.stages) {
    if (!st.stageTags) continue;
    for (const tid of Object.keys(st.stageTags)) {
      if (stageCounts.has(String(tid))) stageCounts.set(String(tid), stageCounts.get(String(tid)) + 1);
    }
  }
  const rows = Object.entries(map).map(([tid, obj]) => {
    const ic = itemCounts.get(tid) || { tot: 0, own: 0 };
    const zh0 = obj.zh[0] || "";
    const en = (typeof ZH_TAG_TO_EN !== "undefined" && ZH_TAG_TO_EN[zh0]) ? ZH_TAG_TO_EN[zh0] : "";
    return { tid, vn: obj.vn, zh: zh0, en, tot: ic.tot, own: ic.own, stages: stageCounts.get(tid) || 0 };
  }).sort((a, b) => b.stages - a.stages || b.tot - a.tot);
  _tagWikiStatsCache = { ownedSize: state.ownedIds?.size || -1, rows };
  return rows;
}

function renderTagWiki() {
  const grid = $("tagWikiGrid");
  if (!grid) return;
  const q = normalizeVi(($("txtTagWikiSearch")?.value || "").trim());
  const rows = computeTagWikiStats().filter((r) =>
    !q || normalizeVi(r.vn).includes(q) || normalizeVi(r.en).includes(q) || r.zh.includes(q)
  );
  grid.innerHTML = rows.map((r) => `
    <div class="tw-card">
      <div style="min-width:0">
        <div class="tw-name">🏷️ ${esc(r.vn)} <span class="muted" style="font-weight:500;font-size:11px">${esc(r.en ? r.en + " · " : "")}${esc(r.zh)}</span></div>
        <div class="tw-sub">📦 ${fmt(r.own)}/${fmt(r.tot)} món · 🗺️ Dùng trong <b>${r.stages}</b> ải</div>
      </div>
      <button type="button" class="btn-soft sm-btn" data-twzh="${esc(r.zh)}">Xem đồ →</button>
    </div>
  `).join("") || `<div class="muted" style="grid-column:1/-1;text-align:center;padding:18px">Không tìm thấy Tag phù hợp.</div>`;

  grid.querySelectorAll("[data-twzh]").forEach((b) => b.addEventListener("click", () => {
    const zh = b.dataset.twzh;
    $("tagWikiModal")?.classList.add("hidden");
    state.suitsMode = false; state.activeSuitFilter = null;
    if ($("selBrowseTag")) $("selBrowseTag").value = zh;
    if (typeof updateGwFilterBadge === "function") updateGwFilterBadge();
    renderBrowseGallery();
    showToast(`🏷️ Đã lọc Tủ Đồ theo Tag: ${formatTagLabel(zh)}`);
  }));
}

/* ── 3) Export Guild / Zalo Formatted Guide from Scoreboard ── */
function exportGuildFormattedGuide() {
  const rows = window._sbLastRows || [];
  if (!rows.length) { showToast("Chưa có dữ liệu bảng điểm!"); return; }
  const title = $("lblScoreboardTitle")?.textContent || "Bảng Điểm NSTT";
  const lines = [
    `🌸 ${title.toUpperCase()} 🌸`,
    `📅 Tủ đồ: ${state.wardrobeName || "Full Top 1 VN"} · Tổng ${rows.length} ải`,
    `────────────────────`
  ];
  rows.forEach((r, i) => {
    lines.push(`${i + 1}. ${r.label}`);
    lines.push(`   • Base: ${fmt(r.base)} | 🔥 MAX: ${fmt(r.max)}`);
    if (r.guide) lines.push(`   • ${r.guide}`);
  });
  lines.push(`────────────────────`, `🔗 Tính bởi NSTT Studio Web: https://tnpthinh.github.io/nstt-studio-web/`);
  copyText(lines.join("\n"), "Guide Zalo / Hội Stylist");
}

/* ── 4) Quick Upgrade Unlocked Slots in Current Outfit ── */
function quickUpgradeCurrentOutfit() {
  if (!state.outfit?.length || !Engine || !state.engineIndex) { showToast("Chưa có bộ đồ để nâng!"); return; }
  const before = state.lastSim?.baseScore || computeTotals(state.outfit, state.currentWeights, $("chkNoSkin")?.checked).baseScore;
  const beforeIds = new Set(state.outfit.map((x) => x.id));
  runOptimization();
  const after = state.lastSim?.baseScore || before;
  let changed = 0;
  for (const it of state.outfit) if (!beforeIds.has(it.id)) changed++;
  if (changed > 0 || after > before) {
    showToast(`⬆️ Đã nâng ${changed} ô lên món mạnh nhất (+${fmt(Math.max(0, after - before))}đ Base)!`);
  } else {
    showToast("✅ Mọi ô chưa khóa đều đã đạt điểm tối ưu nhất trong tủ đồ!");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  $("btnOpenTagWiki")?.addEventListener("click", () => {
    $("tagWikiModal")?.classList.remove("hidden");
    renderTagWiki();
  });
  $("btnCloseTagWiki")?.addEventListener("click", () => $("tagWikiModal")?.classList.add("hidden"));
  $("tagWikiModal")?.addEventListener("click", (e) => { if (e.target === $("tagWikiModal")) $("tagWikiModal").classList.add("hidden"); });
  $("txtTagWikiSearch")?.addEventListener("input", renderTagWiki);

  $("btnExportGuildGuide")?.addEventListener("click", exportGuildFormattedGuide);
  $("btnQuickUpgradeOutfit")?.addEventListener("click", quickUpgradeCurrentOutfit);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("tagWikiModal")?.classList.add("hidden");
  });
});


/* ══════════════════════════════════════════════════════════════════════════
   v33 FULL EVENTS CATALOG (530+ REAL EVENTS: LIVE · UPCOMING 2026-2027 · 2016-2026)
   & HOME LIVE EVENTS INTEGRATION + FAST PRE-INDEXED COMMAND PALETTE SEARCH
   ══════════════════════════════════════════════════════════════════════════ */
state.evCatalogTab = "live";
state.evCatalogLimit = 24;

function getTodayIsoLocal() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function getLiveCatalogEvents() {
  const cat = state.eventsCatalog;
  if (!cat?.history?.length) return [];
  const today = getTodayIsoLocal();
  return cat.history.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.start) && /^\d{4}-\d{2}-\d{2}$/.test(e.end) && e.start <= today && e.end >= today);
}

function fmtDateVN(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : (iso || "—");
}

function findMatchingEventStage(evName) {
  const q = normalizeVi(evName || "").replace(/\b20\d\d\b/g, "").trim();
  if (q.length < 4) return null;
  const words = q.split(/\s+/).filter((w) => w.length >= 2);
  const evStages = state.stages.filter((s) => s.volId === "activity" || s.volId === "three_choice" || s.volId === "palace");
  for (const st of evStages) {
    const chN = normalizeVi(st.chapter);
    if (chN.includes(q) || (words.length >= 2 && words.every((w) => chN.includes(w)))) return st;
  }
  return null;
}

function openEventDetailModal(ev, isUpcoming = false) {
  const modal = $("eventDetailModal"), title = $("evDetTitle"), body = $("evDetBody");
  if (!modal || !body || !ev) return;
  if (title) title.textContent = `${isUpcoming ? "🔮 " : "🎪 "}${ev.name}`;

  const dateLine = isUpcoming
    ? `Dự kiến mở: <b>${esc(ev.eta || "2026–2027")}</b> · Thời lượng ~${ev.days || 7} ngày`
    : `Thời gian: <b>${esc(fmtDateVN(ev.start))} → ${esc(fmtDateVN(ev.end))}</b>${ev.run ? ` · ${esc(ev.run)}` : ""}`;
  const costDisp = ev.cost > 0 ? `${fmt(ev.cost)} KC${ev.costText && ev.costText !== String(ev.cost) ? ` (${ev.costText})` : ""}` : (ev.costText || "Miễn phí / Tiêu tim");
  const matchedStage = findMatchingEventStage(ev.name);

  body.innerHTML = `
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start;margin-bottom:10px">
      ${ev.img ? `<img src="${esc(ev.img)}" style="width:180px;max-height:130px;object-fit:cover;border-radius:12px;border:1px solid var(--line);cursor:pointer" id="evDetMainImg" onerror="this.style.display='none'" />` : ""}
      <div style="flex:1;min-width:200px">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <span class="ts-pill gold">${esc(ev.type || "Sự kiện")}</span>
          <span class="ts-pill">💎 ${esc(costDisp)}</span>
          ${ev.note ? `<span class="ts-pill">${esc(ev.note)}</span>` : ""}
        </div>
        <div style="font-size:12.5px;margin-bottom:4px">${dateLine}</div>
        ${ev.suits ? `<div style="font-size:12.5px"><b>👗 Bộ trang phục:</b> ${esc(ev.suits)}</div>` : ""}
        ${ev.milestones ? `<div style="font-size:12px;color:var(--accent-deep);margin-top:4px"><b>🎯 Các mốc KC:</b> ${esc(ev.milestones)}</div>` : ""}
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
          <button type="button" class="btn-primary sm-btn" id="btnEvTrackGoal">⏳ Theo dõi đếm ngược</button>
          ${ev.cost > 0 ? `<button type="button" class="btn-soft sm-btn" id="btnEvSendToCalc">💎 Nạp vào Máy tính KC</button>` : ""}
          ${matchedStage ? `<button type="button" class="btn-soft sm-btn" id="btnEvOpenStage">👗 Mở ải phối đồ SK</button>` : ""}
          ${ev.link ? `<a class="btn-soft sm-btn" href="${esc(ev.link)}" target="_blank" rel="noopener" style="text-decoration:none">↗ Bài Fanpage</a>` : ""}
        </div>
      </div>
    </div>
    ${ev.guide ? `<div class="idm-lbl">📖 Cách chơi &amp; Chi tiết</div><div class="evdet-guide">${esc(ev.guide)}</div>` : ""}
    ${ev.parts?.length ? `
      <div class="idm-lbl">👑 Hình ảnh bộ trang phục (${ev.parts.length})</div>
      <div class="evdet-parts">
        ${ev.parts.map((p) => `<div class="evdet-part">
          ${p.img ? `<img src="${esc(p.img)}" loading="lazy" data-lbcap="${esc(p.name)}" onerror="this.style.display='none'" />` : ""}
          <div style="font-weight:700;margin-top:4px">${esc(p.name)}</div>
          <div class="muted" style="font-size:10.5px">${esc([p.kind, p.note].filter(Boolean).join(" · "))}</div>
        </div>`).join("")}
      </div>
    ` : ""}
  `;

  $("evDetMainImg")?.addEventListener("click", () => openLightbox(ev.img, ev.name));
  body.querySelectorAll(".evdet-part img").forEach((img) => img.addEventListener("click", () => openLightbox(img.src, img.dataset.lbcap || ev.name)));
  $("btnEvTrackGoal")?.addEventListener("click", () => {
    const d = loadDiary();
    const endAt = (!isUpcoming && /^\d{4}-\d{2}-\d{2}$/.test(ev.end)) ? `${ev.end}T23:59` : defaultFutureIso(ev.days || 7);
    d.goals.unshift({ id: "ev_" + Date.now(), name: ev.name, cost: ev.cost || 0, endAt });
    saveDiary(d);
    renderEventsView();
    renderHomeDashboard();
    modal.classList.add("hidden");
    showToast(`⏳ Đã thêm "${ev.name}" vào danh sách theo dõi đếm ngược!`);
  });
  $("btnEvSendToCalc")?.addEventListener("click", () => {
    if ($("txtDiaTarget")) $("txtDiaTarget").value = String(ev.cost || 0);
    if (typeof updateStaminaAndForecast === "function") updateStaminaAndForecast();
    modal.classList.add("hidden");
    $("diaForecastRow")?.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`💎 Đã đặt mục tiêu ${fmt(ev.cost)} KC cho "${ev.name}"!`);
  });
  $("btnEvOpenStage")?.addEventListener("click", () => {
    modal.classList.add("hidden");
    if (matchedStage) jumpToStageById(matchedStage.id);
  });
  modal.classList.remove("hidden");
}

function renderEventsCatalog() {
  const grid = $("evCatalogGrid"), meta = $("lblEvCatalogMeta"), typeSel = $("selEvCatType");
  if (!grid || !state.eventsCatalog) return;
  const { upcoming = [], history = [] } = state.eventsCatalog;
  const live = getLiveCatalogEvents();

  if (typeSel && typeSel.options.length <= 1) {
    const types = [...new Set([...history, ...upcoming].map((e) => e.type).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
    types.forEach((t) => { const o = document.createElement("option"); o.value = t; o.textContent = t; typeSel.appendChild(o); });
  }
  const tab = state.evCatalogTab || "live";
  const q = normalizeVi(($("txtEvCatSearch")?.value || "").trim());
  const typeF = typeSel?.value || "";

  // Update tab pill counts cleanly
  const btnLive = document.querySelector('#evCatTabs button[data-evtab="live"]');
  const btnUp = document.querySelector('#evCatTabs button[data-evtab="upcoming"]');
  const btnAll = document.querySelector('#evCatTabs button[data-evtab="all"]');
  if (btnLive) btnLive.textContent = `🔥 Đang mở (${live.length})`;
  if (btnUp) btnUp.textContent = `🔮 Sắp ra mắt (${upcoming.length})`;
  if (btnAll) btnAll.textContent = `📚 Lịch sử (${history.length})`;

  let pool = [];
  if (q) {
    // Searching searches ACROSS both live/history and upcoming!
    pool = [
      ...live.map((e) => ({ ev: e, status: "live" })),
      ...upcoming.map((e) => ({ ev: e, status: "upcoming" })),
      ...history.filter((e) => !live.includes(e)).map((e) => ({ ev: e, status: "past" }))
    ];
  } else if (tab === "live") {
    pool = live.map((e) => ({ ev: e, status: "live" }));
    // If few live events, also preview top 6 soonest upcoming right below!
    if (pool.length < 4) pool = pool.concat(upcoming.slice(0, 8).map((e) => ({ ev: e, status: "upcoming" })));
  } else if (tab === "upcoming") {
    pool = upcoming.map((e) => ({ ev: e, status: "upcoming" }));
  } else if (tab === "big") {
    pool = [...upcoming, ...history].filter((e) => /big event|hell|túi phúc/i.test(e.type + " " + e.name)).map((e) => ({ ev: e, status: upcoming.includes(e) ? "upcoming" : (live.includes(e) ? "live" : "past") }));
  } else if (tab === "free") {
    pool = [...upcoming, ...history].filter((e) => e.cost === 0 || /tiêu tim|miễn phí|sinh nhật|phúc lợi/i.test(e.type + " " + e.costText + " " + e.name)).map((e) => ({ ev: e, status: upcoming.includes(e) ? "upcoming" : (live.includes(e) ? "live" : "past") }));
  } else if (tab === "pack") {
    pool = [...upcoming, ...history].filter((e) => /đóng gói|6 bước/i.test(e.type)).map((e) => ({ ev: e, status: upcoming.includes(e) ? "upcoming" : (live.includes(e) ? "live" : "past") }));
  } else {
    pool = history.map((e) => ({ ev: e, status: live.includes(e) ? "live" : "past" }));
  }

  if (typeF) pool = pool.filter((x) => x.ev.type === typeF);
  if (q) pool = pool.filter((x) => normalizeVi(`${x.ev.name} ${x.ev.suits} ${x.ev.type} ${x.ev.start || ""} ${x.ev.eta || ""}`).includes(q));

  if (meta) meta.textContent = `${live.length} đang mở · ${upcoming.length} dự đoán 2026–2027 · ${history.length} lịch sử (2016–2026) · Đang hiện ${Math.min(pool.length, state.evCatalogLimit)}/${pool.length}`;
  const slice = pool.slice(0, state.evCatalogLimit);
  if (!slice.length) {
    grid.innerHTML = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:24px">Không tìm thấy sự kiện phù hợp.</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  slice.forEach(({ ev, status }) => {
    const card = document.createElement("div");
    card.className = "evcat-card";
    const badgeCls = status === "live" ? "live" : (status === "upcoming" ? "up" : "");
    const badgeTxt = status === "live" ? "🔥 ĐANG MỞ" : (status === "upcoming" ? `🔮 ${ev.eta || "Dự đoán"}` : esc(ev.type));
    const dateTxt = status === "upcoming" ? `Dự kiến: ${ev.eta || "2026–2027"} · ${ev.type}` : `${fmtDateVN(ev.start)} → ${fmtDateVN(ev.end)} · ${ev.type}`;
    const costTxt = ev.cost > 0 ? `💎 ${fmt(ev.cost)} KC` : "🎁 Free / Tim";
    card.innerHTML = `
      <div class="evcat-thumb">
        ${ev.img ? `<img src="${esc(ev.img)}" loading="lazy" alt="" onerror="this.style.display='none'" />` : `<span style="font-size:32px;opacity:.45">🎪</span>`}
        <span class="evcat-badge ${badgeCls}">${badgeTxt}</span>
        <span class="evcat-cost-tag">${costTxt}</span>
      </div>
      <div class="evcat-body">
        <div class="evcat-title">${esc(ev.name)}</div>
        <div class="evcat-meta">${esc(dateTxt)}</div>
        ${ev.suits ? `<div class="evcat-suits">👗 ${esc(ev.suits)}</div>` : ""}
      </div>
    `;
    card.addEventListener("click", () => openEventDetailModal(ev, status === "upcoming"));
    frag.appendChild(card);
  });
  grid.innerHTML = "";
  grid.appendChild(frag);

  if (pool.length > slice.length) {
    const more = document.createElement("div");
    more.className = "gw-load-more";
    more.innerHTML = `<button class="btn-primary">➕ Xem thêm (${slice.length} / ${pool.length} sự kiện)</button>`;
    more.querySelector("button").addEventListener("click", () => { state.evCatalogLimit += 36; renderEventsCatalog(); });
    grid.appendChild(more);
  }
}

/* ── Auto-surface REAL LIVE events on Home Dashboard (Trang Chủ)! ── */
const _origRenderHomeV33 = typeof renderHomeDashboard === "function" ? renderHomeDashboard : null;
renderHomeDashboard = function () {
  if (_origRenderHomeV33) _origRenderHomeV33();
  const grid = $("homeEventGrid");
  if (!grid || !state.eventsCatalog) return;
  const d = loadDiary();
  const live = getLiveCatalogEvents();
  const soon = (state.eventsCatalog.upcoming || []).slice(0, 2);
  // If user has no custom goals, replace placeholder with REAL live + soonest NSTT VN events!
  if (!d.goals?.length && (live.length || soon.length)) {
    grid.innerHTML = "";
    const perDay = (d.daily65 ? 65 : 0) + (d.monthly60 ? 60 : 0) + (d.share15 ? 15 : 0);
    live.forEach((ev) => {
      const endAt = `${ev.end}T23:59`;
      const remMs = Math.max(0, new Date(endAt).getTime() - Date.now());
      const card = document.createElement("div");
      card.className = "he-card";
      card.style.cursor = "pointer";
      card.innerHTML = `
        <div class="he-top">
          <span class="he-name">🔥 ${esc(ev.name)}</span>
          <span class="he-cost">${ev.cost > 0 ? fmt(ev.cost) + " KC" : "🎁 Free / Tim"}</span>
        </div>
        <div class="he-cd" data-cd-end="${endAt}">⏳ ${fmtCountdown(remMs)}</div>
        <div class="he-meta">${esc(ev.type)}${ev.suits ? " · 👗 " + esc(ev.suits) : ""}</div>
      `;
      card.addEventListener("click", () => openEventDetailModal(ev, false));
      grid.appendChild(card);
    });
    soon.forEach((ev) => {
      const card = document.createElement("div");
      card.className = "he-card";
      card.style.cursor = "pointer";
      card.innerHTML = `
        <div class="he-top">
          <span class="he-name">🔮 ${esc(ev.name)}</span>
          <span class="he-cost">${ev.cost > 0 ? fmt(ev.cost) + " KC" : "🎁 Free / Tim"}</span>
        </div>
        <div class="he-cd" style="color:var(--accent-deep)">Dự kiến: ${esc(ev.eta || "2026–2027")}</div>
        <div class="he-meta">${esc(ev.type)}${ev.cost > 0 ? ` · ~${Math.ceil(Math.max(0, ev.cost - d.diamonds) / Math.max(1, perDay))} ngày farm KC` : ""}</div>
      `;
      card.addEventListener("click", () => openEventDetailModal(ev, true));
      grid.appendChild(card);
    });
  }
};

/* ── Also optimize Command Palette to use pre-indexed _q AND search Events Catalog! ── */
const _origRenderCmdV33 = typeof renderCmdResults === "function" ? renderCmdResults : null;
renderCmdResults = function (rawQ) {
  if (_origRenderCmdV33) _origRenderCmdV33(rawQ);
  const q = normalizeVi((rawQ || "").trim());
  const box = $("cmdResults");
  if (!q || !box || !state.eventsCatalog) return;
  const evPool = [
    ...(state.eventsCatalog.upcoming || []).map((e) => ({ ev: e, up: true })),
    ...(state.eventsCatalog.history || []).map((e) => ({ ev: e, up: false }))
  ];
  const evHits = [];
  for (const x of evPool) {
    if (normalizeVi(`${x.ev.name} ${x.ev.suits} ${x.ev.type}`).includes(q)) {
      evHits.push(x);
      if (evHits.length >= 5) break;
    }
  }
  if (!evHits.length) return;
  const startIdx = _cmdItems.length;
  const hdr = document.createElement("div");
  hdr.className = "cmd-group-lbl";
  hdr.textContent = `🎪 Sự Kiện (${evHits.length})`;
  box.appendChild(hdr);
  evHits.forEach(({ ev, up }, k) => {
    const idx = startIdx + k;
    _cmdItems.push({ type: "event", run: () => { switchView("events"); openEventDetailModal(ev, up); } });
    const row = document.createElement("div");
    row.className = "cmd-item";
    row.dataset.cidx = String(idx);
    row.innerHTML = `
      <div class="cmd-item-ico">${up ? "🔮" : "🎪"}</div>
      <div class="cmd-item-main">
        <div class="cmd-item-title">${esc(ev.name)}</div>
        <div class="cmd-item-sub">${esc(ev.type)} · ${up ? "Dự kiến " + esc(ev.eta) : esc(fmtDateVN(ev.start))}${ev.suits ? " · " + esc(ev.suits) : ""}</div>
      </div>
      <span class="cmd-item-tag">${ev.cost > 0 ? fmt(ev.cost) + " KC" : "Free"}</span>
    `;
    box.appendChild(row);
  });
  if ($("cmdCountMeta")) $("cmdCountMeta").textContent = `${_cmdItems.length} kết quả`;
};

document.addEventListener("DOMContentLoaded", () => {
  $("evCatTabs")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-evtab]");
    if (!b) return;
    state.evCatalogTab = b.dataset.evtab;
    state.evCatalogLimit = 24;
    document.querySelectorAll("#evCatTabs button[data-evtab]").forEach((x) => x.classList.toggle("active", x === b));
    renderEventsCatalog();
  });
  $("txtEvCatSearch")?.addEventListener("input", debounce(() => { state.evCatalogLimit = 24; renderEventsCatalog(); }, 90));
  $("selEvCatType")?.addEventListener("change", () => { state.evCatalogLimit = 24; renderEventsCatalog(); });
  $("btnCloseEvDet")?.addEventListener("click", () => $("eventDetailModal")?.classList.add("hidden"));
  $("eventDetailModal")?.addEventListener("click", (e) => { if (e.target === $("eventDetailModal")) $("eventDetailModal").classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("eventDetailModal")?.classList.add("hidden"); });
});
