# SAURER EasySpin — Web Tĩnh Tái Tạo HMI & Bảng Đối Chiếu Ảnh Gốc

Tài liệu này hiển thị **20 màn hình đối chiếu theo bố cục xếp dọc toàn chiều rộng** — **trên là mẫu gốc** (ảnh chụp từ máy thật `assets/refs/*.jpg`), **dưới là bản tái tạo** (ảnh chụp web tĩnh chuẩn `1024 × 768` `assets/rendered/*.png`), kèm ảnh mẫu màn hình **`Chưa có nội dung gốc`** để bạn tự xem và đánh giá chi tiết nhất.

---

## 1. Cách mở và sử dụng web tĩnh (100% Offline)

- Mở trực tiếp file **[index.html](index.html)** bằng Chrome / Edge / Firefox (không cần server, không cần internet, không dùng `fetch()` / ES module / CDN ngoài).
- Mặc định vào thẳng màn hình **`S2` (`Spinning > Parameters > Speed Curve`)** trong khung công nghiệp chuẩn `1024 × 768` tự co giãn theo cửa sổ.
- **Các nút thao tác nhanh trên web:**
  - Nút **`⚙ Công cụ HMI`** (thu gọn góc trên phải): chuyển nhanh 20 màn hình, bật **Đối chiếu ảnh gốc** (`Song song` hoặc `Lồng mờ` chỉnh độ mờ), đổi hồ sơ máy (`Hợp nhất` / `Máy 01` / `Máy 15`), bật đồng hồ thật, xuất JSON, khôi phục thông số gốc.
  - Nút tròn **`🔑`** trên thanh sub-bar: chuyển quyền **`TN`** ↔ **`Inbetriebnahme`** (để mở tab **`Teaching`** ở `Doffer`).
  - Nút tròn **`?`** trên thanh sub-bar: bật/tắt **chế độ giải thích Tiếng Việt** khi rê chuột vào từng ô thông số.
  - Mọi ô số không bị khóa đều mở **Bàn phím số cảm ứng ảo (Numpad)** và cập nhật lại biểu đồ SVG tức thì.

---

## 2. Đối chiếu trực quan 20 màn hình (Trên: Mẫu gốc — Dưới: Tái tạo)

### Cụm A — `Spinning > Parameters` (10 màn hình từ `May 01`)

#### `S1` — `Initial Spinning` *(Khởi động kéo sợi)*
13 thông số hai bên + 2 biểu đồ SVG liên kết (`Ring rail position [mm]` & `Spind. speed [rpm]`) có đường gióng; chỉnh số tự vẽ lại đường cong.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S1](assets/refs/S1.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S1](assets/rendered/S1.png)

---

#### `S2` — `Speed Curve` *(Biểu đồ tốc độ cọc)*
Bảng 6 bước (`Step 1–10`) + mặt cắt búp sợi + đồ thị tốc độ xanh lá; tự tính lại `Ø Speed = 95.13% <=> 17599` *(khớp sát `95.12% <=> 17598` trên ảnh gốc)*.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S2](assets/refs/S2.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S2](assets/rendered/S2.png)

---

#### `S3` — `Double Stroke Parameters` *(Hành trình kép tạo dáng ống)*
7 thông số (`Tube taper 1:99`, `Stroke height 48 mm`, `Displacement 0.370 mm`, `Winding length 8.0 m`, `1:1.0`...) + biểu đồ tam giác đỏ tương tác.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S3](assets/refs/S3.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S3](assets/rendered/S3.png)

---

#### `S4` — `Layer Control Parameters` *(Điều khiển tốc độ theo lớp)*
5 thông số trái + vùng chuyển mạch `Switching points` (`Off 125 mm`, `On 80 mm`, `Status Off`) + đồ thị kép & 4 đường gióng chấm xanh.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S4](assets/refs/S4.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S4](assets/rendered/S4.png)

---

#### `S5` — `Cop base & OptiStart` *(Tạo đế ống sợi & Khởi động mềm)*
2 khối `Cop base` (`55%`, `On`) và `OptiStart` (`150 min`, `80%`, `Off`) kèm thanh tiến trình và biểu đồ minh họa vector.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S5](assets/refs/S5.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S5](assets/rendered/S5.png)

---

