# Thiết kế App Học Tiếng Anh Montessori cho Bé 3–5 Tuổi

- **Ngày tạo:** 2026-12-23
- **Cập nhật lần cuối:** 2026-12-23 (Chốt mô hình *Tap to Grow* 2 nhịp, ảnh khoảnh khắc khác biệt & lặp động từ xuyên chủ đề)
- **Trạng thái:** Đã chốt hoàn chỉnh sư phạm & UI/UX — sẵn sàng lập kế hoạch triển khai
- **Thư mục dự án dự kiến:** `C:\Users\HSD\.gemini\antigravity\scratch\montessori-english-app`

---

## 1. Mục tiêu & Đối tượng

- **Người dùng chính:** Bé **3–5 tuổi** (đã nói sõi tiếng Việt, thích hỏi *"Cái gì đây? / Sao lại thế?"*, chưa biết đọc chữ).
- **Người đồng hành:** Bố/mẹ ngồi chơi và trò chuyện cùng bé mỗi ngày (~4–10 phút).
- **Mục tiêu học tập:** Bé tiếp thu tiếng Anh **tự nhiên như tiếng mẹ đẻ**, hiểu và bật nói được cụm ngắn + câu đầy đủ (*Ai – Làm gì – Cái gì*) trong sinh hoạt thật.
- **Thiết bị mục tiêu:** Máy tính bảng (**iPad / Android Tablet**), chạy dạng **Web App (PWA)**, cài ra màn hình chính dùng như app thật.

---

## 2. Phương pháp sư phạm đã chốt (Không dùng 3 nút `What? / Do! / Why?`)

1. **Tap to Grow — Chạm trực tiếp vào ảnh thật để "lớn dần câu nói" (2 nhịp):**
   - Bé 3 tuổi không hiểu khái niệm *Danh từ / Động từ / Câu lý do*, mà chỉ có phản xạ tự nhiên là **chạm thẳng vào bức ảnh mình thích**.
   - **Chạm lần 1** *(nhịp lõi ngắn — dễ nhại & lặp lại xuyên chủ đề)*: `1–2 từ` (vd: `"Cat."`, `"Sleep."`, `"Drink milk."`).
   - **Chạm lần 2** *(nhịp tự nhiên đủ ý — khớp 100% chủ thể trên ảnh)*: Ưu tiên thì hiện tại tiếp diễn **`is …ing`** cho hành động đang diễn ra trên ảnh vì âm `-ing` là một trong những cấu trúc đầu tiên trẻ 3 tuổi tự nói được:
     - Ảnh động vật: `"Look, a cat!"`, `"Shh! The cat is sleeping."`, `"The cat is drinking milk!"`
     - Ảnh đồ ăn/đồ vật gắn với chính bé: `"Yummy! I'm drinking milk."`, `"Crunch! I'm eating an apple."`, `"Time to sleep!"`
   - Một dấu chấm tiến trình thật nhỏ ở góc dưới ảnh (`● ○` → `● ●`) báo nhẹ nhịp hiện tại.

2. **Moment Cards — Mỗi ảnh thu nhỏ là một khoảnh khắc KHÁC HẲN nhau:**
   - Một thẻ (`Cat`, `Dog`, `Apple`…) gồm **2–3 ảnh thật khác biệt rõ rệt về hình ảnh** (không bao giờ dùng 2 ảnh na ná nhau gây khó hiểu cho bé 3 tuổi).
   - Ví dụ thẻ `Cat`:
     1. *Gặp gỡ:* Ảnh cận cảnh chú mèo (`"Cat."` → `"Look, a cat!"`)
     2. *Khoảnh khắc 1:* Ảnh mèo cuộn tròn ngủ (`"Sleep."` → `"Shh! The cat is sleeping."`)
     3. *Khoảnh khắc 2:* Ảnh mèo đang uống sữa (`"Drink milk."` → `"The cat is drinking milk!"`)

