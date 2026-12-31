# NHẬT KÝ CÔNG NGHỆ & MINH BẠCH CÔNG CỤ AI
## Dự án: Sóng Bắc — EAUT Web Creative Challenge 2027

### 1. Danh sách Công nghệ Web sử dụng
| Hạng mục | Công nghệ / Tiêu chuẩn | Mục đích sử dụng |
| :--- | :--- | :--- |
| Cấu trúc giao diện | **HTML5 Semantic** | Tối ưu SEO, cấu trúc rõ ràng, hỗ trợ trợ năng (ARIA, Skip link, Keyboard nav). |
| Trình bày & Responsive | **CSS3 (Custom Properties, Grid, Flexbox)** | Giao diện Editorial sang trọng, mượt mà trên Desktop, Tablet và Mobile. |
| Tương tác & Logic | **Vanilla JavaScript (ES6+ Modules)** | Chia tách 5 module rõ ràng (`map.js`, `compare.js`, `calculator.js`, `chatbot.js`, `app.js`), không phụ thuộc framework nặng. |
| Đồ họa Bản đồ | **Inline Vector SVG** | Bản đồ Vịnh Bắc Bộ sắc nét ở mọi độ phân giải, hỗ trợ sự kiện click & bàn phím. |
| Dữ liệu chuẩn hóa | **JSON (`data/beaches.json`)** | Lưu trữ 5 tỉnh/thành theo đúng mẫu 10 trường thông tin + bảng giá 2026. |
| Kiểu chữ | **Google Fonts (`Playfair Display` + `Be Vietnam Pro`)** | Hiển thị tiếng Việt có dấu sắc nét, chuẩn thẩm mỹ tạp chí văn hóa. |

### 2. Bảng Minh bạch Công cụ AI đã sử dụng
| Giai đoạn | Công cụ / Phương pháp AI | Vai trò hỗ trợ | Kiểm soát & Đóng góp của nhóm |
| :--- | :--- | :--- | :--- |
| **Lập trình & UI/UX** | AI Coding / Vibe Coding (Antigravity / Gemini) | Gợi ý cấu trúc HTML/CSS responsive, thuật toán kéo thanh so sánh `clip-path`, logic tính toán dự toán chi phí. | Nhóm định hướng layout, bảng màu, kiểm thử chéo trên PC/Mobile và nắm rõ 100% logic vận hành từng file JS. |
| **Hình ảnh minh họa** | AI Image Generation (Nano Banana / Gemini) | Tạo ảnh banner bình minh và 5 cặp ảnh đối chiếu *Xưa – Nay* để bảo đảm 100% an toàn bản quyền. | Gắn nhãn bắt buộc `"Ảnh minh họa tạo bởi AI"` trên toàn bộ ảnh minh họa và ghi chú rõ nguồn trong JSON. |
| **Nội dung & Dữ liệu** | AI hỗ trợ chuẩn hóa JSON & biên tập | Chuyển hóa bảng khung tài liệu 4 trụ cột thành tệp `data/beaches.json` đồng bộ. | Nhóm kiểm chứng toàn bộ tên bãi biển, lễ hội, đặc sản và mặt bằng giá tham khảo năm 2026 theo tài liệu kế hoạch dự án. |

### 3. Hướng dẫn Triển khai Công khai (Deploy)
Dự án sử dụng kiến trúc tĩnh thuần (Static HTML/CSS/JS), không cần bước build phức tạp:
- **GitHub Pages:** Push thư mục `dulichbienbac` lên nhánh `main` của repository `https://github.com/nmtuan2547/dulichbienbac.git` → Settings → Pages → Source: `Deploy from a branch (main / root)`.
- **Vercel / Netlify:** Kết nối trực tiếp repository GitHub → Deploy ngay với Output Directory là `.` (root).
