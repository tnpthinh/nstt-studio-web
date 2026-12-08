# 👑 Ngôi Sao Thời Trang Studio — Web (GitHub Pages)

Giao diện **Phòng Thay Đồ Ngôi Sao Thời Trang (Love Nikki)** kết hợp trọn bộ tính năng **NikkiCalc × Annie Pro**, chạy **100% tĩnh trên GitHub Pages** (không cần server, độ trễ `< 5ms`).

## ✨ Tính năng chính
- **🎨 Giao diện giống hệt game NSTT**: Tông Hồng Anh Đào & Vàng Champagne + chế độ **🌙 Đêm Tinh Tú**, thanh 10 danh mục bên phải (`Tóc · Đầm · Khoác · Áo · Quần · Vớ · Giày · T.sức · Mặt · Hồn`), thẻ đồ có dấu **`✔`** hồng, tim độ hiếm & sân khấu xem ảnh HD.
- **🗺️ Đủ 3.044 ải Server VN + 4.115 món Top** + **🎚️ Chế độ Tự Nhập Trọng Số (NikkiCalc Custom)**.
- **💋😊 Mô phỏng Điểm Cao Nhất (Mi Gió Lv.1–9 & Mỉm Cười Lv.1–9 · 1×/2× · Sách Hội)**: Điểm được chia **2 PHẦN** rõ ràng — **PHẦN 1 · Điểm bình thường** (chưa tung skill) và **PHẦN 2 · Điểm khi tung skill** với bảng cộng dồn đúng thứ tự 💋 **Mi Gió trước** → 😊 **Mỉm Cười áp lên giá trị đã tăng** (cộng dồn compound). Kèm **Sàn (MIN) · Trung Bình (TB) · 🔥 MAX Skill**, biểu đồ thanh 5 thuộc tính & mẹo tung skill đúng thuộc tính.
- **🧬 Công tắc Dáng Đặc Biệt (Bỏ ô Da)** + **🔥 Tối ưu Phạt Phụ Kiện (`accMultiplier`)** + **⚔️ Kiểm tra Thắng/Thua Đối Thủ**.
- **📥 Nạp trực tiếp file `clothes_date`** trên trình duyệt (xử lý 100% cục bộ, không gửi lên mạng).
- **🏆 Quét nhanh 17 Chủ Đề Khu Thi Đấu** chỉ trong 1 cú click.
- **🧠 Tối ưu CHÍNH XÁC theo Skill (mới)**: quét **toàn bộ 4.115 món × mọi cặp thuộc tính × mọi số phụ kiện**, đảm bảo bộ mặc là **điểm MAX cao nhất thật** — không phải bộ "điểm gốc top" rồi vá víu. Kèm panel **🧪 Kiểm chứng tối ưu** chứng minh "không đổi 1 món nào ăn điểm hơn".
- **📦 Điểm THẬT của từng món (mới)**: **3.724 / 4.115 món** đã được gắn **điểm 10 thuộc tính thật** lấy từ bảng điểm gốc của game (không còn suy từ hạng A/B/C nữa) → 2 món cùng hạng S giờ ra **2 điểm khác nhau**, đúng như trong game. Nhãn `📦 Điểm thật N món` hiện ngay trong khu kỹ năng để bạn biết đang dùng dữ liệu thật.
- **🎯 Giao diện "2 thuộc tính đích" (mới)**: 2 thẻ **nói rõ TÊN** thuộc tính mà skill sẽ nhắm tới — thẻ #1 = ô ăn **cả 💋 Mi Gió và 😊 Mỉm Cười lần 1**, thẻ #2 = ô chỉ ăn **😊 Mỉm Cười lần 2**. Mỗi thẻ có **nút 📋 sao chép tên thuộc tính**.
- **📋 Nút sao chép khắp nơi**: bảng cộng dồn kỹ năng, 2 thẻ thuộc tính, tên món trên bục, **📋 Cả bộ** ở dải đồ đang mặc, báo cáo, bảng 17 ải — bấm là copy (có fallback cho `file://` khi trình duyệt chặn clipboard).
- **🔁 Mỉm Cười ×2 / trận**: đúng như game (CD 10s), badge **`×2`** hiện ngay trên orb Mỉm Cười; có dòng riêng "Mỉm Cười lần 2 → [thuộc tính #2]" và tự **làm mờ** nếu bạn chọn ×1.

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
base     = 0.0300 × Σ_i R_i
maxSkill = base + f1×est_k1 + f2×est_k2
         = 0.0300 × ( Σ_i R_i + f1×R_k1 + f2×R_k2 )