3. **Lặp động từ "vàng" xuyên chủ đề (Language Recycling):**
   - Bộ 4 chủ đề (16 thẻ) cố ý **tái sử dụng các động từ đời sống tần suất cao** qua nhiều danh từ khác nhau để não bé tự nối dây ngôn ngữ:
     - `sleep`: *Cat* (sleeping) ↔ *Bed* (sleep!)
     - `drink`: *Cat* (drink milk) ↔ *Milk* (drink!) ↔ *Cup* (drink water!)
     - `eat`: *Dog* (eating) ↔ *Apple* (eat!) ↔ *Banana* (peel & eat!)
     - `wash`: *Water* (wash hands!) ↔ *Bath/Soap* (wash!)

4. **Phân vai rõ giữa App và Bố Mẹ:**
   - **App:** Cung cấp môi trường ảnh thật tĩnh lặng, phát âm rõ ràng, nhịp lặp tự nhiên và trò chơi nghe–tìm `Show me!`.
   - **Bố Mẹ (qua Góc Bố Mẹ tiếng Việt):** Chơi động tác giả vờ (TPR 5 giây), trả lời câu hỏi *"Sao lại thế?"* bằng tiếng Việt ấm áp, và mang đúng 1–2 cụm từ quen ra dùng ngoài đời thật trong ngày.

---

## 3. Nguyên tắc Montessori cốt lõi

1. **Thực tế 100% (Reality-based):** 100% ảnh thật, ánh sáng tự nhiên, nền gọn, thân thiện với bé 3–5 tuổi. Không dùng hoạt hình hay emoji thay cho ảnh học.
2. **Môi trường tĩnh lặng (Calm Environment):** Tông trắng kem ấm (`#FAF7F2`), gỗ nhạt (`#E8DFD3`), xanh lá mầm dịu (`#759F76`). Không quảng cáo, không đếm giờ, không điểm số, không pháo hoa ồn ào.
3. **Cô lập độ khó (Isolation of Difficulty):** Mỗi màn hình chỉ có 1 trọng tâm. Ẩn chữ tiếng Anh mặc định để bé tập trung nghe & nhìn hình thật.
4. **Tự do trong giới hạn (Freedom within Limits):** Bé tự chọn chủ đề, tự chọn thẻ, tự chọn ảnh khoảnh khắc muốn chạm. Mỗi chủ đề gọn trong 4 thẻ.
5. **Tự sửa lỗi dịu dàng (Control of Error):** Chạm nhầm trong `Show me!` không có âm thanh "sai" hay màu đỏ; ảnh chạm nhầm khẽ lắc nhẹ, giọng đọc nhắc lại chậm rãi, ảnh đúng hơi sáng lên dịu dàng.

---

## 4. Phạm vi nội dung phiên bản 1 (v1)

4 chủ đề đời sống quen thuộc × 4 thẻ = **16 thẻ**, mỗi thẻ có **2–3 ảnh khoảnh khắc thật khác nhau**:

| Chủ đề | Tên tiếng Anh | 4 thẻ | Động từ "vàng" được lặp lại |
| :--- | :--- | :--- | :--- |
| 1. Động vật quanh bé | `Animals` | `Cat`, `Dog`, `Bird`, `Fish` | `sleep`, `drink`, `run`, `eat`, `fly`, `sing`, `swim` |
| 2. Ăn & Uống | `Eat & Drink` | `Apple`, `Banana`, `Milk`, `Water` | `eat`, `peel`, `drink`, `wash`, `pour` |
| 3. Ngôi nhà của bé | `My Home` | `Bed`, `Cup`, `Book`, `Chair` | `sleep`, `drink`, `read`, `sit` |
| 4. Chơi & Vận động | `Let's Play` | `Ball`, `Bike`, `Swing`, `Blocks` | `kick`, `run`, `ride`, `push`, `build` |

> Ghi chú: Có thể tinh chỉnh nhẹ danh sách ảnh/hành động từng thẻ khi tuyển chọn bộ ảnh thật để đảm bảo **100% ảnh sắc nét, thân thiện và không trùng lặp góc nhìn**.

---

## 5. Các màn hình, Luồng trải nghiệm & Quy chuẩn UI/UX Montessori

