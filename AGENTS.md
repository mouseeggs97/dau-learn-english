# AGENTS.md — Hướng dẫn cho AI Agent tiếp theo (`dau-learning-english`)

Tài liệu này ghi lại **toàn bộ quyết định sản phẩm, sư phạm Montessori, UI/UX, kỹ thuật và việc cần làm tiếp** để các agent sau không phải đoán mò ý tưởng của bố mẹ và bé Đậu.

---

## 1. Bối cảnh & Mục tiêu
- **Tên app:** Little Words — Montessori English (`dau-learning-english`)
- **Người dùng chính:** Bé **3–5 tuổi** (nói sõi tiếng Việt, chưa đọc chữ, bắt đầu từ **số 0 tiếng Anh**, rất hay hỏi *"Cái gì đây? / Sao lại thế?"*).
- **Người đồng hành:** Bố/mẹ (không quá giỏi tiếng Anh, ngồi chơi cùng bé 4–10 phút/ngày trên máy tính bảng).
- **Nền tảng:** Web App / **PWA** (React + TypeScript + Vite), mở trên Safari (iPad) / Chrome (Android Tablet), *Thêm vào màn hình chính*.
- **Thư mục dự án chính:** `C:\Users\HSD\Documents\dau-learning-english`

---

## 2. Quyết định sư phạm & nội dung ĐÃ CHỐT (Không tự ý thay đổi)

1. **Không dùng 3 nút trừu tượng `What? / Do! / Why?`:**
   - Bé 3 tuổi chỉ có phản xạ chạm thẳng vào bức ảnh mình thích.
2. **Cơ chế `Tap to Grow` (2 nhịp chạm trực tiếp trên ảnh):**
   - **Nhịp 1 (`tap1`):** `1–2 từ` lõi ngắn, dễ nhại, lặp lại xuyên chủ đề (`Cat`, `Sleep`, `Drink milk`, `Wash hands`).
   - **Nhịp 2 (`tap2`):** Câu ngắn tự nhiên **tối đa 2–4 từ** (`Look, a cat!`, `The cat is sleeping.`, `I'm washing hands.`, `I'm eating an apple.`, `Build a tower!`).
   - **Không** dùng từ tượng thanh đầu câu (`Splash!`, `Crunch!`, `Whee!`, `Shh!`) trong chữ trên màn hình bé — để vào gợi ý tiếng Việt trong `ParentGuideSheet`.
   - **Không** hiện dấu `.` ở cuối câu Nhịp 1 trên giao diện (`activeCaption.replace(/\.$/, '')`).
3. **Lặp động từ "vàng" xuyên suốt 4 chủ đề (16 thẻ):**
   - `Animals`: `Cat`, `Dog`, `Bird`, `Fish`
   - `Eat & Drink`: `Apple`, `Banana`, `Milk`, `Water`
   - `My Home`: `Bed`, `Cup`, `Book`, `Chair`
   - `Let's Play`: `Ball`, `Bike`, `Swing`, `Blocks`
   - Động từ lặp lại: `sleep`, `drink`, `eat`, `wash`, `pour`, `read`, `sit`, `run`, `build`.
4. **Quy tắc tính từ:** **KHÔNG** tự ý thêm mục "Từ hay đi kèm" hay nhét thêm tính từ vào câu Nhịp 2 — bố mẹ đã yêu cầu tạm bỏ phần này để giữ app thật gọn cho bé mới bắt đầu.
5. **Trò chơi nghe–tìm `Show me!`:**
   - 2 ảnh thật/tranh (mặc định) hoặc 3 ảnh (chỉnh trong Góc Bố Mẹ).
   - Tự sửa lỗi dịu dàng (Control of Error): không báo đỏ, không âm thanh sai; ảnh chạm nhầm khẽ lắc ngang 1 nhịp, giọng đọc nhắc lại chậm hơn, ảnh đúng sáng viền xanh lá dịu.

---

## 3. Quy tắc hình ảnh (ĐÃ CHỐT)

- **Ảnh đầu tiên của mỗi thẻ (danh từ / ảnh bìa):** **100% ảnh chụp thật** (lưu cục bộ trong `public/images/`).
- **Toàn bộ ảnh phụ (hành động):** **Tranh minh họa màu nước tả thực Montessori** (tỷ lệ `4:3` ngang).
  - Phong cách đồng bộ: nền giấy kem ấm `#FAF7F2`, ánh sáng tự nhiên dịu, tỷ lệ người/vật tả thực, bé mặc áo xanh lá mầm dịu (như `chair-sit.jpg`, `swing-play.jpg`), **KHÔNG** hoạt hình mắt to dị dạng, **KHÔNG** chữ, **KHÔNG** viền.

### Tiến độ thay ảnh phụ sang tranh màu nước (`7 / 19` đã xong)
- **Đã hoàn thành (7):**
  - `dog-eat.jpg`
  - `dog-run.jpg`
  - `bird-sing.jpg`
  - `fish-swim.jpg`
  - `banana-peel.jpg`
  - `chair-sit.jpg`
  - `swing-play.jpg`
