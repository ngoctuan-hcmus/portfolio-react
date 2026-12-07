# Portfolio v2 – Nguyễn Ngọc Tuấn (React + Vite + Tailwind CSS v4)

Bài tập **BT3 – Portfolio v2** môn **PHY10615 – Phát triển ứng dụng web** (Khoa Vật lý – Vật lý kỹ thuật, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM).

## Liên kết

- **Repo GitHub:** https://github.com/ngoctuan-hcmus/portfolio-react
- **Demo Production (Vercel):** <!-- Dán link production Vercel của bạn vào đây sau khi deploy -->

---

## Tính năng chính

- **14 component tách biệt, props rõ ràng** (đề yêu cầu ≥ 6 component).
- **5 dự án thật** (kế thừa và nâng cấp từ BT1: mô phỏng tản nhiệt, PCB, PLC phân loại, trạm quan trắc Arduino, lọc nhiễu ECG) kèm **ô tìm kiếm tách hàng riêng (có nút xoá nhanh) + lọc theo 5 nhóm chủ đề** tính trực tiếp khi render (không dùng `useEffect` thừa).
- **Phòng thí nghiệm · Số liệu đo SVG (`LineChart`):** vẽ đồ thị cảm biến LM35 (°C) / LDR (lux) với vùng tô mờ dưới đường cong và vạch gióng dọc nét đứt; kéo thanh trượt chọn số mẫu hiển thị và chọn điểm bằng chuột hoặc bàn phím (`Tab` + `Enter` / `Space`).
- **Section Repo GitHub (`GitHubRepos`):** dùng custom hook `useRepos` (cleanup chống race condition bằng cờ `ignore`, cache `localStorage` 10 phút, `loading` suy ra) và xử lý đủ **3 trạng thái**:
  - Đang tải: `RepoSkeleton` (`aria-busy="true"`).
  - Lỗi mạng / giới hạn API: thông báo `role="alert"`.
  - Danh sách rỗng: thông báo rõ ràng.
- **Modal chi tiết bằng `<dialog>` gốc (`ProjectDialog`):** mở bằng `ref.current.showModal()`, tự giữ focus trong hộp thoại, bấm `Esc` hoặc nút **Đóng** để đóng và trả focus đúng về nút vừa bấm.
- **Tailwind CSS v4 (CSS-first) & Dark Mode:** cấu hình bằng `@tailwindcss/vite`, `@theme` (bảng màu giấy ấm / than ấm + font Be Vietnam Pro & JetBrains Mono), `@custom-variant dark`, nút chuyển Sáng/Tối bằng 2 icon SVG Mặt trời ↔ Mặt trăng xoay mượt, lưu lựa chọn theme qua `useLocalStorage` và tôn trọng `prefers-reduced-motion`.

---

## Cây Component (Component Tree)

```mermaid
graph TD
  App["App (state: activeTag, query, seriesId, count, selectedPoint)"]
  App --> Header
  Header --> ThemeToggle["ThemeToggle (hook: useLocalStorage)"]
  App --> Hero
  App --> TagFilter
  App --> ProjectList["ProjectList (state: selected)"]
  ProjectList --> ProjectCard
  ProjectList --> ProjectDialog["ProjectDialog (dialog + showModal)"]
  App --> LineChart["LineChart (SVG)"]
  App --> GitHubRepos["GitHubRepos (hook: useRepos)"]
  GitHubRepos --> RepoSkeleton
  App --> Skills
  App --> ContactForm
  App --> Footer
```

### Tóm tắt 14 component & 2 custom hooks

