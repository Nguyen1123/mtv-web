# ☀️ SolarGreen Vietnam - Website Năng Lượng Mặt Trời

Một website hiện đại cho công ty năng lượng mặt trời với giao diện xanh lá, hệ thống quản lý nội dung cho admin, và API đầy đủ.

## 🎨 Tính Năng Chính

### Public (Người Dùng)
- ✅ Trang chủ với sản phẩm nổi bật, dự án, tin tức
- ✅ Xem danh sách sản phẩm và chi tiết sản phẩm
- ✅ Xem hệ thống điện mặt trời (Grid-Tie, Off-Grid, Hybrid)
- ✅ Xem danh sách dự án và chi tiết dự án
- ✅ Xem tin tức và chi tiết bài viết
- ✅ Form liên hệ (gửi tin nhắn, lưu vào database)

### Admin (Quản Lý)
- ✅ Đăng nhập/Đăng xuất với JWT token
- ✅ Dashboard thống kê tổng quan
- ✅ CRUD sản phẩm (tạo, sửa, xóa, upload ảnh)
- ✅ CRUD bài viết (tạo, sửa, xóa, upload ảnh)
- ✅ CRUD dự án (tạo, sửa, xóa, upload ảnh)
- ✅ Quản lý liên hệ từ khách hàng

### Kỹ Thuật
- ✅ Backend: Node.js + Express.js
- ✅ Frontend: EJS templates + HTML + CSS + JavaScript
- ✅ Database: MySQL
- ✅ Authentication: JWT + bcrypt
- ✅ Upload file: Multer
- ✅ Responsive design (Mobile-first)

## 📋 Yêu Cầu Hệ Thống

- Node.js >= 14
- MySQL >= 5.7
- npm hoặc yarn

## 🚀 Hướng Dẫn Cài Đặt

### 1. Clone/Download Project
```bash
git clone <repository-url>
cd web_mtv
```

### 2. Cài Đặt Dependencies
```bash
npm install
```

### 3. Cấu Hình Database

#### Tạo Database
```sql
CREATE DATABASE solar_energy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Chạy Script Tạo Bảng
```bash
# Mở file config/database.sql và chạy trên MySQL client
# Hoặc chạy câu lệnh sau
mysql -u root -p solar_energy < config/database.sql
```

### 4. Cấu Hình Environment

Tạo file `.env` từ `.env.example`:
```bash
cp .env.example .env
```

Chỉnh sửa file `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password_của_bạn
DB_NAME=solar_energy
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
UPLOAD_PATH=./public/uploads
```

### 5. Tạo Thư Mục Upload
```bash
mkdir -p public/uploads
```

### 6. Chạy Server

**Development (với auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 🔑 Thông Tin Đăng Nhập

**Admin Default:**
- Username: `admin`
- Password: `admin123`

> ⚠️ **Bảo mật:** Thay đổi mật khẩu ngay sau khi đăng nhập lần đầu!

## 📱 Các Trang Chính

### Public Pages
- `/` - Trang chủ
- `/products` - Danh sách sản phẩm
- `/products/:id` - Chi tiết sản phẩm
- `/systems` - Hệ thống điện mặt trời
- `/projects` - Danh sách dự án
- `/projects/:id` - Chi tiết dự án
- `/news` - Danh sách tin tức
- `/news/:id` - Chi tiết bài viết
- `/contact` - Trang liên hệ

### Admin Pages
- `/admin/login` - Đăng nhập admin
- `/admin/dashboard` - Dashboard
- `/admin/products` - Quản lý sản phẩm
- `/admin/posts` - Quản lý bài viết
- `/admin/projects` - Quản lý dự án
- `/admin/contacts` - Quản lý liên hệ

## 🔌 API Endpoints

### Public API

**Products:**
```
GET /api/products - Lấy tất cả sản phẩm
GET /api/products/:id - Lấy chi tiết sản phẩm
```

**Posts:**
```
GET /api/posts - Lấy tất cả bài viết
GET /api/posts/:id - Lấy chi tiết bài viết
```

**Projects:**
```
GET /api/projects - Lấy tất cả dự án
GET /api/projects/:id - Lấy chi tiết dự án
```

**Contacts:**
```
POST /api/contacts - Tạo liên hệ mới
Body: {
  "name": "Tên",
  "email": "email@example.com",
  "phone": "0123456789",
  "message": "Tin nhắn"
}
```

### Admin API (Cần Token)

Thêm header: `Authorization: Bearer <token>`

**Products:**
```
POST /api/admin/products - Tạo sản phẩm (multipart/form-data)
PUT /api/admin/products/:id - Sửa sản phẩm
DELETE /api/admin/products/:id - Xóa sản phẩm
```

**Posts:**
```
POST /api/admin/posts - Tạo bài viết
PUT /api/admin/posts/:id - Sửa bài viết
DELETE /api/admin/posts/:id - Xóa bài viết
```

**Projects:**
```
POST /api/admin/projects - Tạo dự án
PUT /api/admin/projects/:id - Sửa dự án
DELETE /api/admin/projects/:id - Xóa dự án
```

**Contacts:**
```
GET /api/admin/contacts - Lấy tất cả liên hệ
DELETE /api/admin/contacts/:id - Xóa liên hệ
```

## 📁 Cấu Trúc Thư Mục

```
web_mtv/
├── config/              # Cấu hình
│   ├── database.js     # Cấu hình MySQL
│   └── database.sql    # Script tạo bảng
├── controllers/         # Xử lý logic
│   ├── authController.js
│   ├── productController.js
│   ├── postController.js
│   ├── projectController.js
│   ├── contactController.js
│   └── viewController.js
├── middleware/          # Middleware
│   └── auth.js         # JWT authentication
├── models/              # Database queries
│   ├── Admin.js
│   ├── Product.js
│   ├── Post.js
│   ├── Project.js
│   └── Contact.js
├── public/              # Static files
│   ├── css/
│   │   ├── style.css   # Main styles
│   │   └── admin.css   # Admin styles
│   ├── js/
│   │   ├── main.js
│   │   ├── contact.js
│   │   ├── admin.js
│   │   ├── admin-login.js
│   │   ├── admin-products.js
│   │   ├── admin-posts.js
│   │   ├── admin-projects.js
│   │   └── admin-contacts.js
│   ├── images/         # Hình ảnh
│   └── uploads/        # Ảnh upload (auto-create)
├── routes/              # Routes
│   ├── pageRoutes.js   # Public pages
│   ├── apiRoutes.js    # Public API
│   ├── adminRoutes.js  # Admin pages
│   └── adminApiRoutes.js # Admin API
├── views/               # EJS templates
│   ├── index.ejs       # Trang chủ
│   ├── products.ejs
│   ├── product-detail.ejs
│   ├── systems.ejs
│   ├── projects.ejs
│   ├── project-detail.ejs
│   ├── news.ejs
│   ├── news-detail.ejs
│   ├── contact.ejs
│   └── admin/          # Admin views
│       ├── login.ejs
│       ├── dashboard.ejs
│       ├── products.ejs
│       ├── posts.ejs
│       ├── projects.ejs
│       └── contacts.ejs
├── app.js              # Main application file
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore
└── README.md           # This file
```

## 🌐 Deploy lên Vercel

### 1. Chuẩn Bị Vercel
```bash
# Cài đặt Vercel CLI
npm install -g vercel

