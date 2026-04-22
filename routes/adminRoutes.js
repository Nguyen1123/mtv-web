const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const viewController = require('../controllers/viewController');
const { checkAdminSession } = require('../middleware/auth');

// Trang login
router.get('/login', viewController.renderAdminLogin);
router.post('/login', authController.login);

// Logout
router.post('/logout', authController.logout);

// Dashboard (yêu cầu đăng nhập)
router.get('/dashboard', checkAdminSession, viewController.renderAdminDashboard);

// Quản lý sản phẩm
router.get('/products', checkAdminSession, viewController.renderAdminProducts);
router.get('/posts', checkAdminSession, viewController.renderAdminPosts);
router.get('/projects', checkAdminSession, viewController.renderAdminProjects);
router.get('/contacts', checkAdminSession, viewController.renderAdminContacts);

module.exports = router;