#### `S6` — `Final Spinning` *(Kết thúc kéo sợi & Đầy ống)*
12 thông số + búp sợi + 2 biểu đồ `Ring rail 0–180 mm` xuống `-8 mm` & `Delivery 0–9 m/min` mốc `5810 rpm`; bật/tắt `Tip winding` tự mở/khóa 2 ô `3.5` và `6 mm`.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S6](assets/refs/S6.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S6](assets/rendered/S6.png)

---

#### `S7` — `Draft / Twist & Spindle Drive` *(Bộ kéo dài, độ săn & Biến tần cọc)*
Sơ đồ 3 suốt kéo dài, hàng cọc, cụm bánh răng, **bảng bánh răng đầy đủ `37` (`35–40`) và `47` (`44–52`)** bấm chọn trực tiếp, và đồ thị hình thang biến tần cọc.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S7](assets/refs/S7.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S7](assets/rendered/S7.png)

---

#### `S8` — `OptiSuction` *(Hệ thống hút mối đứt)*
4 thanh tiến trình (`41.34%` đỏ, `68.27%` xanh, `110.39 Hz`, `110.43 Hz`), sơ đồ ống hút xanh lá isometric, 5 ô cài đặt bên phải.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S8](assets/refs/S8.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S8](assets/rendered/S8.png)

---

#### `S9` — `Traveling Cleaner` *(Rô-bốt quạt vệ sinh di động)*
5 icon vector điều kiện an toàn tích xanh (`Traveling cleaner free`), sơ đồ máy 3D isometric + ống xanh/xanh lá, `5.0 s`, và 3 thông số cảm biến (`125 / 89 / 12 mm`).

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S9](assets/refs/S9.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S9](assets/rendered/S9.png)

---

#### `S10` — `Clamping Spindle - ZUW` *(Cọc kẹp sợi không quấn chân)*
Ảnh thật cụm cọc kẹp ZUW được cắt thẳng gọn (`assets/zuw-spindle.jpg`) + 4 ô thông số (`5800 rpm`, `1`, `5.0 s`, `6000 rpm`).

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc S10](assets/refs/S10.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo S10](assets/rendered/S10.png)

---

### Cụm B — `Doffer` (7 màn hình từ `Máy 15`)

#### `D1` — `Doffer > Operation` *(Vận hành giàn đổ sợi tự động)*
Thanh tiến trình vàng `Step 30`, `Doff. counter: 8405`, nút bật/tắt `Process interruption` & `Doffing monitoring`, cánh tay gắp + búp sợi vector.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D1](assets/refs/D1.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D1](assets/rendered/D1.png)

---

#### `D2` — `Doffer > Parameters > Stops during doffing` *(Điểm dừng chu trình)*
Thanh timeline 2 tầng chuẩn (`1, 2, 7, 13, 14, 18, 26, 28`) + 8 hình minh họa quy trình vector (3 trái, 5 dưới) + ô `Free stop`.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D2](assets/refs/D2.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D2](assets/rendered/D2.png)

---

#### `D3` — `Doffer > Parameters > Timers & Voltage` *(Thời gian & Điện áp)*
4 cột thông số có icon cơ khí riêng (`5.0 s`, `0.3 s`, `28.0 V`, `1800 s`).

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D3](assets/refs/D3.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D3](assets/rendered/D3.png)

---

#### `D4` — `Doffer > Service > Manual 1` *(Điều khiển thủ công giàn đổ sợi)*
Nút nâng/hạ & xoay ra/vào có LED xanh/đỏ, thước đo dọc có vạch xanh di chuyển, 2 nút áp suất `bar`, cảm biến quang & đèn test.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D4](assets/refs/D4.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D4](assets/rendered/D4.png)

---

#### `D5` — `Doffer > Service > Manual 2` *(Điều khiển thủ công băng tải/ống)*
4 cột thao tác gắp/thả ống giữa thanh kẹp và chốt băng tải kèm LED đổi trạng thái khi bấm.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D5](assets/refs/D5.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D5](assets/rendered/D5.png)

---

#### `D6` — `Doffer > Service > Step List (Trang 4/4: Bước 29–38)`
Đủ 10 bước `29–38` + bảng cảm biến `Details` (có cặp LED đôi ở 2 dòng `Doff. bars swiveled in/out`). Trang `1/4–3/4` hiển thị **`Chưa có nội dung gốc`**.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D6](assets/refs/D6.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D6](assets/rendered/D6.png)