### Quy chuẩn thị giác (Design Tokens)
- **Nền chính (Warm Linen):** `#FAF7F2` (dịu mắt, ấm như giấy/vải lanh).
- **Nền thẻ (Soft Paper):** `#FFFFFF`, viền gỗ nhạt `#E4DACA`, bóng đổ thấp nhẹ, bo góc an toàn `22px` (tỷ lệ ảnh `4:3`).
- **Chữ & biểu tượng (Warm Charcoal):** `#3A352F`.
- **1 màu nhấn duy nhất (Sage Green):** `#6F9A72` — chỉ dùng cho viền ảnh đang chọn, chấm nhịp sáng lên và vòng sáng dịu khi chọn đúng trong `Show me!`.
- **Font:** Sans-serif tròn thân thiện (`Nunito` / `Quicksand`), hỗ trợ tiếng Việt đẹp.
- **Tối ưu máy tính bảng cầm ngang (`Landscape`):** Khoảng thở nền trống tối thiểu 25–30%, nút phụ tối thiểu `64×64px` tách xa ảnh chính.
- **Phản hồi tĩnh lặng & chống chạm loạn:** Nhấn ảnh lún nhẹ (`scale: 0.985`, `150ms`), chuyển ảnh cross-fade `250ms`, chạm liên tiếp luôn ngắt tiếng cũ để không chồng âm. Không có thanh điểm số, sao thưởng, streak, confetti, nhân vật hoạt hình hay màu đỏ báo sai.

### Các màn hình chính
1. **Kệ chủ đề (`HomeShelf`):** 4 khay ảnh thật lớn xếp thoáng theo lưới `2×2`, kèm **nhãn tiếng Anh nhỏ, dịu** ngay dưới mỗi khay để bố mẹ liếc nhanh. Nút ẩn **Góc Bố Mẹ** ở góc trên phải (chạm giữ 1 giây, hiện vòng tròn mảnh chạy quanh).
2. **Khay thẻ (`TopicTray`):** 4 thẻ ảnh thật của chủ đề đã chọn + nút nhẹ vào trò chơi **`Show me!`** + nút quay lại lớn góc trên trái.
3. **Thẻ khoảnh khắc (`MomentCardView`):**
   - **Ảnh thật lớn** chiếm ~65–70% diện tích trung tâm. Chạm trực tiếp vào ảnh để nghe lần lượt **Nhịp 1 ↔ Nhịp 2** (chấm tiến trình nhỏ `● ○` / `● ●`). Chữ tiếng Anh trên thẻ ẩn mặc định.
   - **Dải 2–3 ảnh thật thu nhỏ nằm ngang bên dưới** (ảnh đang chọn sáng 100% + viền `#6F9A72`; ảnh chưa chọn `opacity: 0.7` để cô lập sự chú ý).
   - Mũi tên trái/phải lớn (`≥ 64px`) sát hai mép xa ảnh để sang thẻ khác trong chủ đề.
4. **Trò chơi nghe–tìm (`ShowMeQuiz`):**
   - Hiện **2 ảnh thật lớn** (mặc định) hoặc **3 ảnh thật** (bố mẹ chỉnh trong Góc Bố Mẹ), kèm nút **Loa tròn lớn** ở giữa trên để nghe lại câu hỏi.
   - Câu hỏi xen kẽ: nhận diện đồ vật/con vật (*"Where is the cat?"*), hành động (*"Who is sleeping?"*), và hiểu ngữ cảnh tự nhiên (*"It is thirsty. What does it drink?"*).
   - Chạm đúng → viền xanh lá dịu sáng + phóng nhẹ `1.02x` + lời khen ngắn ấm áp; chạm nhầm → khẽ lắc ngang 1 nhịp (`±4px`) + nhắc lại chậm rãi + ánh xanh nhẹ gợi ý ảnh đúng.
