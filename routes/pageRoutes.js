const express = require('express');
const router = express.Router();
const viewController = require('../controllers/viewController');

// Các route render trang
router.get('/', viewController.renderHome);
router.get('/products', viewController.renderProducts);
router.get('/products/:id', viewController.renderProductDetail);
router.get('/systems', viewController.renderSystems);
router.get('/projects', viewController.renderProjects);
router.get('/projects/:id', viewController.renderProjectDetail);
router.get('/news', viewController.renderNews);
router.get('/news/:id', viewController.renderNewsDetail);
router.get('/contact', viewController.renderContact);

module.exports = router;