---

#### `D7` — `Doffer > Teaching` *(Dạy vị trí giàn đổ sợi)*
Nút Verify / Save-Copy, cụm tay gắp & áp suất `bar`, sơ đồ cột chiều cao 8 màu & cột phải 7 checkbox màu + nút cuộn `▲/▼`.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc D7](assets/refs/D7.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo D7](assets/rendered/D7.png)

---

### Cụm C — `Conveyor` (2 màn hình từ `Máy 15`)

#### `C1` — `Conveyor > Operation` *(Vận hành băng tải ống BobbinTray)*
Tiến trình `Step 30`, `Doff. counter: 8405`, sơ đồ băng tải vòng kín (`434`), nút cờ lê xanh & phễu/xe chứa búp (`0`).

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc C1](assets/refs/C1.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo C1](assets/rendered/C1.png)

---

#### `C2` — `Conveyor > Parameters` *(Thông số thời gian băng tải & cấp ống)*
Đủ 10 thông số (`300.0 s`, `0.6 s`, `2.0 s`, `2.0 s`, `5.0 s`, `0.6 s`, `0`, `0.6 s`, `0.6 s`, `On`) đi kèm 10 icon vector chuẩn EasySpin.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc C2](assets/refs/C2.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo C2](assets/rendered/C2.png)

---

### Cụm D — `Machine` (1 màn hình từ `Máy 15`)

#### `M1` — `Machine > Settings > System` *(Cài đặt hệ thống & Đơn vị đo)*
Right sidebar 7 mục (`User` & `History` làm mờ đúng ảnh gốc), cờ Vương quốc Anh vector ở `Language`, icon lịch-đồng hồ ở `Date and time`, và các ô `Units` bị khóa mờ.

**Mẫu gốc (Ảnh chụp máy thật):**

![Mẫu gốc M1](assets/refs/M1.jpg)

**Tái tạo (Web tĩnh 1024×768):**

![Tái tạo M1](assets/rendered/M1.png)

---

## 3. Các trang / tab hiển thị `Chưa có nội dung gốc`

Tất cả các mục chưa có trong bộ 21 ảnh chụp gốc đều giữ nguyên đúng vị trí trên thanh điều hướng và hiển thị màn hình thông báo thống nhất **`Chưa có nội dung gốc`**:

![Mẫu màn hình Chưa có nội dung gốc](assets/rendered/PH.png)

Danh sách đầy đủ:
- `Machine > Overview`
- `Machine > Article`
- `Machine > Service`
- `Machine > Settings > Stoppage / User / Configuration / Shift / Machine counter / History`
- `Spinning > Operation`
- `Spinning > Service`
- `Spinning > Parameters > Icon 1 (Spindle / Traveler)`
- `Spinning > Parameters > Winding > Sub-tab 5`
- `Doffer > Service > Step List` — **Trang `1/4`, `2/4`, `3/4` (Bước `1–28`)**
- `Conveyor > Service`
- `Statistics`
- `Alarms`

---

## 4. Checklist tự đánh giá

- [ ] Tổng thể màu sắc, thanh đỏ `EasySpin`, 6 icon chính, thanh pill 3D, 3 nút tròn phải và logo `SAURER.` đạt độ giống mong muốn.
- [ ] Màn `S1–S10` (đặc biệt biểu đồ `S1`, `S2`, `S4`, `S6`, bảng bánh răng `S7`, ảnh `ZUW` ở `S10`) rõ nét và đúng số liệu.
- [ ] Màn `D1–D7` (`D2` timeline + 8 hình minh họa, `D4` cần nâng/hạ, `D6` bước `29–38`, `D7` màu Teaching) khớp bố cục.
- [ ] Màn `C1–C2` (băng tải vòng kín `434` & 10 icon thông số) và `M1` (Settings > System) sắc nét, không lỗi chữ.
- [ ] Các trang thiếu dữ liệu đều ghi rõ **`Chưa có nội dung gốc`**.
- [ ] Ghi chú màn hình cần chụp bổ sung hoặc tinh chỉnh thêm: `........................................`
