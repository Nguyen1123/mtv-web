# 📚 Hướng Dẫn Git & GitHub + Vercel Deployment

## 🔗 Kết Nối với GitHub

### 1. Tạo Repository GitHub
- Đăng nhập vào [GitHub](https://github.com)
- Click **"New"** → Tạo repository mới
- Tên: `solar-energy-website`
- Mô tả: `Website năng lượng mặt trời`
- Chọn **Public** hoặc **Private**
- Click **"Create repository"**

### 2. Kết Nối Project với GitHub

```bash
# Vào thư mục project
cd web_mtv

# Khởi tạo git
git init

# Thêm remote (thay YOUR_USERNAME và YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Thêm tất cả files
git add .

# Commit đầu tiên
git commit -m "Initial commit: Solar energy website with admin panel"

# Push lên GitHub (branch main)
git branch -M main
git push -u origin main
```

### 3. Các Lệnh Git Thường Dùng

```bash
# Xem trạng thái
git status

# Xem lịch sử commit
git log --oneline

# Tạo branch mới (cho feature mới)
git checkout -b feature/ten-feature

# Switch giữa các branches
git checkout main

# Merge branch
git checkout main
git merge feature/ten-feature

# Push lên GitHub
git push origin main

# Pull cập nhật từ GitHub
git pull origin main
```

## 🚀 Deploy lên Vercel

### 1. Tạo Tài Khoản Vercel
- Vào [vercel.com](https://vercel.com)
- Click **"Sign Up"**
- Chọn **"Continue with GitHub"**
- Authorize Vercel
- Hoàn tất setup

### 2. Deploy Project

**Cách 1: Từ GitHub UI (Dễ nhất)**
```
1. Vào Vercel dashboard
2. Click "Add New..." → "Project"
3. Chọn GitHub repository bạn vừa tạo
4. Click "Import"
5. Cấu hình environment variables
6. Click "Deploy"
```

**Cách 2: Từ CLI**
```bash
# Cài Vercel CLI
npm install -g vercel

# Đăng nhập
vercel login

# Deploy
vercel
```

### 3. Cấu Hình Environment Variables trên Vercel

1. Vào [Vercel Dashboard](https://vercel.com/dashboard)
2. Chọn project
3. Settings → Environment Variables
4. Thêm các biến:
   - `DB_HOST` = (database host của bạn)
   - `DB_USER` = (username)
   - `DB_PASSWORD` = (password)
   - `DB_NAME` = `solar_energy`
   - `JWT_SECRET` = (secret key dài, random)
   - `NODE_ENV` = `production`

### 4. Cấu Hình Database cho Production

**Khuyến nghị:** Sử dụng dịch vụ MySQL managed

#### Option 1: PlanetScale (Recommended)
```
1. Vào planetscale.com
2. Tạo tài khoản (free tier: 5GB)
3. Tạo database `solar_energy`
4. Lấy connection string
5. Copy vào Vercel environment variables
```

#### Option 2: AWS RDS
```
1. Vào aws.amazon.com
2. Tạo RDS MySQL instance
3. Cấu hình security groups
4. Lấy endpoint
5. Copy vào Vercel environment variables
```

#### Option 3: DigitalOcean
```
1. Tạo tài khoản DigitalOcean
2. Tạo Managed Database (MySQL)
3. Lấy connection string
4. Copy vào Vercel environment variables
```

### 5. Đoạn Script SQL cho Production

```sql
-- Chạy trên database mới (production)
CREATE TABLE admin (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert admin mặc định
INSERT INTO admin (username, password) VALUES 
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMye0iB7Z3PCbmQDKARj.X7pxVy6N3nHKYm');

-- Tạo các bảng khác
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  image VARCHAR(255),
  power VARCHAR(50),
  price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  capacity VARCHAR(50),
  image VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(20),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📊 CI/CD Pipeline (Tự động Deploy)

### Vercel Auto-Deploy
- **Main branch** → Tự động deploy lên production
- **Other branches** → Preview deployments
- Không cần làm gì thêm, Vercel xử lý tự động

### GitHub Actions (Optional)
Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 🔄 Quy Trình Phát Triển

### Khi muốn thêm feature mới:

```bash
# 1. Tạo branch mới
git checkout -b feature/feature-name

# 2. Code & test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Add feature: description"

# 4. Push lên GitHub
git push origin feature/feature-name

# 5. Tạo Pull Request trên GitHub
# (Vercel tự động tạo preview deployment)

# 6. Review & merge
git checkout main
git merge feature/feature-name

# 7. Push lên main (production deploy)
git push origin main
```

## 🔐 Secrets & Environment Variables

### Tránh lộ thông tin nhạy cảm:

1. **Không commit** file `.env` lên GitHub
2. Sử dụng `.env.example` làm template
3. Tất cả secrets → Vercel environment variables
4. Cấu hình `.gitignore`:

```
node_modules/
.env
.DS_Store
*.log
public/uploads/
```

## 📱 Testing Trước Deploy

```bash
# Build production bundle
npm run build

# Hoặc chỉ start server
npm start

# Test tại http://localhost:3000
```

## 🚨 Troubleshooting Deployment

### Build Fail - Module not found
```
✓ Kiểm tra package.json có đầy đủ dependencies
✓ Chạy: npm install
✓ Commit & push lại
```

### Database Connection Error
```
✓ Kiểm tra environment variables
✓ Kiểm tra IP whitelist trên database
✓ Test connection string local trước
```

### Upload ảnh không work
```
✓ Vercel Serverless → không có persistent storage
✓ Dùng: Cloudinary, AWS S3, Firebase Storage
✓ Hoặc dùng Database để lưu base64 images
```

## 💾 Backup & Restore

### Backup Database
```bash
# Dump database
mysqldump -u username -p database_name > backup.sql

# Restore
mysql -u username -p database_name < backup.sql
```

## 📈 Monitoring & Analytics

**Vercel Dashboard:**
- Real-time logs
- Deployment history
- Performance metrics
- Error tracking

**Google Analytics:**
```html
<!-- Thêm vào views/layout.ejs -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

## 🆘 Support & Resources

- **Vercel Docs:** https://vercel.com/docs
- **GitHub Docs:** https://docs.github.com
- **Node.js:** https://nodejs.org/docs
- **Express:** https://expressjs.com

---

**Happy Coding! 🚀** ☀️