| Thành phần | Đường dẫn | Props chính / Vai trò |
|---|---|---|
| `App` | `src/App.jsx` | Component gốc; giữ state tìm kiếm/lọc 5 nhóm và cấu hình biểu đồ, tính `shown`, `avg`, `maxVal` trực tiếp khi render |
| `Header` | `src/components/Header.jsx` | Thanh đầu trang dính (`sticky`), logo monogram NT và điều hướng |
| `ThemeToggle` | `src/components/ThemeToggle.jsx` | Nút đổi Light/Dark (`aria-pressed`) với hiệu ứng SVG Mặt trời ↔ Mặt trăng, gắn class `dark` lên `<html>` |
| `Hero` | `src/components/Hero.jsx` | Giới thiệu ngành Vật lý tin học, ảnh chân dung và CTA |
| `TagFilter` | `src/components/TagFilter.jsx` | `{ tags, activeTag, onChange }` – nhóm nút lọc theo 5 chủ đề |
| `ProjectList` | `src/components/ProjectList.jsx` | `{ projects, onReset }` – lưới thẻ dự án, trạng thái rỗng và quản lý `selected` |
| `ProjectCard` | `src/components/ProjectCard.jsx` | `{ project, onOpen }` – thẻ tóm tắt từng dự án đánh số `01`–`05` |
| `ProjectDialog` | `src/components/ProjectDialog.jsx` | `{ project, onClose }` – hộp thoại `<dialog>` dùng `showModal()` |
| `LineChart` | `src/components/LineChart.jsx` | `{ points, unit, selected, onSelect }` – biểu đồ đường SVG có vùng tô và vạch gióng |
| `GitHubRepos` | `src/components/GitHubRepos.jsx` | `{ username }` – hiển thị loading / error / empty / danh sách tối đa 6 repo kèm màu ngôn ngữ |
| `RepoSkeleton` | `src/components/RepoSkeleton.jsx` | Khung loading nhấp nháy khi chờ dữ liệu GitHub |
| `Skills` | `src/components/Skills.jsx` | `{ skills }` – danh sách kỹ năng chia 3 nhóm chuyên môn |
| `ContactForm` | `src/components/ContactForm.jsx` | Controlled form có `noValidate` và kiểm tra họ tên, email |
| `Footer` | `src/components/Footer.jsx` | Chân trang thông tin trường và môn học |
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Hook đồng bộ state với `localStorage` |
| `useRepos` | `src/hooks/useRepos.js` | Hook gọi `getRepos(username)` có cleanup `ignore` và suy ra `loading` |

---

## Tiến hoá từ BT1 → BT3

- **Thay DOM thủ công bằng `UI = f(state)`:** ở BT1 phải dùng `document.querySelector` để ẩn/hiện thẻ và cập nhật theme; sang React chỉ cập nhật state (`query`, `activeTag`, `dark`), React tự tính và render giao diện tương ứng.
- **Không dùng `useEffect` thừa:** danh sách dự án lọc được (`shown`), giá trị trung bình (`avg`), cực đại (`maxVal`) và cờ `loading` đều được suy ra trực tiếp trong thân component thay vì đồng bộ bằng `useEffect`.
- **Tách custom hook & CSS-first Tailwind v4:** logic cache API (10 phút) + fetch bất đồng bộ được gom vào `getRepos` và `useRepos`, giao diện nâng cấp lên Tailwind CSS v4 (`@theme`, `@custom-variant dark`) hỗ trợ tốt bàn phím và độ tương phản.

---

## Ảnh chụp giao diện & Lighthouse Accessibility

> Chụp màn hình trên máy cá nhân, lưu vào thư mục `docs/` theo đúng tên file bên dưới rồi commit bổ sung lên GitHub.

| Giao diện Sáng (Light Mode) | Giao diện Tối (Dark Mode) |
|---|---|
| ![Giao diện sáng](docs/home-light.png) | ![Giao diện tối](docs/home-dark.png) |

| Modal chi tiết `<dialog>` | Điểm Lighthouse Accessibility (≥ 90) |
|---|---|
| ![Modal chi tiết dự án](docs/dialog.png) | ![Điểm Lighthouse Accessibility](docs/lighthouse-a11y.png) |

---

## Cách chạy local

```bash
npm install
npm run dev
```

Kiểm tra lint, build production và xem trước bản build:

```bash
npm run lint
npm run build
npm run preview
```

---

## Nhật ký sử dụng AI

Xem chi tiết tại [AI_LOG.md](./AI_LOG.md).