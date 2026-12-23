# Little Words — Montessori English App (3–5 tuổi)

Web App (PWA) học tiếng Anh tự nhiên theo tinh thần **Montessori** dành cho bé 3–5 tuổi và bố mẹ đồng hành mỗi ngày trên máy tính bảng (iPad / Android Tablet).

## Điểm nổi bật
- **100% ảnh thật đã kiểm duyệt trực quan** (`public/images/` — 35 ảnh thật lưu cục bộ, mở nhanh và dùng được cả khi không có mạng).
- **Tap to Grow (2 nhịp chạm trực tiếp trên ảnh):**
  - Chạm lần 1: Cụm lõi ngắn lặp xuyên chủ đề (`"Cat."`, `"Sleep."`, `"Drink milk."`).
  - Chạm lần 2: Câu ngắn tự nhiên đủ ý, khớp đúng ảnh (`"Look, a cat!"`, `"Shh! The cat is sleeping."`, `"The cat is drinking milk!"`).
- **Lặp động từ "vàng" xuyên suốt 4 chủ đề:** `sleep`, `drink`, `eat`, `wash`, `read`, `sit`, `run`, `pour`, `build`.
- **Trò chơi nghe–tìm “Show me!”:** 2 hoặc 3 ảnh thật, tự sửa lỗi dịu dàng (không báo đỏ, không âm thanh sai).
- **Góc Bố Mẹ (ẩn gọn — chạm giữ 1 giây biểu tượng ổ khóa góc trên phải):** Nghĩa tiếng Việt, gợi ý chơi vận động 5 giây (TPR), cách trả lời *"Sao thế?"* & ứng dụng ngoài đời thật, cùng 3 cài đặt lưu cục bộ.

## Chạy thử trên máy tính & mở trên máy tính bảng
```bash
npm install
npm run dev
```
Sau đó mở đường dẫn **`Network`** (vd `http://192.168.x.x:5173`) trên Safari (iPad) hoặc Chrome (Android Tablet) chung Wi-Fi, rồi bấm **Thêm vào màn hình chính (Add to Home Screen)** để dùng như app thật.

## Đóng gói bản build hoàn chỉnh
```bash
npm run build
npm run preview
```

## Thay bằng giọng thu âm thật của bố/mẹ (tùy chọn về sau)
Chỉ cần thả file `.mp3` vào `public/audio/` và thêm `audioUrl: '/audio/ten-file.mp3'` vào `tap1`, `tap2` hoặc câu hỏi trong [src/data/topics.ts](src/data/topics.ts) — app sẽ tự ưu tiên phát giọng thật trước, không có file thì tự đọc bằng giọng tiếng Anh chậm dịu của thiết bị.