- **Còn lại cần vẽ tiếp (12):**
  1. `cat-sleep.jpg` (mèo mướp cuộn tròn ngủ trên thảm kem)
  2. `cat-drink.jpg` (mèo mướp cúi đầu uống sữa trong bát gốm)
  3. `bird-fly.jpg` (chim cổ cam bay sải cánh trên nền trời xanh kem rất dịu)
  4. `apple-eat.jpg` (bé ~4 tuổi cầm táo đỏ cắn vui vẻ)
  5. `cup-pour.jpg` (bàn tay rót sữa trắng từ bình thủy tinh vào cốc)
  6. `water-drink.jpg` (bé ~4 tuổi uống nước lọc từ cốc thủy tinh trong)
  7. `water-wash.jpg` (đôi bàn tay bé rửa với bọt xà phòng dưới vòi nước)
  8. `bed-sleep.jpg` (bé ~4 tuổi ngủ yên bình trên giường gỗ thấp)
  9. `book-read.jpg` (bố/mẹ ngồi đọc sách tranh cùng bé)
  10. `ball-kick.jpg` (bé ~4 tuổi đá quả bóng trên thảm cỏ xanh nhỏ)
  11. `bike-ride.jpg` (bé ~4 tuổi đội mũ bảo hiểm đi xe thăng bằng gỗ)
  12. `blocks-build.jpg` (bé ~4 tuổi xếp tháp khối gỗ tự nhiên)
  - *Lưu ý kỹ thuật:* Tạo ảnh theo đợt nhỏ **3–4 ảnh/lần** để tránh lỗi `HTTP 503` / `HTTP 429` từ model tạo ảnh.

---

## 4. Quyết định UI/UX & Phát âm (ĐÃ CHỐT)

- **Bảng màu Montessori:**
  - Nền chính: Warm Linen `#FAF7F2`
  - Khung thẻ: `#FFFFFF`, viền gỗ nhạt `#E4DACA`, bóng đổ thấp nhẹ
  - Chữ chính: Warm Charcoal `#3A352F` / `#786F64`
  - 1 màu nhấn duy nhất: Sage Green `#6F9A72`
- **Chữ trên màn hình bé:**
  - `HomeShelf`: Giữ nhãn tiếng Anh ngắn dưới 4 khay ảnh thật (`Animals`, `Eat & Drink`, `My Home`, `Let's Play`).
  - `MomentCardView`: **Mặc định BẬT** dòng chữ tiếng Anh dịu nhẹ dưới ảnh (để bố mẹ không giỏi tiếng Anh tự tin đọc theo con).
- **Gợi ý phát âm (`pronunciationMode`):** 3 chế độ lưu trong `localStorage` (`little-words-settings-v3`):
  1. `vi` (`Dễ đọc`, **mặc định**): viết kiểu Việt có bật nhẹ âm cuối sau dấu gạch nối, vd `(két-t)`, `(phít-sh)`, `(đrinh-k miu-k)`.
  2. `ipa` (`IPA`): phiên âm quốc tế chuẩn, vd `/kæt/`, `/fɪʃ/`, `/drɪŋk mɪlk/`.
  3. `hidden` (`Ẩn âm`): không hiện phiên âm.
  - Chuyển đổi **1 chạm ngay ngoài `MomentCardView`** (nút viên thuốc góc trên phải cạnh biểu tượng con rùa, hoặc chạm thẳng vào dòng phiên âm) **và** cũng có trong `ParentGuideSheet`.
- **Góc Bố Mẹ (`ParentGuideSheet`):**
  - Mở bằng thao tác **chạm giữ 1 giây** vào biểu tượng ổ khóa góc trên phải (có nhãn nhỏ `Giữ 1s`).
  - Hiển thị nghĩa tiếng Việt, cả `IPA` lẫn `Dễ đọc`, gợi ý chơi vận động 5 giây (TPR), gợi ý trả lời *"Sao thế?"* & dùng ngoài đời, cùng 4 cài đặt lưu cục bộ.
- **Audio (`src/services/audio.ts`):**
  - Ưu tiên phát `audioUrl` (file MP3 thu giọng thật nếu có sau này trong `public/audio/`), fallback sang **Web Speech API** (`en-US` / `en-GB`), luôn `cancel()` câu cũ khi bé chạm liên tiếp.

---

## 5. Lưu ý kỹ thuật quan trọng

- **Service Worker (`src/main.tsx`):** **Chỉ** đăng ký `/sw.js` khi `import.meta.env.PROD` là `true`. Ở chế độ dev phải tự `unregister()` Service Worker cũ để tránh lỗi cache stale module (đã từng gây lỗi `onCyclePronunciation is not a function`).
- **Không dùng Tailwind:** Toàn bộ style là CSS thuần sạch sẽ trong `src/index.css`.
- **Kiểm tra trước khi bàn giao:** Luôn chạy `npm run build` (`tsc -b && vite build`) để đảm bảo 0 lỗi TypeScript và bundle sạch.

---

## 6. Lệnh chạy nhanh
```powershell
cd C:\Users\HSD\Documents\dau-learning-english
npm install
npm run dev       # Chạy thử (mở thêm trên tablet qua URL Network)
npm run build     # Kiểm tra TypeScript & build production
npm run preview   # Xem thử bản production
```

## 7. Cấu trúc thư mục chính
- `src/data/topics.ts` — toàn bộ 4 chủ đề, 16 thẻ, câu Nhịp 1/2, `ipa`, `viPronounce`, gợi ý bố mẹ & câu hỏi `Show me!`.
- `src/types.ts` — kiểu dữ liệu TypeScript.
- `src/services/audio.ts` — phát âm thanh (`audioUrl` → Web Speech API) + âm chạm gỗ nhẹ.
- `src/services/storage.ts` — lưu cài đặt `localStorage` (`little-words-settings-v3`).
- `src/components/` — `HomeShelf`, `TopicTray`, `MomentCardView`, `ShowMeQuiz`, `ParentGuideSheet`, `HoldToOpenButton`.
- `public/images/` — 35 ảnh (ảnh thật cho thẻ đầu + tranh màu nước cho ảnh phụ).
- `docs/superpowers/specs/2026-12-23-montessori-english-app-design.md` — spec gốc ban đầu.
