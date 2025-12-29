## Library Manager - Quản lý thư viện mini

Ứng dụng **Library Manager** là một demo nhỏ dùng để quản lý sách và tài khoản người dùng bằng **React + TypeScript + Vite**, lưu dữ liệu trên **localStorage** (giả lập backend).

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

- **Chưa áp dụng / chưa đầy đủ**
  - **Higher-Order Components (HOC)**: không sử dụng HOC, thay vào đó dùng component `ProtectedRoute`.
  - **Formik/Yup**: chưa tích hợp, form hiện tại được quản lý thủ công bằng `useState`.
  - **Error Boundaries**: chưa cài đặt error boundaries cho toàn app.
  - **Quên mật khẩu qua email/token**: mới chỉ có flow **đổi mật khẩu khi đã đăng nhập**, chưa có màn hình “Quên mật khẩu” độc lập.

### 3. Cách chạy dự án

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

### 4. Tài khoản mẫu

Dữ liệu mẫu được khởi tạo từ `src/data/users.json` vào **localStorage**:

- **Admin**
  - Email: `admin@example.com`
  - Mật khẩu: `admin123`
- **User thường**
  - Email: `user@example.com`
  - Mật khẩu: `user123`

Bạn có thể đăng nhập bằng các tài khoản trên hoặc tự đăng ký tài khoản mới.

### 5. Hướng phát triển tiếp theo (nếu muốn bám sát tiêu chí học tập)

- Bổ sung màn hình **“Quên mật khẩu”** riêng theo use case QLTT03 (nhập email, gửi link/reset token – có thể giả lập).
- Tích hợp **Formik/Yup** cho các form để luyện tập validate nâng cao.
- Thử nghiệm **Error Boundaries** cho toàn bộ app hoặc cho các khu vực có nguy cơ lỗi cao.
- Nghiên cứu thêm cách tách **HOC** (ví dụ HOC bảo vệ route) để so sánh với cách dùng `ProtectedRoute` hiện tại.


