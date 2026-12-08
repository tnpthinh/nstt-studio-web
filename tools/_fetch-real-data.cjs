/* TẢI DỮ LIỆU THẬT CỦA GAME (điểm từng món + tags)
 * Nguồn: larissa2022/nikki-calculator → src/assets/wardrobe_lite.json (cộng đồng reverse từ game)
 * Chạy: node tools/_fetch-real-data.cjs
 */
const fs = require("fs");
const path = require("path");

const URL = "https://raw.githubusercontent.com/larissa2022/nikki-calculator/main/src/assets/wardrobe_lite.json";
const OUT = path.join(__dirname, "..", "data", "wardrobe_real.json");

(async () => {
  let txt;
  if (fs.existsSync(OUT) && fs.statSync(OUT).size > 1e6) {
    console.log("Đã có file, đọc lại:", OUT);
    txt = fs.readFileSync(OUT, "utf8");
  } else {
    console.log("Đang tải (17MB)…");
    const r = await fetch(URL, { headers: { "User-Agent": "nstt-studio" } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    txt = await r.text();
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, txt);
    console.log("Đã lưu:", (txt.length / 1e6).toFixed(1), "MB");
  }
  const arr = JSON.parse(txt);
  console.log("Tổng món THẬT:", arr.length);

  const cats = {};
  for (const x of arr) cats[x.category] = (cats[x.category] || 0) + 1;
  console.log("Phân bố nhóm:", JSON.stringify(cats));

  const scoreKeys = new Set();
  const tagSet = new Set();
  for (const x of arr) {
    Object.keys(x.scores || {}).forEach((k) => scoreKeys.add(k));
    (x.tags || []).forEach((t) => tagSet.add(t));
  }
  console.log("Thuộc tính:", [...scoreKeys].join(", "));
  console.log("Số tag khác nhau:", tagSet.size);

  const vals = new Set();
  for (const x of arr.slice(0, 500)) Object.values(x.scores || {}).forEach((v) => vals.add(v));
  console.log("Giá trị điểm thô xuất hiện (mẫu 500 món):", [...vals].sort((a, b) => a - b).join(", "));

  const maxStars = Math.max(...arr.map((x) => x.stars || 0));
  console.log("Số sao tối đa:", maxStars);

  /* So trùng id với data/items_vn.json */
  const mine = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "items_vn.json"), "utf8"));
  const mineIds = new Set(mine.map((r) => Number(r[0])));
  let hit = 0;
  for (const x of arr) if (mineIds.has(Number(x.id))) hit++;
  console.log(`Trùng id: ${hit}/${arr.length} món thật (kho ta ${mine.length} món)`);
})().catch((e) => console.error("LỖI:", e.message));
