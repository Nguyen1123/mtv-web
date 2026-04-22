# 📖 API Documentation

## 🔑 Authentication

### Đăng Nhập Admin
```
POST /admin/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}

Response 200 OK:
{
  "message": "Đăng nhập thành công",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": 1,
    "username": "admin"
  }
}
```

### Đăng Xuất Admin
```
POST /admin/logout
Authorization: Bearer <token>

Response 200 OK:
{
  "message": "Đăng xuất thành công"
}
```

---

## 📦 Sản Phẩm API

### Lấy Tất Cả Sản Phẩm
```
GET /api/products

Response 200 OK:
[
  {
    "id": 1,
    "name": "Tấm Pin Mặt Trời 400W",
    "description": "Pin mặt trời công suất cao...",
    "image": "filename.jpg",
    "power": "400W",
    "price": 5000000,
    "created_at": "2024-04-20T10:30:00Z",
    "updated_at": "2024-04-20T10:30:00Z"
  },
  ...
]
```

### Lấy Chi Tiết Sản Phẩm
```
GET /api/products/:id

Response 200 OK:
{
  "id": 1,
  "name": "Tấm Pin Mặt Trời 400W",
  "description": "Pin mặt trời công suất cao...",
  "image": "filename.jpg",
  "power": "400W",
  "price": 5000000,
  "created_at": "2024-04-20T10:30:00Z",
  "updated_at": "2024-04-20T10:30:00Z"
}
```

### Tạo Sản Phẩm (ADMIN)
```
POST /api/admin/products
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Tên Sản Phẩm",
  "description": "Mô tả chi tiết",
  "power": "400W",
  "price": 5000000,
  "image": <file> (optional)
}

Response 201 Created:
{
  "message": "Tạo sản phẩm thành công",
  "id": 2
}
```

### Sửa Sản Phẩm (ADMIN)
```
PUT /api/admin/products/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Tên Sản Phẩm (cập nhật)",
  "description": "Mô tả mới",
  "power": "450W",
  "price": 5500000,
  "image": <file> (optional)
}

Response 200 OK:
{
  "message": "Cập nhật sản phẩm thành công"
}
```

### Xóa Sản Phẩm (ADMIN)
```
DELETE /api/admin/products/:id
Authorization: Bearer <token>

Response 200 OK:
{
  "message": "Xóa sản phẩm thành công"
}
```

---

## 📰 Bài Viết API

### Lấy Tất Cả Bài Viết
```
GET /api/posts

Response 200 OK:
[
  {
    "id": 1,
    "title": "Tiêu đề bài viết",
    "content": "Nội dung bài viết...",
    "image": "filename.jpg",
    "created_at": "2024-04-20T10:30:00Z",
    "updated_at": "2024-04-20T10:30:00Z"
  },
  ...
]
```

### Lấy Chi Tiết Bài Viết
```
GET /api/posts/:id

Response 200 OK:
{
  "id": 1,
  "title": "Tiêu đề bài viết",
  "content": "Nội dung bài viết...",
  "image": "filename.jpg",
  "created_at": "2024-04-20T10:30:00Z",
  "updated_at": "2024-04-20T10:30:00Z"
}
```

### Tạo Bài Viết (ADMIN)
```
POST /api/admin/posts
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Tiêu đề bài viết",
  "content": "Nội dung bài viết",
  "image": <file> (optional)
}

Response 201 Created:
{
  "message": "Tạo bài viết thành công",
  "id": 2
}
```

### Sửa Bài Viết (ADMIN)
```
PUT /api/admin/posts/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Tiêu đề mới",
  "content": "Nội dung mới",
  "image": <file> (optional)
}

Response 200 OK:
{
  "message": "Cập nhật bài viết thành công"
}
```

### Xóa Bài Viết (ADMIN)
```
DELETE /api/admin/posts/:id
Authorization: Bearer <token>

Response 200 OK:
{
  "message": "Xóa bài viết thành công"
}
```

---

## 🏢 Dự Án API

