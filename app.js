require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const cors = require('cors');

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
  secret: process.env.JWT_SECRET || 'secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ===== Routes =====

// Public routes - Pages
app.use('/', require('./routes/pageRoutes'));

// Public routes - API
app.use('/api', require('./routes/apiRoutes'));

// Admin routes - Pages
app.use('/admin', require('./routes/adminRoutes'));

// Admin routes - API
app.use('/api/admin', require('./routes/adminApiRoutes'));

// ===== Error Handling =====
app.use((req, res) => {
  res.status(404).send('Trang không tồn tại');
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Lỗi server' });
});

// ===== Server =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
  console.log(`📊 Admin login: http://localhost:${PORT}/admin/login`);
});