5. **Góc Bố Mẹ (`ParentGuideSheet`):**
   - Mở bằng **chạm giữ 1 giây** ở góc trên phải, trượt nhẹ từ cạnh phải (không che hoàn toàn ảnh thật của bé).
   - 3 dòng tiếng Việt siêu thực tế theo đúng bức ảnh đang xem:
     1. Nghĩa tiếng Việt của Nhịp 1 & Nhịp 2.
     2. **Chơi cùng bé (5 giây TPR):** 1 động tác giả vờ đơn giản.
     3. **Khi bé hỏi "Sao thế?" / Dùng ngoài đời:** 1 câu gợi ý tự nhiên.
   - 3 cài đặt lưu cục bộ: Tốc độ giọng (`Chậm 0.75x` / `Vừa 0.9x`), Hiện chữ tiếng Anh (`Ẩn` mặc định / `Hiện`), Số ảnh trong `Show me!` (`2` / `3`).

---

## 6. Kiến trúc kỹ thuật

- **Stack:** React + TypeScript + Vite, cấu hình **PWA** (`manifest.json` + service worker cache offline).
- **Audio (`src/services/audio.ts`):**
  - Thiết kế **ưu tiên file âm thanh thật (`audioUrl`)** cho từng câu Nhịp 1, Nhịp 2 và câu hỏi `Show me!` (dễ nâng cấp sang giọng thu âm ấm áp của bố/mẹ hoặc file MP3 bản xứ chất lượng cao).
  - Bản chạy đầu fallback sang **Web Speech API** (`en-US` / `en-GB`, tốc độ tùy chỉnh), luôn hủy phát cũ trước khi phát mới khi bé chạm liên tiếp.
- **Dữ liệu (`src/data/topics.ts`):**
  ```ts
  export interface PhraseAudio {
    text: string;        // câu tiếng Anh (hiển thị khi bật chữ & dùng cho Web Speech)
    audioUrl?: string;   // tùy chọn: file MP3 giọng tự nhiên/giọng bố mẹ
  }

  export interface MomentItem {
    id: string;
    image: string;       // ảnh thật cục bộ /images/...
    alt: string;
    tap1: PhraseAudio;   // nhịp lõi ngắn (vd: "Drink milk.")
    tap2: PhraseAudio;   // câu tự nhiên đầy đủ (vd: "The cat is drinking milk!")
    parentNote: {
      tap1Vi: string;
      tap2Vi: string;
      tprTipVi: string;       // chơi 5 giây cùng bé
      realLifeTipVi: string;  // trả lời "sao thế?" & dùng ngoài đời
    };
  }

  export interface LearningCard {
    id: string;
    topicId: string;
    coverImage: string;
    label: string;       // chỉ dùng khi bật chữ hoặc trong Góc Bố Mẹ
    moments: MomentItem[]; // 2–3 khoảnh khắc thật khác biệt
    quizPrompts: {
      momentId: string;
      question: PhraseAudio;
    }[];
  }
  ```
- **Lưu trữ (`src/services/storage.ts`):** `localStorage` cho cài đặt phụ huynh (không tài khoản, không thu thập dữ liệu).
- **Ảnh thật (`public/images/`):** Lưu cục bộ, tối ưu WebP/JPEG, tỷ lệ đồng nhất `4:3`, load tức thì và dùng được offline.

---

## 7. Tiêu chí kiểm thử v1

- 100% ảnh thật sắc nét, phù hợp với bé 3–5 tuổi, không bị trùng lặp giữa các khoảnh khắc trong cùng 1 thẻ.
- Kiểm tra trọn vẹn luồng: `HomeShelf` → `TopicTray` → `MomentCardView` (chạm ảnh lên nhịp 1→2, chuyển đổi giữa các ảnh nhỏ, qua thẻ khác) → `ShowMeQuiz` (đúng & chạm nhầm) → `ParentGuideSheet` (chạm giữ 1s mở, đổi cài đặt lưu sau reload).
- Build sạch (`vite build` không lỗi TypeScript), kiểm tra thực tế ở kích thước tablet ngang (`1024×768`, `1280×800`) và dọc.
- Cài đặt PWA được ra màn hình chính trên trình duyệt.