# Đăng nhập Vercel
vercel login
```

### 2. Cấu Hình Environment trên Vercel
```bash
vercel env add DB_HOST
vercel env add DB_USER
vercel env add DB_PASSWORD
vercel env add DB_NAME
vercel env add JWT_SECRET
```

### 3. Deploy
```bash
vercel deploy --prod
```

### 4. Cấu Hình Database
- Sử dụng dịch vụ MySQL ngoài (ví dụ: PlanetScale, AWS RDS, DigitalOcean)
- Cập nhật biến environment trên Vercel

## 🎨 Giao Diện & Màu Sắc

**Tông Màu Chính:**
- 🟢 Primary: `#22c55e` (Xanh lá)
- 🟢 Dark: `#16a34a` (Xanh lá tối)
- 🟢 Light: `#86efac` (Xanh lá nhạt)
- 🟠 Secondary: `#f59e0b` (Cam)
- 🔴 Danger: `#ef4444` (Đỏ)

## 📝 Chú Thích & Dễ Sửa Chữa

- ✅ Code đầy đủ chú thích Tiếng Việt
- ✅ Tách riêng giao diện (views) và logic (controllers)
- ✅ Dễ mở rộng thêm tính năng mới
- ✅ Tuân theo cấu trúc MVC
- ✅ CSS được tổ chức rõ ràng

## 🔒 Bảo Mật

- ✅ Mật khẩu admin được mã hóa bằng bcrypt
- ✅ JWT token cho API
- ✅ Session middleware cho trang admin
- ✅ CORS được cấu hình
- ✅ Sanitize input dữ liệu

## 🐛 Troubleshooting

### Lỗi kết nối database
```
Error: ER_ACCESS_DENIED_FOR_USER
```
→ Kiểm tra username/password trong `.env`

### Upload ảnh không được
```
Error: ENOENT: no such file or directory
```
→ Tạo thư mục: `mkdir -p public/uploads`

### JWT token không hợp lệ
→ Đảm bảo sử dụng token mới từ login

## 📞 Liên Hệ

**SolarGreen Vietnam**
- 📍 123 Nguyễn Huệ, Quận 1, TP.HCM
- 📞 0123-456-789
- 📧 info@solargreenVN.com

## 📄 License

MIT License - Tự do sử dụng và chỉnh sửa

---

**Made with ❤️ by SolarGreen Vietnam** ☀️
