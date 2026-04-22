# ⚡ Quick Start Guide - Hướng Dẫn Nhanh

Khởi chạy website năng lượng mặt trời trong 5 phút! ☀️

## 1️⃣ Cài Đặt Cơ Bản

```bash
# 1. Cài dependencies
npm install

# 2. Tạo file .env (copy từ .env.example)
cp .env.example .env

# 3. Chỉnh sửa .env với thông tin database của bạn
# (Mở file .env bằng text editor)
```

## 2️⃣ Thiết Lập Database

```bash
# 1. Tạo database MySQL
mysql -u root -p
> CREATE DATABASE solar_energy;
> EXIT;

# 2. Import schema
mysql -u root -p solar_energy < config/database.sql

# 3. Kiểm tra tables được tạo
# Admin account mặc định: admin / admin123
```

## 3️⃣ Chạy Server

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

**Server chạy tại:** http://localhost:3000 ✅

---

## 🔗 Các Đường Dẫn Chính

| Trang | URL |
|-------|-----|
| 🏠 Trang Chủ | http://localhost:3000 |
| 📦 Sản Phẩm | http://localhost:3000/products |
| ⚡ Hệ Thống | http://localhost:3000/systems |
| 🏢 Dự Án | http://localhost:3000/projects |
| 📰 Tin Tức | http://localhost:3000/news |
| 📞 Liên Hệ | http://localhost:3000/contact |
| 🔐 Admin Login | http://localhost:3000/admin/login |
| 📊 Admin Dashboard | http://localhost:3000/admin/dashboard |

---

## 🔑 Đăng Nhập Admin

```
Username: admin
Password: admin123
```

> **Lưu ý:** Thay đổi mật khẩu ngay sau đầu tiên!

---

## 🎯 Điều Gì Có Thể Làm Ngay?

### ✅ Trên Trang Public
- Xem tất cả sản phẩm, dự án, tin tức
- Gửi form liên hệ
- Xem thông tin hệ thống điện

### ✅ Trên Admin Panel
- Thêm/sửa/xóa sản phẩm
- Viết/sửa/xóa bài viết
- Thêm/sửa/xóa dự án
- Quản lý liên hệ từ khách
- Upload ảnh cho mỗi item

---

## 📝 Thêm Sản Phẩm Đầu Tiên

1. Vào http://localhost:3000/admin/login
2. Đăng nhập: `admin` / `admin123`
3. Vào **Dashboard** → **Sản Phẩm**
4. Click **"+ Thêm Sản Phẩm"**
5. Điền thông tin:
   - Tên: "Tấm Pin Mặt Trời 400W"
   - Công Suất: "400W"
   - Giá: "5000000"
   - Chọn ảnh
6. Click **"Lưu"**
7. Kiểm tra trang `/products` để xem kết quả

---

## 🖼️ Cấu Trúc Trang

```
Home
├── Featured Products (6 sản phẩm)
├── Featured Projects (3 dự án)
└── Latest News (3 bài viết)

Products Page → Danh sách sản phẩm

Product Detail → Chi tiết từng sản phẩm

Systems Page → Giải thích 3 loại hệ thống

Projects Page → Danh sách dự án

Project Detail → Chi tiết từng dự án

News Page → Danh sách bài viết

News Detail → Chi tiết bài viết

Contact Page → Form liên hệ

Admin Panel
├── Dashboard → Thống kê
├── Products → Quản lý sản phẩm
├── Posts → Quản lý bài viết
├── Projects → Quản lý dự án
└── Contacts → Xem liên hệ
```

---

## 🎨 Tùy Chỉnh Giao Diện

### Thay Logo/Tên Công Ty
Mở file `views/*.ejs` → Tìm "SolarGreen Vietnam" → Thay bằng tên của bạn

### Thay Màu Chính
Mở `public/css/style.css` → Tìm `:root` → Thay màu

```css
:root {
  --primary-color: #22c55e;     /* Xanh lá - thay tại đây */
  --secondary-color: #f59e0b;   /* Cam - thay tại đây */
}
```

### Thay Thông Tin Công Ty
Mở `views/layout.ejs` → Cập nhật:
- Tên công ty
- Địa chỉ
- Số điện thoại
- Email

---

## 🚀 Tải Lên Production (Vercel)

### Bước 1: Push lên GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### Bước 2: Kết Nối với Vercel
1. Vào vercel.com
2. "Add New" → "Project"
3. Chọn repository từ GitHub
4. Cấu hình environment variables
5. Deploy!

**Chi tiết xem:** `DEPLOYMENT.md`

---

## 🆘 Lỗi Thường Gặp

### ❌ "Cannot find module"
```bash
→ Chạy: npm install
```

### ❌ "Access denied for user 'root'"
```bash
→ Kiểm tra username/password trong .env
```

### ❌ "ENOENT: no such file or directory"
```bash
→ Tạo folder: mkdir -p public/uploads
```

### ❌ Ảnh upload không hiển thị
```bash
→ Kiểm tra thư mục public/uploads có tồn tại không
→ Kiểm tra path ảnh trong database
```

---

## 📚 Tài Liệu Thêm

| File | Nội Dung |
|------|---------|
| `README.md` | Hướng dẫn chi tiết |
| `DEPLOYMENT.md` | Hướng dẫn deploy Vercel |
| `API_DOCS.md` | Tài liệu API |
| `.env.example` | Template environment |

---

## 🎓 Học Thêm

### Các công nghệ sử dụng:
- **Node.js**: https://nodejs.org
- **Express.js**: https://expressjs.com
- **EJS**: https://ejs.co
- **MySQL**: https://www.mysql.com
- **JWT**: https://jwt.io

### Video hướng dẫn:
- Node.js Basics: YouTube
- Express Tutorial: YouTube
- MySQL Database: YouTube

---

## 💡 Tips & Tricks

✅ **Dùng Browser DevTools** (F12) để debug
✅ **Kiểm tra Console** để xem errors
✅ **Dùng Postman** để test API
✅ **Backup database** thường xuyên
✅ **Thay mật khẩu admin** ngay lập tức

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề:
1. Đọc `README.md`
2. Kiểm tra `DEPLOYMENT.md`
3. Xem `API_DOCS.md`
4. Xem logs/console errors
5. Google error message

---

## 🎉 Bước Tiếp Theo

Sau khi setup xong:
1. ✅ Thêm sản phẩm/dự án/tin tức
2. ✅ Tùy chỉnh giao diện
3. ✅ Test form liên hệ
4. ✅ Kiểm tra trên mobile
5. ✅ Deploy lên Vercel
6. ✅ Chia sẻ với mọi người!

---

**Happy Coding! 🚀**

Tìm bug? Feature request? Vui lòng mở Issue trên GitHub!

☀️ **SolarGreen Vietnam**
