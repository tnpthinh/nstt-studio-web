/* Kiểm tra mọi id mà app.js gọi $("...") có tồn tại trong index.html hay không.
   Mục đích: bắt lỗi "giao diện trắng số" do sai/thiếu id — im lặng, không báo lỗi.
   Chạy: node tools/_check-ids.cjs */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const appSrc = fs.readFileSync(path.join(root, "app.js"), "utf8");
const htmlSrc = fs.readFileSync(path.join(root, "index.html"), "utf8");

/* Tập id có trong HTML: id="abc" */
const htmlIds = new Set();
for (const m of htmlSrc.matchAll(/\bid\s*=\s*"([^"]+)"/g)) htmlIds.add(m[1]);

/* Tập id app.js truy vấn qua $("abc") */
const usedIds = new Set();
for (const m of appSrc.matchAll(/\$\("([^"]+)"\)/g)) usedIds.add(m[1]);
/* và getElementById("abc") */
for (const m of appSrc.matchAll(/getElementById\("([^"]+)"\)/g)) usedIds.add(m[1]);

const missing = [...usedIds].filter((id) => !htmlIds.has(id)).sort();
const used = usedIds.size;

console.log(`ID trong index.html : ${htmlIds.size}`);
console.log(`ID app.js truy vấn : ${used}`);
if (!missing.length) {
  console.log("\n✅ KHÔNG thiếu id nào — mọi chỗ app.js ghi số đều có ô để ghi.");
  process.exit(0);
}
console.log(`\n❌ THIẾU ${missing.length} id trong index.html:`);
for (const id of missing) console.log("   - " + id);
process.exit(1);
