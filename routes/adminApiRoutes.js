const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const productController = require('../controllers/productController');
const postController = require('../controllers/postController');
const projectController = require('../controllers/projectController');
const contactController = require('../controllers/contactController');
const { verifyToken } = require('../middleware/auth');

// Cấu hình multer cho upload file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// ===== ADMIN ROUTES (require token) =====

// Sản phẩm
router.post('/products', verifyToken, upload.single('image'), productController.createProduct);
router.put('/products/:id', verifyToken, upload.single('image'), productController.updateProduct);
router.delete('/products/:id', verifyToken, productController.deleteProduct);

// Bài viết
router.post('/posts', verifyToken, upload.single('image'), postController.createPost);
router.put('/posts/:id', verifyToken, upload.single('image'), postController.updatePost);
router.delete('/posts/:id', verifyToken, postController.deletePost);

// Dự án
router.post('/projects', verifyToken, upload.single('image'), projectController.createProject);
router.put('/projects/:id', verifyToken, upload.single('image'), projectController.updateProject);
router.delete('/projects/:id', verifyToken, projectController.deleteProject);

// Liên hệ (admin xem)
router.get('/contacts', verifyToken, contactController.getAllContacts);
router.delete('/contacts/:id', verifyToken, contactController.deleteContact);

module.exports = router;
