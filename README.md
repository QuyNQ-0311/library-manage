## Library Manager - Quản lý thư viện mini

Ứng dụng **Library Manager** là một demo nhỏ dùng để quản lý sách và tài khoản người dùng bằng **React + TypeScript + Vite**, lưu dữ liệu trên **localStorage** (giả lập backend).

### Tech Stack

- **React 19.2.0** - Phiên bản mới nhất với các tính năng hiện đại
- **TypeScript 5.9** - Type safety và developer experience tốt hơn
- **Vite 7** (rolldown) - Build tool siêu nhanh với HMR
- **React Router v7.11** - Routing hiện đại với data APIs
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Toastify** - Toast notifications
- **Lucide React** - Icon library hiện đại

### 1. Tính năng người dùng (theo bảng yêu cầu)

- **QLTT01 – Đăng ký**
  - Người dùng có thể đăng ký tài khoản mới với tên, email, mật khẩu tại trang `Register`.
  - Điều kiện: email chưa tồn tại trong hệ thống (được kiểm tra trong `AuthContext` khi gọi `register`).

- **QLTT02 – Đăng nhập**
  - Người dùng đăng nhập bằng email và mật khẩu tại trang `Login`.
  - Điều kiện: tài khoản đã tồn tại và email + mật khẩu khớp với dữ liệu trong localStorage (`getUsers`).
  - Sau khi đăng nhập thành công, hệ thống lưu `currentUser` vào localStorage và điều hướng sang `/dashboard`.

- **QLTT03 – Quên mật khẩu**
  - **Chưa hỗ trợ đúng nghĩa “quên mật khẩu qua email”**.
  - Ứng dụng hiện chỉ hỗ trợ **đổi mật khẩu khi đã đăng nhập** thông qua modal `ResetPasswordModal` trong trang `Profile` (yêu cầu nhập mật khẩu hiện tại + mật khẩu mới).

- **QLTT04 – Xem thông tin cá nhân**
  - Người dùng đã đăng nhập có thể xem trang `Profile`: hiển thị tên, email, vai trò, avatar và ngày tạo tài khoản.
  - Điều kiện: phải đăng nhập; truy cập `/profile` sẽ đi qua `ProtectedRoute` để kiểm tra `user`.

- **QLTT05 – Cập nhật thông tin cá nhân**
  - Người dùng đã đăng nhập có thể cập nhật tên và email qua `UpdateProfileModal`.
  - Điều kiện: phải đăng nhập; dữ liệu được cập nhật trong danh sách users (`updateProfile` trong `AuthContext`) và sync lại `currentUser`.

- **Quản lý sách**
  - Trang `Dashboard` cho phép: xem danh sách sách, tìm kiếm theo tên/tác giả, thêm mới, sửa, xóa sách với các modal tương ứng.
  - Dữ liệu sách được lưu/đồng bộ qua `dataService` vào localStorage.

### 2. Các tiêu chí kiến thức React đã áp dụng

- **Cài đặt & tạo dự án React**
  - Dùng `Vite` + `React` + `TypeScript` (file cấu hình `vite.config.ts`, `tsconfig*.json`).

- **Component & JSX**
  - Sử dụng nhiều **functional components** với JSX: `App`, `Dashboard`, `Login`, `Register`, `Profile`, các component nhỏ như `Header`, `Sidebar`, `Modal`, `TextInput`, `PasswordInput`, `SearchInput`, các modal sách/người dùng, v.v.

- **Props**
  - Truyền dữ liệu & callback qua props cho các component con: `Modal`, `UpdateProfileModal`, `ResetPasswordModal`, `CreateBookModal`, `EditBookModal`, `DeleteBookModal`, `AppLayout`, v.v.

- **Xử lý sự kiện**
  - Dùng các handler như `onSubmit`, `onChange`, `onClick` cho form nhập, nút bấm, đóng/mở modal, đăng nhập/đăng ký, CRUD sách.

- **Rendering lists & keys**
  - Duyệt và render danh sách sách trong `Dashboard` với `map` và `key` cho từng dòng, từng cột.
  - Dùng `map` để render các cột bảng, danh sách menu trong `Sidebar`.

- **Form & controlled components**
  - Sử dụng **controlled components** cho toàn bộ form (state nội bộ với `useState`): đăng nhập, đăng ký, tạo/sửa sách, cập nhật profile, đổi mật khẩu, ô tìm kiếm.

- **Hooks (useState, useEffect, useMemo)**
  - `useState`: quản lý state form, modal, danh sách sách, người dùng hiện tại.
  - `useEffect`: đồng bộ trạng thái sách trên `Dashboard` xuống localStorage (`setBooks` mỗi khi `books` thay đổi).
  - `useMemo`: tối ưu lọc danh sách sách theo từ khóa tìm kiếm.

