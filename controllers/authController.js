const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// Login admin
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username và password không được để trống' });
    }

    // Lấy admin từ DB
    const admin = await Admin.getAdminByUsername(username);
    
    if (!admin) {
      return res.status(401).json({ message: 'Username hoặc password không đúng' });
    }

    // So sánh password
    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Username hoặc password không đúng' });
    }

    // Tạo JWT token
    const token = jwt.sign({ id: admin.id, username: admin.username }, process.env.JWT_SECRET, {
      expiresIn: '24h'
    });

    // Lưu session
    req.session.adminId = admin.id;
    req.session.adminUsername = admin.username;

    return res.json({ 
      message: 'Đăng nhập thành công',
      token: token,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (error) {
    console.error('Error login:', error);
    return res.status(500).json({ message: 'Lỗi server' });
  }
};

// Logout admin
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Lỗi logout' });
    }
    return res.json({ message: 'Đăng xuất thành công' });
  });
};

// Lấy thông tin admin hiện tại
const getCurrentAdmin = (req, res) => {
  if (!req.admin) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  res.json({ admin: req.admin });
};

module.exports = {
  login,
  logout,
  getCurrentAdmin
};