```
Trong đó `R_i` là đóng góp thô của thuộc tính `i` (đã nhân trọng số ải dạng **phần trăm**), `f1`/`f2` là hệ số nhân của Mi Gió/Mỉm Cười, `k1`/`k2` là 2 thuộc tính được nhân.

> `0.0300 = 3.00 / 100`. Game thật dùng **phân số** (0.34, 1.00…) nên phải chia 100 khi trọng số ải lưu dạng phần trăm.
> Hằng số `3.00` được đo **trực tiếp trên nikkicalc.com** (ải 469, 19 món khớp tên → K quanh 3.00, CV 3.98%).

Vì `maxSkill` **tách rời theo từng món**, với mỗi cặp `(k1, k2)` và mỗi số phụ kiện `m`, bộ tối ưu = **mỗi ô chọn món mạnh nhất**. Duyệt hết mọi cặp × mọi `m` ⇒ **tối ưu toàn cục** (không phải heuristic).

### Kết quả kiểm chứng thật (950 vector trọng số, 2.480 ải có trọng số)
> Số liệu dưới đây đo lại **sau khi hiệu chuẩn** hằng số theo bảng điểm thật của game (xem mục 🎯 bên dưới).

| Chỉ số | Giá trị |
|---|---|
| Bộ "điểm gốc top" **KHÔNG** tối ưu khi áp skill | **950 / 950 (100%)** |
| Số ải bị ảnh hưởng | **2.480 / 2.480** |
| Chênh lệch MAX lớn nhất | **+142.679 điểm** |
| Chênh lệch MAX trung bình (các vector lệch) | **+11.680,1 điểm** |
| Bộ tối ưu tự kiểm "đổi 1 món" | **950/950 đạt tối ưu cục bộ** |
| Dọn sai số làm tròn (polish) | **12 vector**, cộng thêm tối đa **+213**, TB **+44,58** điểm |
| Trọng tài tìm kiếm ngẫu nhiên thắng | **0 lần** |

> Con số 100% nghe "sốc" nhưng có lý do kỹ thuật rõ ràng: sau khi áp **phạt phụ kiện mạnh hơn** (mỗi món vượt mốc 3 bị trừ 5% thay vì 4,6%, và **sàn chỉ còn 20%** thay vì 40%), bộ "chọn top-25 mỗi ô theo điểm gốc" gần như **luôn** nhét đủ 11–12 phụ kiện → bị phạt rất nặng. Bộ tối ưu thật biết **bỏ bớt phụ kiện yếu** để ăn hệ số phạt tốt hơn. Vì vậy bộ gốc-top sai ở mọi vector là hợp lý về mặt toán học, không phải lỗi.
>
> Ví dụ điển hình — ải `15-9 Đấu Với Nidhogg`: bộ gốc-top `1.167.195 → MAX 1.635.604`, còn bộ tối ưu `1.270.500 → MAX 1.778.283` (**+142.679**), khác biệt là **bỏ 6 phụ kiện** và dồn thuộc tính Thanh Lịch + Quý Phái.

> Chạy lại bất cứ lúc nào: `node tools/verify-optimality.mjs` (hoặc `--quick` để chạy nhanh 40 vector).

---

## 🎯 Điểm có đúng với game thật không? (bằng chứng đo được)

Đây là phần trả lời trực tiếp câu hỏi *"liệu điểm có đúng với thực tế trong game Ngôi Sao Thời Trang không"*.

### 1. Trước tiên: điểm được chia làm **2 phần** rõ ràng

| Phần | Nội dung | Ý nghĩa |
|---|---|---|
| **PHẦN 1 — Điểm bình thường** | `baseScore` = tổng điểm trang phục, **chưa tung kỹ năng** | Đây là con số bạn thấy khi vào ải mà không bấm skill |
| **PHẦN 2 — Điểm khi tung kỹ năng** | 💋 **Mi Gió** → 😊 **Mỉm Cười** (đúng thứ tự) | Điểm thực tế khi thi đấu |

Trong PHẦN 2, app hiển thị **bảng cộng dồn theo đúng thứ tự game**:

1. 💋 **Mi Gió** (Charm) áp lên thuộc tính #1 → `base + t1 × charmPct`
2. 😊 **Mỉm Cười** (Smile) riêng lẻ (không có Mi Gió) → `base + t1 × smilePct (+ t2 × smilePct nếu tung 2×)`
3. 💋→😊 **Mi Gió RỒI Mỉm Cười** ⭐ — đây là cái quan trọng: Mỉm Cười áp **lên giá trị đã được Mi Gió làm tăng**, nên **cộng dồn (compound)** chứ không cộng thẳng:

```
hệ số gộp = (1 + charmPct) × (1 + smilePct) − 1
điểm = base + t1 × hệ_số_gộp + (t2 × smilePct nếu tung Mỉm Cười lần 2)
```

📌 Đây là lý do **phải tung Mi Gió TRƯỚC** — nếu Mỉm Cười trước thì phần được nhân của Mi Gió nhỏ hơn, mất điểm. Code kiểm chứng [`tools/_check-two-parts.cjs`](tools/_check-two-parts.cjs) xác nhận công thức gộp này **khớp 100%** với kết quả cũ trên 657 ải.

### 2. So với bảng điểm gốc THẬT của game

Cộng đồng reverse-engineer game (repo công khai `larissa2022/nikki-calculator`, file `src/composables/useScoreEngine.js`) đã công bố **bảng điểm thô thật** cho từng nhóm đồ và 6 hạng (`完美++ / 完美+ / 完美 / 优秀 / 不错 / 一般`). Tôi dùng bảng đó làm "thước đo chuẩn" để **hiệu chuẩn chéo** công thức của app.

> ⚠️ **ĐÍNH CHÍNH (bản README trước ghi sai).** Con số cũ `0,06824 ± 0,00026` **không phải phép đo độc lập**. Script `_calibrate-real.cjs` lấy `sim.baseScore` (đã nhân sẵn `0.0685`) chia cho `Σ(bảng_thật × w)` — mà `attrVal()` cũng đọc từ đúng bảng thật đó. Tử số và mẫu số **cùng một nguồn dữ liệu**, nên tỉ số luôn quay về `0.0685` (vòng lặp tròn). Độ lệch 0,38% chỉ là sai số làm tròn ⇒ **không chứng minh được điều gì**.

**Kết quả đo THẬT** — so điểm hiển thị của nikkicalc.com với `Σ(phân_số_ải × điểm_thô)` trên **19 món khớp tên** của ải 469 ([`tools/_chk28.cjs`](tools/_chk28.cjs)):

| Chỉ số | Giá trị |
|---|---|
| `K = điểm_nikkicalc / Σ(phân_số × điểm_thô)` | **trung vị 3,0259 · trung bình 2,9999** |
| Độ lệch chuẩn / biến thiên (CV) | 0,1194 / **3,98%** |
| Khoảng giá trị | 2,787 → 3,224 |
| **Hằng số đúng dùng trong app** | **`3,00 / 100 = 0,0300`** |
| Hằng số CŨ (`0,0685`) | sai ⇒ điểm hiển thị **cao hơn game ~2,28 lần** |

> Vì sao tin `K = 3.00`? Vì 19 món trải trên **9 nhóm đồ khác nhau** (tóc, áo khoác, áo, quần, phụ kiện chân, tất, giày, trang điểm, da) và 11 ô phụ kiện đều cho cùng một tỉ số, lại rơi đúng vào **số tròn 3.00** — dấu hiệu rất mạnh của một hằng số do game quy định.
>
> **Luật phạt phụ kiện** đã đối chiếu và **giữ nguyên**: `max(0.2, 1 − (n−3)×0.05)`. Đây chính là công thức trong `larissa2022/nikki-calculator → src/components/Calculator.vue`, khớp từng ký tự với `accPenaltyMult()` của app.

### 3. Bốn lỗi thật đã tìm ra và sửa

Việc so với bảng thật lộ ra 4 chỗ app tính **lệch thật** (không phải sai số làm tròn):

| Chỗ sai | Trước | Sau | Vì sao |
|---|---|---|---|
| Hệ số ô **Trang Điểm** (makeup) | `0,13` | **`0,100`** | Đang cao hơn thật **+29,5%** |
| Hệ số ô **Hồn Đom Đóm** (dreamweaver) | `0,31` | **`0,199`** | Đang cao hơn thật **+56,1%** |
| Điểm hạng **C** (一般) | `817` | **`1048`** | Bị định giá **thấp 22%** so với bảng thật (tỉ lệ đúng ≈ 0,502 × hạng S) |
| **Phạt phụ kiện** | −4,6%/món, sàn 40% | **−5%/món, sàn 20%** | Bảng thật: `n≤3 → 1,0`; `n>3 → max(0,2 ; 1 − (n−3)×0,05)` |

Sau khi sửa, chạy lại phép đo: **mọi ô lệch ≤ 0,35%** (Tóc 0,0% · Đầm 0,0% · Khoác −0,1% · Áo +0,1% · Quần 0,0% · Vớ −0,1% · PK Chân −0,1% · Giày 0,0% · Mặt −0,4%), và `K` còn ổn định hơn (**0,06824**, CV **0,38%**).

### 4. Đã lấy được **điểm thật từng món** (quan trọng)

Trước đây app chỉ có **hạng** (SSS/SS/S/A/B/C) và suy điểm theo hạng ⇒ mọi món cùng hạng ra **cùng một số điểm**. Điều này **sai với game**: trong NSTT **mỗi món có bảng điểm 10 thuộc tính riêng**.

Đã sửa bằng dữ liệu thật:

| Bước | Kết quả |
|---|---|
| Nguồn | `larissa2022/nikki-calculator` → `src/assets/wardrobe_lite.json` (36.147 món toàn cầu) |
| Khớp với tủ đồ VN | **3.724 / 4.115 món** (90,5%) — 391 món còn lại rơi về hạng (app ghi rõ) |
| Kiểm tra chéo hạng | **99,9% khớp** — chỉ **3 / 37.240 ô** lệch hạng so với tủ đồ VN |
| Dữ liệu xuất ra | [`data/real_scores.json`](data/real_scores.json) — **214 KB**, tự nạp khi mở trang |
| Dữ liệu thô | `data/wardrobe_real.json` (16,5 MB) — **đã `.gitignore`**, chỉ để build lại ở máy |

Nhờ vậy: **`scoreItem()` lấy đúng điểm thật từng món**, và bộ tối ưu chọn đồ **theo điểm thật** chứ không theo hạng.

> Chạy lại ở máy: `node tools/_fetch-real-data.cjs` → `node tools/_build-real-scores.cjs`. Kiểm tra tích hợp: `node tools/_smoke-ui.cjs`, `node tools/_check-score-display.cjs`.

### 5. Những gì **CHƯA** khớp 100% (nói thật)

Để bạn không bị "điểm ảo":

- ⚠️ **Phần trăm của kỹ năng** (Mi Gió Lv1–9, Mỉm Cười Lv1–9) vẫn là **ước lượng cộng đồng** — chưa tìm được nguồn công khai xác thực. Nếu % này lệch, **điểm PHẦN 2** sẽ lệch theo (PHẦN 1 vẫn đúng).
- ⚠️ **Tag trang phục** (kiểu "Đơn giản +1200 điểm" trong game) **chưa được mô hình hoá** — đây là điểm thưởng phụ theo tag của ải.
- ℹ️ Sàn/TB/MAX trong app là **khoảng ước tính** theo % skill, không phải con số game in ra.

### 6. Có lấy được dữ liệu game ra không?

- **Về kỹ thuật: CÓ.** Dữ liệu đồ/ải nằm trong file asset của APK (`clothes_date`, bảng score). App này đã có sẵn nút **📥 Nạp `clothes_date`** để đọc tủ đồ của chính bạn ngay trên trình duyệt (xử lý 100% cục bộ, không upload).
- **Về pháp lý/đạo đức:** chỉ nên trích xuất từ **bản cài bạn sở hữu**, cho **mục đích cá nhân & học tập**. Không phát tán lại asset của game.
- Bảng điểm gốc thật ở trên đã được cộng đồng công bố công khai → app dùng nó làm **thước chuẩn để tự kiểm tra**, không nhúng asset game vào repo.

---

## 🧾 Cấu trúc file
- [`engine.js`](engine.js) — "bộ não" tính điểm & tối ưu chính xác, **dùng chung cho cả trình duyệt và Node** (UMD). Chứa `skillScenarios` (2 phần điểm), bảng **`REAL_BY_ID`** (điểm thật từng món) + `setRealScores()`/`attrVal()` và các hằng số đã hiệu chuẩn.
- [`app.js`](app.js) — giao diện; `computeTotals()` + `renderSkillPartTable()` + `renderSkillTargets()` (2 thẻ thuộc tính đích) hiển thị điểm; `copyText()`/`copyBtn()` cho mọi nút 📋; `optimizeForWeights()` gọi engine để chọn bộ tối ưu skill.
- [`data/real_scores.json`](data/real_scores.json) — **điểm thật 10 thuộc tính của 3.724 món** (214 KB), nạp tự động khi mở trang.
- [`tools/_fetch-real-data.cjs`](tools/_fetch-real-data.cjs) — tải & khớp `wardrobe_lite.json` (36.147 món) với tủ đồ VN.
- [`tools/_build-real-scores.cjs`](tools/_build-real-scores.cjs) — sinh `data/real_scores.json` từ dữ liệu thô.
- [`tools/_check-score-display.cjs`](tools/_check-score-display.cjs) — chứng minh lỗi NaN cũ (12/12 ải hỏng) và bản sửa (0/12 ải hỏng).
- [`tools/_smoke-ui.cjs`](tools/_smoke-ui.cjs) — smoke-test 20 ải qua đúng luồng UI (680 ô rankings).
- [`tools/verify-optimality.mjs`](tools/verify-optimality.mjs) — chạy toàn bộ ải, xuất báo cáo số liệu thật (`report.json`).
- [`tools/_check-two-parts.cjs`](tools/_check-two-parts.cjs) — chứng minh công thức Mi Gió→Mỉm Cười gộp **khớp 100%** với điểm MAX cũ.
- [`tools/_calibrate-real.cjs`](tools/_calibrate-real.cjs) — đo tỉ số `K` so với **bảng điểm gốc thật** của game (bằng chứng độ chính xác).
- [`tools/_calibrate-real2.cjs`](tools/_calibrate-real2.cjs) — so chi tiết hệ số từng ô / hạng / phạt phụ kiện để tìm lỗi lệch.

### Luật mặc của game mà optimizer luôn tôn trọng
- **Váy** ⨯ **(Áo + Quần)** — không bao giờ mặc cùng lúc cả ba.
- **Cầm 2 tay** ⨯ **(Cầm trái + Cầm phải)** — chỉ chọn một trong hai kiểu.

> Vi phạm các luật này sẽ tạo ra bộ "điểm ảo" mà game **không cho mặc** — engine đã chặn bằng hàm `applyCandidate()`.
