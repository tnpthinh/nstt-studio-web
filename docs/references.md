# Nguồn Tham Khảo & Đối Chiếu Chuẩn Game — NSTT Studio Web

Tài liệu tổng hợp các trang web, wiki và kho dữ liệu mở uy tín nhất (VN · EN · CN) để đối chiếu điểm số, trọng số ải, tag, tên/mô tả món đồ, kỹ năng Hồn Đom Đóm và thiết kế tính năng cho **Ngôi Sao Thời Trang (Miracle Nikki / Love Nikki)**.

---

## 1. Server Việt Nam (NSTT 360mobi)
1. **Annie Nikki (`https://annie-nikki.homes`)**
   - **Dùng để đối chiếu**: Tên chính thức 3 server (`server=vn`, `server=gl`, `server=cn`), **Chữ mô tả trong game**, **44 Tag chuẩn VN/EN/CN** (`/api/tags`), **2.136 Bộ Trang Phục (Suits)** (`/api/suits`), ảnh icon & full HD (`hoaithaoo.github.io/annie-nikki.homes-items`), trọng số ải VN & CN (`/api/stages`).
   - **Lưu ý khi dùng**: Không hỗ trợ CORS trực tiếp từ trình duyệt → cần tải trước qua Node vào `data/*.json`. Một số ải cốt truyện cũ (`sumW < 25`), `15-9` (`×10`) và Đấu Hội (`max=100`) cần chuẩn hóa trọng số trước khi chấm.
2. **Wikia Ngôi Sao Thời Trang VN (`https://ngoi-sao-thoi-trang-nikki-up2u3.fandom.com`)**
   - **Dùng để đối chiếu**: Cốt truyện, tên nhân vật, tên bộ sự kiện, danh sách chương VN.

---

## 2. Server Quốc Tế / Anh (Love Nikki-Dress UP Queen)
3. **Nikki Calc (`https://nikkicalc.com` · GitHub: `nikki-calc/nikki-calc-project`)**
   - **Dùng để đối chiếu**: Công thức chấm điểm thực tế, chênh lệch `+ / -` điểm ròng (`netDelta`) theo phạt phụ kiện, tối ưu kỹ năng `Mi Gió + Mỉm Cười`, nhập file `.wbak` / `clothes_date`, giao diện 5 thanh trượt tự nhập 2 chiều.
4. **Nikki's Info (`https://ln.nikkis.info`)** *(lịch sử / chuẩn cộng đồng)*
   - **Học hỏi tính năng**: Khái niệm **Top-Scoring** (mỗi món đứng Top 1/Top 3 ở bao nhiêu ải), **Top 20 mỗi ô**, định dạng backup `.wbak`.
5. **Love Nikki Fandom Wiki (`https://lovenikki.fandom.com`)**
   - **Dùng để đối chiếu**: Tên tiếng Anh chuẩn, mô tả trong game, điều kiện vượt ải đặc biệt (vd `15-9 Đấu Với Nidhogg` cần *Dawnblade* + *Path of Glory*), danh sách F-Trap (ải bị phạt điểm F nếu mặc sai đồ), lịch sự kiện & chi phí Kim Cương.

---

## 3. Server Trung Quốc (奇迹暖暖 — Gốc, đi trước 1–2 năm)
6. **BiliBili Wiki 奇迹暖暖 (`https://wiki.biligame.com/qjnn/`)**
   - **Dùng để đối chiếu**: Kho đồ đầy đủ nhất bản gốc, công thức chế tác/tiến hóa, nguyên liệu, thuộc tính ẩn & tag gốc tiếng Trung, hướng dẫn vượt ải S chuẩn xác.
7. **傲娇攻略组 (Aojiao Strategy Group — 配装器 & 顶配分析)**
   - **Học hỏi tính năng**: Phân tích **顶配 (Top-Scoring)** chuyên sâu theo từng chế độ (Khu Thi Đấu, Hội Stylist, Đấu Hội), máy tính tích Kim Cương & Thể Lực sự kiện.
8. **Nikki Calculator Open Data (`https://github.com/larissa2022/nikki-calculator`)**
   - **Dùng để đối chiếu**: `src/assets/wardrobe_lite.json` — **30.519 điểm thô thật từng món** (`real_scores.json`), **14.868 món có tag gốc**, và **164/164 kỹ năng cộng điểm riêng của Hồn Đom Đóm** (`A0001..A0192` → `880001..880192`).

---

## 4. Quy Tắc Đối Chiếu Bắt Buộc Khi Nâng Cấp
- **Điểm số**: Luôn kiểm chứng bằng ảnh chụp thật trong game (`VN_SCORE_SCALE = 0.10`, phạt phụ kiện sàn `0.40` từ món 16 trở đi, Hồn Đom Đóm là ô chính `isCore: true`, Dáng ĐB chỉ bỏ ô `Da`).
- **Tag**: Dùng đủ **44/44 tag chính thức** từ `annie-nikki.homes/api/tags?server=vn|cn|gl` khớp 100% với `real_scores.json`.
- **Trọng số ải**: Kiểm tra ngoại lệ `sumW < 25` hoặc `sumW > 250` sau mỗi lần cập nhật dữ liệu ải.