### Lấy Tất Cả Dự Án
```
GET /api/projects

Response 200 OK:
[
  {
    "id": 1,
    "name": "Tên dự án",
    "location": "Địa điểm",
    "capacity": "100kWp",
    "image": "filename.jpg",
    "description": "Mô tả dự án",
    "created_at": "2024-04-20T10:30:00Z",
    "updated_at": "2024-04-20T10:30:00Z"
  },
  ...
]
```

### Lấy Chi Tiết Dự Án
```
GET /api/projects/:id

Response 200 OK:
{
  "id": 1,
  "name": "Tên dự án",
  "location": "Địa điểm",
  "capacity": "100kWp",
  "image": "filename.jpg",
  "description": "Mô tả dự án",
  "created_at": "2024-04-20T10:30:00Z",
  "updated_at": "2024-04-20T10:30:00Z"
}
```

### Tạo Dự Án (ADMIN)
```
POST /api/admin/projects
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Tên dự án",
  "location": "Địa điểm",
  "capacity": "100kWp",
  "description": "Mô tả dự án",
  "image": <file> (optional)
}

Response 201 Created:
{
  "message": "Tạo dự án thành công",
  "id": 2
}
```

### Sửa Dự Án (ADMIN)
```
PUT /api/admin/projects/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Tên dự án mới",
  "location": "Địa điểm mới",
  "capacity": "150kWp",
  "description": "Mô tả mới",
  "image": <file> (optional)
}

Response 200 OK:
{
  "message": "Cập nhật dự án thành công"
}
```

### Xóa Dự Án (ADMIN)
```
DELETE /api/admin/projects/:id
Authorization: Bearer <token>

Response 200 OK:
{
  "message": "Xóa dự án thành công"
}
```

---

## 📞 Liên Hệ API

### Tạo Liên Hệ (PUBLIC)
```
POST /api/contacts
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "email@example.com",
  "phone": "0123456789",
  "message": "Tôi muốn tư vấn về hệ thống điện mặt trời"
}

Response 201 Created:
{
  "message": "Gửi liên hệ thành công"
}
```

### Lấy Tất Cả Liên Hệ (ADMIN)
```
GET /api/admin/contacts
Authorization: Bearer <token>

Response 200 OK:
[
  {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "email@example.com",
    "phone": "0123456789",
    "message": "Tôi muốn tư vấn...",
    "created_at": "2024-04-20T10:30:00Z"
  },
  ...
]
```

### Xóa Liên Hệ (ADMIN)
```
DELETE /api/admin/contacts/:id
Authorization: Bearer <token>

Response 200 OK:
{
  "message": "Xóa liên hệ thành công"
}
```

---

## ❌ Error Response

### 400 Bad Request
```json
{
  "message": "Tên sản phẩm không được để trống"
}
```

### 401 Unauthorized
```json
{
  "message": "Token không tồn tại"
}
```

### 403 Forbidden
```json
{
  "message": "Token không hợp lệ"
}
```

### 404 Not Found
```json
{
  "message": "Sản phẩm không tồn tại"
}
```

### 500 Internal Server Error
```json
{
  "message": "Lỗi server"
}
```

---

## 🔐 Headers Yêu Cầu

### Content-Type
```
Content-Type: application/json (POST, PUT)
Content-Type: multipart/form-data (Upload file)
```

### Authorization (Cho Admin API)
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📝 Ví Dụ cURL

### Lấy tất cả sản phẩm
```bash
curl -X GET http://localhost:3000/api/products
```

### Tạo sản phẩm
```bash
curl -X POST http://localhost:3000/api/admin/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "name=Sản phẩm mới" \
  -F "description=Mô tả" \
  -F "power=400W" \
  -F "price=5000000" \
  -F "image=@/path/to/image.jpg"
```

### Xóa sản phẩm
```bash
curl -X DELETE http://localhost:3000/api/admin/products/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🧪 Testing API

**Công cụ:**
- Postman: https://www.postman.com
- Insomnia: https://insomnia.rest
- Thunder Client: VS Code extension

**Collection Postman:**
Tạo file `postman_collection.json` để import vào Postman.

---

**API Documentation v1.0** ☀️