- **Context API**
  - `AuthContext` + `AuthProvider` quản lý trạng thái đăng nhập, thông tin user, các hàm `register`, `login`, `logout`, `updateProfile`, `updatePassword`.
  - Hook `useAuth` giúp các component con (Header, Sidebar, Profile, ProtectedRoute, Login/Register) truy cập state và hàm auth một cách tiện lợi.

- **Routing**
  - Sử dụng `react-router-dom` với `BrowserRouter`, `Routes`, `Route`, `Navigate`.
  - Áp dụng `ProtectedRoute` để bảo vệ `/dashboard` và `/profile` (chỉ cho phép truy cập khi có `user`).

- **Tối ưu hoá & UX**
  - Tách nhỏ component, sử dụng `useMemo` cho phần lọc sách.
  - UI hiện đại với Tailwind CSS, hiệu ứng hover/focus, modal overlay, toast message (`react-toastify`) cho phản hồi người dùng.

### 3. So sánh với yêu cầu React cũ và các tính năng hiện đại đã áp dụng

**📌 Lưu ý:** Các yêu cầu trong hình có vẻ tập trung vào React cũ (class components, HOC). Dự án này sử dụng **React hiện đại** với nhiều cải tiến:

#### ✅ Những điểm hiện đại hơn so với yêu cầu:

- **100% Functional Components** (không dùng class components)
  - Tất cả 24+ components đều là functional components với hooks
  - Không có class component nào trong codebase
  - Sử dụng React 19.2.0 (phiên bản mới nhất)

- **Modern Hooks Pattern** thay vì HOC
  - Thay vì Higher-Order Components (HOC) như yêu cầu cũ, dự án dùng:
    - Custom hook `useAuth()` để chia sẻ logic authentication
    - Component composition với `ProtectedRoute` (pattern hiện đại hơn HOC)
  - Sử dụng `useMemo` để tối ưu performance (trong `AuthContext` và `Dashboard`)

- **React Router v7** (phiên bản mới nhất)
  - Sử dụng `createRoot` API (React 18+)
  - Protected routes với component pattern thay vì HOC wrapper

- **TypeScript** với type safety
  - Toàn bộ codebase được type-check với TypeScript
  - Type definitions cho User, Book, và các props

- **Modern Build Tool**
  - Vite với rolldown (build tool siêu nhanh)
  - HMR (Hot Module Replacement) nhanh chóng
  - SWC compiler cho tốc độ build tối ưu

- **Composition over Inheritance**
  - Dùng component composition (`AppLayout`, `Modal`, các wrapper components)
  - Không dùng class inheritance hay HOC pattern cũ

#### ⚠️ Những điểm chưa áp dụng (theo yêu cầu cũ):

- **Higher-Order Components (HOC)**: Không sử dụng (có chủ ý, vì HOC là pattern cũ, hooks hiện đại hơn)
- **Formik/Yup**: Chưa tích hợp (có thể thêm nếu cần, nhưng form hiện tại đã hoạt động tốt với controlled components)
- **Error Boundaries**: Chưa cài đặt (có thể bổ sung)
- **Quên mật khẩu qua email/token**: Mới chỉ có flow **đổi mật khẩu khi đã đăng nhập**, chưa có màn hình "Quên mật khẩu" độc lập

### 4. Cách chạy dự án

- **Cài đặt dependencies**

```bash
nvm install 22

nvm use 22

yarn
```

- **Chạy dev server**

```bash
yarn dev
```

Sau khi chạy, mở trình duyệt và truy cập địa chỉ được in ra (thường là `http://localhost:5173`).

### 5. Tài khoản mẫu

Dữ liệu mẫu được khởi tạo từ `src/data/users.json` vào **localStorage**:

- **Admin**
  - Email: `admin@example.com`
  - Mật khẩu: `admin123`
- **User thường**
  - Email: `user@example.com`
  - Mật khẩu: `user123`

Bạn có thể đăng nhập bằng các tài khoản trên hoặc tự đăng ký tài khoản mới.

### 6. Hướng phát triển tiếp theo (nếu muốn bám sát tiêu chí học tập)

- Bổ sung màn hình **“Quên mật khẩu”** riêng theo use case QLTT03 (nhập email, gửi link/reset token – có thể giả lập).
- Tích hợp **Formik/Yup** cho các form để luyện tập validate nâng cao.
- Thử nghiệm **Error Boundaries** cho toàn bộ app hoặc cho các khu vực có nguy cơ lỗi cao.
- Nghiên cứu thêm cách tách **HOC** (ví dụ HOC bảo vệ route) để so sánh với cách dùng `ProtectedRoute` hiện tại.


