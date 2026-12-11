# PhoneStore – Frontend Demo (ReactJS + Vite)

Phiên bản này chạy độc lập để trình bày/nộp phần Frontend. Không cần chạy Backend Spring Boot, không cần MySQL, không cần XAMPP và không cần cấu hình file `.env`.

## 1. Yêu cầu
- Cài Node.js (khuyến nghị bản LTS 18 trở lên).
- Có VS Code (hoặc trình soạn thảo khác).

## 2. Cách chạy trên Windows
1. Giải nén thư mục `PhoneStore-FE`.
2. Mở VS Code → **File → Open Folder...** → chọn thư mục `PhoneStore-FE` (thư mục có file `package.json`).
3. Chọn **Terminal → New Terminal**.
4. Nhập lệnh sau và nhấn Enter:

```bash
npm install
```

5. Cài xong, nhập tiếp:

```bash
npm run dev
```

6. Giữ cửa sổ Terminal đang chạy. Mở trình duyệt và truy cập địa chỉ Vite hiện ra, thường là `http://localhost:5173`.

## 3. Tài khoản demo

| Vai trò | Tên đăng nhập | Mật khẩu |
|---|---|---|
| Quản trị viên | `admin` | `123456` |
| Khách hàng | `customer` | `123456` |

Có thể đăng ký thêm tài khoản khách hàng ngay trên giao diện.

## 4. Chức năng giao diện

### Khách hàng
- Trang chủ, danh mục và danh sách sản phẩm.
- Tìm kiếm, lọc theo danh mục/thương hiệu/giá và sắp xếp.
- Xem chi tiết sản phẩm, thêm vào giỏ, cập nhật số lượng và xóa sản phẩm.
- Đặt hàng COD, xem danh sách/chi tiết đơn hàng và hủy đơn đang chờ xác nhận.
- Đăng ký, đăng nhập, cập nhật hồ sơ và đổi mật khẩu.

### Quản trị viên
- Trang tổng quan và thống kê doanh thu.
- Thêm, sửa, ngừng bán sản phẩm.
- Thêm, sửa, xóa danh mục và thương hiệu.
- Xem đơn hàng và cập nhật trạng thái.
- Tìm kiếm khách hàng, khóa/mở khóa tài khoản.

## 5. Dữ liệu demo hoạt động thế nào?

Dữ liệu mẫu và các thao tác được mô phỏng ngay trong Frontend, lưu bằng `localStorage` của trình duyệt. Vì vậy, các thao tác thêm/sửa/xóa, giỏ hàng, tài khoản và đơn hàng có thể dùng để demo mà không cần Backend. Dữ liệu được lưu trên trình duyệt hiện tại; xóa dữ liệu trang web trong trình duyệt sẽ đưa dữ liệu demo về trạng thái ban đầu.

**Lưu ý:** Đây là chế độ mô phỏng phục vụ trình bày Frontend, không phải hệ thống đặt hàng thật và không đồng bộ dữ liệu với Backend/MySQL.
