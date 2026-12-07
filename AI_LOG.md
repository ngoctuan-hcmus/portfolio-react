# Nhật ký sử dụng AI (AI_LOG.md)

- **Sinh viên:** Nguyễn Ngọc Tuấn
- **Môn học:** PHY10615 – Phát triển ứng dụng web
- **Bài tập:** BT3 – Portfolio v2 (`portfolio-react`)
- **Mức áp dụng theo quy định môn học:** **Mức 3 · AI cộng tác** (được dùng AI hỗ trợ tạo đoạn code nhỏ và rà lỗi, nhưng sinh viên phải đọc hiểu, tự kiểm chứng và tự chịu trách nhiệm với mọi dòng code).

---

## Bảng ghi nhận các hạng mục có hỗ trợ từ AI

| Hạng mục | Việc AI hỗ trợ | Cách sinh viên tự kiểm chứng |
|---|---|---|
| Cấu hình Tailwind CSS v4 (CSS-first) | Gợi ý cấu hình `@tailwindcss/vite` trong `vite.config.js`, `@import "tailwindcss";`, `@custom-variant dark` và `@theme` trong `src/index.css` (tránh cú pháp Tailwind v3 cũ như `tailwind.config.js`). | Kiểm tra `vite.config.js`, thử bấm nút đổi Light/Dark mode xem thẻ `<html>` có nhận class `dark` và F5 vẫn giữ nguyên theme trong `localStorage`. |
| Kiến trúc component & biểu đồ SVG | Đề xuất chia 14 component từ dữ liệu BT1 và công thức quy đổi toạ độ trục Y cho biểu đồ đường SVG (`LineChart.jsx`). | Đọc lại toàn bộ props truyền từ `App.jsx` xuống từng component, kéo thanh trượt và bấm chọn từng điểm trên đồ thị bằng chuột và bàn phím. |
| Custom hook `useRepos` & xử lý 3 trạng thái | Viết khung `src/lib/github.js` (cache `localStorage` 10 phút) và `src/hooks/useRepos.js` có biến cờ `ignore` cleanup, suy ra `loading`. | Bật DevTools → Network → **Slow 4G** để xác nhận hiện `RepoSkeleton` trước khi tải xong; kiểm tra mục Application → Local Storage thấy key `repos:ngoctuan-hcmus`. |
| Rà lỗi build & tối ưu Accessibility | Phát hiện lỗi gõ sai tên file `ThemeToggle.jsx` / thiếu `Skills.jsx`; gợi ý dùng `<dialog>` + `showModal()`, `:focus-visible` và đổi `<svg role="group">` trong `LineChart.jsx`. | Tự chạy `npm run lint` (`oxlint` 0 lỗi/cảnh báo) và `npm run build` (`vite build`), tự kiểm tra mở/đóng modal hoàn toàn bằng `Tab` / `Enter` / `Esc`, và đo Lighthouse Accessibility trên Chrome. |
| Tinh chỉnh giao diện & sửa lỗi tìm kiếm | Gợi ý bảng màu ấm, tách ô tìm kiếm riêng hàng sửa lỗi bị bóp chữ, nút SVG Mặt trời ↔ Mặt trăng, gom bộ lọc 5 nhóm chủ đề và sửa lỗi màn hình trắng do lệch prop ở `Skills.jsx`. | Tự duyệt bản xem trước HTML, yêu cầu sửa lại tên ngành/trường chính xác, tự chạy `npm run lint`, `npm run build`, deploy Vercel và kiểm tra link production ở cửa sổ ẩn danh. |
| Khung tài liệu `README.md` | Soạn khung `README.md` gồm sơ đồ cây component Mermaid và bảng tóm tắt component. | Đối chiếu lại đúng 14 file component trong `src/`, tự chụp màn hình giao diện và kết quả Lighthouse để chèn vào README. |

---

## Những điểm tự hiểu để trả lời vấn đáp (không dùng AI)

1. **Vì sao không dùng `useEffect` để lọc mảng dự án (`shown`) hay lưu biến `loading`?**
   - Danh sách `shown` chỉ phụ thuộc vào `projects`, `query` và `activeTag` đã có sẵn khi render; tính thẳng trong thân `App` giúp tránh thêm một state dư thừa và một lượt render lại không cần thiết.
   - Tương tự, `loading` trong `useRepos` được suy ra trực tiếp từ `result?.username !== username` nên khi `username` đổi, trạng thái đang tải có hiệu lực ngay lập tức mà không cần `setLoading(true)` đồng bộ trong effect.
2. **Biến `ignore` trong hàm cleanup của `useRepos` giải quyết lỗi gì?**
   - Nếu `username` thay đổi nhanh hoặc component unmount trước khi `fetch` trả về, hàm cleanup đặt `ignore = true` để kết quả cũ về trễ không ghi đè state mới (tránh race condition).
3. **Vì sao dùng thẻ `<dialog>` + `showModal()` thay cho `<div class="modal">` tự chế?**
   - `showModal()` của trình duyệt tự lo lớp nền mờ (`::backdrop`), tự nhốt `Tab` bên trong modal (focus trap), tự đóng khi nhấn `Esc` và tự trả focus về đúng nút **Xem chi tiết** đã mở hộp thoại.