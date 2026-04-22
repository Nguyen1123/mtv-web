const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const postController = require('../controllers/postController');
const projectController = require('../controllers/projectController');
const contactController = require('../controllers/contactController');

// Routes sản phẩm (PUBLIC)
router.get('/products', productController.getAllProducts);
router.get('/products/:id', productController.getProductById);

// Routes bài viết (PUBLIC)
router.get('/posts', postController.getAllPosts);
router.get('/posts/:id', postController.getPostById);

// Routes dự án (PUBLIC)
router.get('/projects', projectController.getAllProjects);
router.get('/projects/:id', projectController.getProjectById);

// Routes liên hệ (PUBLIC)
router.post('/contacts', contactController.createContact);

module.exports = router;
