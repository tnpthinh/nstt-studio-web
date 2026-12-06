# 👑 Ngôi Sao Thời Trang Studio — Web (GitHub Pages)

Giao diện **Phòng Thay Đồ Ngôi Sao Thời Trang (Love Nikki)** kết hợp trọn bộ tính năng **NikkiCalc × Annie Pro**, chạy **100% tĩnh trên GitHub Pages** (không cần server, độ trễ `< 5ms`).

## ✨ Tính năng chính
- **🎨 Giao diện giống hệt game NSTT**: Tông Hồng Anh Đào & Vàng Champagne + chế độ **🌙 Đêm Tinh Tú**, thanh 10 danh mục bên phải (`Tóc · Đầm · Khoác · Áo · Quần · Vớ · Giày · T.sức · Mặt · Hồn`), thẻ đồ có dấu **`✔`** hồng, tim độ hiếm & sân khấu xem ảnh HD.
- **🗺️ Đủ 3.044 ải Server VN + 4.115 món Top** + **🎚️ Chế độ Tự Nhập Trọng Số (NikkiCalc Custom)**.
- **💋😊 Mô phỏng Điểm Cao Nhất (Mi Gió Lv.1–9 & Mỉm Cười Lv.1–9 · 1×/2× · Sách Hội)**: Hiện đủ **Điểm Gốc · Sàn (MIN) · Trung Bình (TB) · 🔥 MAX Skill** kèm biểu đồ thanh 5 thuộc tính & mẹo tung skill đúng thuộc tính.
- **🧬 Công tắc Dáng Đặc Biệt (Bỏ ô Da)** + **🔥 Tối ưu Phạt Phụ Kiện (`accMultiplier`)** + **⚔️ Kiểm tra Thắng/Thua Đối Thủ**.
- **📥 Nạp trực tiếp file `clothes_date`** trên trình duyệt (xử lý 100% cục bộ, không gửi lên mạng).
- **🏆 Quét nhanh 17 Chủ Đề Khu Thi Đấu** chỉ trong 1 cú click.
- **🧠 Tối ưu CHÍNH XÁC theo Skill (mới)**: quét **toàn bộ 4.115 món × mọi cặp thuộc tính × mọi số phụ kiện**, đảm bảo bộ mặc là **điểm MAX cao nhất thật** — không phải bộ "điểm gốc top" rồi vá víu. Kèm panel **🧪 Kiểm chứng tối ưu** chứng minh "không đổi 1 món nào ăn điểm hơn".

## 🚀 Đưa lên GitHub Pages trong 30 giây
```bash
git remote add origin https://github.com/<ten-github-cua-ban>/nstt-studio-web.git
git push -u origin main
```
Sau đó vào **Settings → Pages → Source: GitHub Actions** trên repo GitHub của bạn là trang web tự động online tại `https://<ten-github-cua-ban>.github.io/nstt-studio-web/`!

---

## 🧠 Vì sao "bộ điểm gốc TOP" chưa chắc tối ưu? (giải thích cho người mới)

Skill **Mi Gió + Mỉm Cười** chỉ nhân vào **2 thuộc tính** có điểm cao nhất của bộ. Vì vậy:

> Bộ có **tổng điểm gốc** cao nhất **chưa chắc** là bộ có **điểm MAX khi dùng skill** cao nhất.

Đôi khi phải **hy sinh vài điểm gốc** để **dồn 2 thuộc tính được nhân** lên thật cao → MAX cuối cùng lại lớn hơn.

### Công thức (đơn giản hoá)
```
base     = 0.0685 × Σ_i R_i
maxSkill = base + f1×est_k1 + f2×est_k2
         = 0.0685 × ( Σ_i R_i + f1×R_k1 + f2×R_k2 )
```
Trong đó `R_i` là đóng góp thô của thuộc tính `i`, `f1`/`f2` là hệ số nhân của Mi Gió/Mỉm Cười, `k1`/`k2` là 2 thuộc tính được nhân.

Vì `maxSkill` **tách rời theo từng món**, với mỗi cặp `(k1, k2)` và mỗi số phụ kiện `m`, bộ tối ưu = **mỗi ô chọn món mạnh nhất**. Duyệt hết mọi cặp × mọi `m` ⇒ **tối ưu toàn cục** (không phải heuristic).

### Kết quả kiểm chứng thật (950 vector trọng số, 2.480 ải có trọng số)
| Chỉ số | Giá trị |
|---|---|
| Bộ "điểm gốc top" **KHÔNG** tối ưu khi áp skill | **360 / 950 (37,9%)** |
| Số ải bị ảnh hưởng | **1.104** |
| Chênh lệch MAX lớn nhất | **+13.478 điểm** |
| Chênh lệch MAX trung bình (các vector lệch) | **+1.725,5 điểm** |
| Bộ tối ưu tự kiểm "đổi 1 món" | **950/950 đạt tối ưu cục bộ** |
| Trọng tài tìm kiếm ngẫu nhiên thắng | **0 lần** |

> Chạy lại bất cứ lúc nào: `node tools/verify-optimality.mjs` (hoặc `--quick` để chạy nhanh 40 vector).

### Cấu trúc file
- [`engine.js`](engine.js) — "bộ não" tính điểm & tối ưu chính xác, **dùng chung cho cả trình duyệt và Node** (UMD).
- [`app.js`](app.js) — giao diện; `optimizeForWeights()` gọi engine để chọn bộ tối ưu skill.
- [`tools/verify-optimality.mjs`](tools/verify-optimality.mjs) — chạy toàn bộ ải, xuất báo cáo số liệu thật (`report.json`).

### Luật mặc của game mà optimizer luôn tôn trọng
- **Váy** ⨯ **(Áo + Quần)** — không bao giờ mặc cùng lúc cả ba.
- **Cầm 2 tay** ⨯ **(Cầm trái + Cầm phải)** — chỉ chọn một trong hai kiểu.

> Vi phạm các luật này sẽ tạo ra bộ "điểm ảo" mà game **không cho mặc** — engine đã chặn bằng hàm `applyCandidate()`.
