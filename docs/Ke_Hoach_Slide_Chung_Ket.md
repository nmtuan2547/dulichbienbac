# KHUNG 7 SLIDE & KỊCH BẢN THUYẾT TRÌNH CHUNG KẾT (10 PHÚT + 5 PHÚT Q&A)
## EAUT Web Creative Challenge 2027 — Dự án: Sóng Bắc

**Phân vai thuyết trình (Nhóm 2 thành viên):**
- **Thành viên 2 (Nội dung & Văn hóa — ~4 phút):** Mở đầu, bài toán thực tế, câu chuyện văn hóa 5 vùng biển sau sáp nhập, thông điệp thương hiệu.
- **Thành viên 1 (Kỹ thuật, Demo & AI — ~6 phút):** Demo trực tiếp website trên PC & Mobile, kiến trúc dữ liệu JSON, minh bạch công cụ AI, kết luận.

---

## CẤU TRÚC 7 SLIDE CHUNG KẾT

| Slide | Tiêu đề | Nội dung cốt lõi | Người trình bày | Thời lượng |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Sóng Bắc — Văn hóa Vùng biển Miền Bắc** | Tên dự án, Slogan (*“Chạm vị mặn di sản, lắng nghe hồn biển Bắc”*), Chủ đề 04, thông tin nhóm 2 thành viên. | Thành viên 2 | 0:45 |
| **02** | **Bài toán thực tế & Cơ hội** | 3 vấn đề: chưa cập nhật địa giới 5 tỉnh biển sau sáp nhập; nội dung du lịch thiếu chiều sâu văn hóa; khó dự trù chi phí thực tế 2026. | Thành viên 2 | 1:15 |
| **03** | **Khung 4 Trụ cột & 5 Vùng biển Mới** | Sơ đồ 5 tỉnh/thành (Quảng Ninh, TP. Hải Phòng, Hưng Yên, Ninh Bình, Thanh Hóa) × 4 trụ cột (Bãi biển, Lễ hội, Ẩm thực, Xưa – Nay). | Thành viên 2 | 2:00 |
| **04** | **Live Demo — Trải nghiệm Đa thiết bị** | Demo trực tiếp 4 tính năng điểm nhấn: Bản đồ SVG tương tác → Thanh kéo Xưa–Nay → Dự toán chi phí 2026 → Chatbot AI Biển Bắc (kèm giao diện Mobile). | Thành viên 1 | 3:00 |
| **05** | **Kiến trúc Công nghệ & Dữ liệu Chuẩn hóa** | HTML5/CSS3/JS thuần siêu nhẹ, dữ liệu tách biệt `data/beaches.json` (10 trường thông tin), tốc độ tải nhanh, không thu thập dữ liệu người dùng. | Thành viên 1 | 1:15 |
| **06** | **Minh bạch AI & An toàn Bản quyền** | Bảng liệt kê công cụ AI đã dùng (AI Coding, AI tạo ảnh có nhãn bắt buộc, chuẩn hóa nội dung) + cam kết nguyên bản 100%. | Thành viên 1 | 1:00 |
| **07** | **Tác động & Hướng phát triển** | Tiềm năng mở rộng sang song ngữ Anh – Việt, tích hợp API đặt vé tàu/phà và bản đồ lễ hội theo mùa. Cảm ơn & mời Q&A. | Cả 2 thành viên | 0:45 |

---

## BỘ CÂU HỎI PHẢN BIỆN Q&A DỰ KIẾN (5 PHÚT)

1. **BGK: “Nhóm dùng AI ở bước nào? Nếu không có AI, nhóm có hiểu và tự sửa được code không?”**
   - *Gợi ý trả lời (Thành viên 1):* Nhóm dùng AI Coding để tăng tốc dựng khung giao diện, bản đồ SVG và logic tương tác, nhưng toàn bộ kiến trúc được chia rõ 5 module độc lập (`map.js`, `compare.js`, `calculator.js`, `chatbot.js`, `app.js`) đọc từ `data/beaches.json`. Nhóm hiểu rõ cơ chế `clip-path` của thanh kéo Xưa–Nay, công thức tính phòng/bữa ăn trong `calculator.js` và có thể chỉnh sửa trực tiếp ngay tại chỗ.
2. **BGK: “Tại sao lại gộp Thái Bình vào Hưng Yên hay Nam Định vào Ninh Bình, và tại sao có Thanh Hóa?”**
   - *Gợi ý trả lời (Thành viên 2):* Dự án bám sát cập nhật địa giới hành chính mới sau sáp nhập (Hải Phòng + Hải Dương, Thái Bình + Hưng Yên, Nam Định + Ninh Bình + Hà Nam) để website mang tính thời sự 2026–2027, đồng thời mở rộng thêm Thanh Hóa vì Sầm Sơn – Bãi Đông là cụm biển quen thuộc nhất trong thói quen du lịch của du khách miền Bắc.
3. **BGK: “Nguồn ảnh Xưa – Nay có đảm bảo không vi phạm bản quyền không?”**
   - *Gợi ý trả lời (Thành viên 2):* Để loại bỏ hoàn toàn rủi ro bản quyền, toàn bộ bộ ảnh minh họa Xưa – Nay hiện tại được tạo bởi AI theo phong cách tư liệu lịch sử và nhiếp ảnh hiện đại, đồng thời dán nhãn minh bạch `"Ảnh minh họa tạo bởi AI"` ngay trên ảnh và phần chú thích nguồn theo đúng quy định cuộc thi.
4. **BGK: “Số liệu chi phí 2026 lấy từ đâu và có độ chính xác như thế nào?”**
   - *Gợi ý trả lời (Thành viên 1):* Số liệu được tổng hợp theo mặt bằng giá vé tàu cao tốc Ao Tiên – Cô Tô (300–350k + phí cảng 50k), phà Đồng Bài – Cái Viềng (14k), cáp treo Cát Bà (từ 70k), xe Limousine và lưu trú 3 phân khúc năm 2026, kèm ghi chú rõ đây là mức tham khảo có thể biến động vào cao điểm lễ Tết.
