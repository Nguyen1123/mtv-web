const Product = require('../models/Product');
const Post = require('../models/Post');
const Project = require('../models/Project');
const Contact = require('../models/Contact');

// Render trang chủ
const renderHome = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    const projects = await Project.getAllProjects();
    const posts = await Post.getAllPosts();
    
    res.render('index', { 
      products: products.slice(0, 6),
      projects: projects.slice(0, 3),
      posts: posts.slice(0, 3)
    });
  } catch (error) {
    console.error('Error renderHome:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang sản phẩm
const renderProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.render('products', { products });
  } catch (error) {
    console.error('Error renderProducts:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render chi tiết sản phẩm
const renderProductDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.getProductById(id);
    
    if (!product) {
      return res.status(404).send('Sản phẩm không tồn tại');
    }
    
    res.render('product-detail', { product });
  } catch (error) {
    console.error('Error renderProductDetail:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang hệ điện mặt trời
const renderSystems = async (req, res) => {
  try {
    res.render('systems');
  } catch (error) {
    console.error('Error renderSystems:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang dự án
const renderProjects = async (req, res) => {
  try {
    const projects = await Project.getAllProjects();
    res.render('projects', { projects });
  } catch (error) {
    console.error('Error renderProjects:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render chi tiết dự án
const renderProjectDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.getProjectById(id);
    
    if (!project) {
      return res.status(404).send('Dự án không tồn tại');
    }
    
    res.render('project-detail', { project });
  } catch (error) {
    console.error('Error renderProjectDetail:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang tin tức
const renderNews = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.render('news', { posts });
  } catch (error) {
    console.error('Error renderNews:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render chi tiết bài viết
const renderNewsDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.getPostById(id);
    
    if (!post) {
      return res.status(404).send('Bài viết không tồn tại');
    }
    
    res.render('news-detail', { post });
  } catch (error) {
    console.error('Error renderNewsDetail:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang liên hệ
const renderContact = (req, res) => {
  try {
    res.render('contact');
  } catch (error) {
    console.error('Error renderContact:', error);
    res.status(500).send('Lỗi server');
  }
};

// Admin views

// Render trang login admin
const renderAdminLogin = (req, res) => {
  try {
    res.render('admin/login');
  } catch (error) {
    console.error('Error renderAdminLogin:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render dashboard admin
const renderAdminDashboard = async (req, res) => {
  try {
    const productCount = (await Product.getAllProducts()).length;
    const postCount = (await Post.getAllPosts()).length;
    const projectCount = (await Project.getAllProjects()).length;
    const contactCount = (await Contact.getAllContacts()).length;
    
    res.render('admin/dashboard', { 
      productCount,
      postCount,
      projectCount,
      contactCount,
      admin: req.session.adminUsername
    });
  } catch (error) {
    console.error('Error renderAdminDashboard:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang quản lý sản phẩm
const renderAdminProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.render('admin/products', { products, admin: req.session.adminUsername });
  } catch (error) {
    console.error('Error renderAdminProducts:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang quản lý bài viết
const renderAdminPosts = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.render('admin/posts', { posts, admin: req.session.adminUsername });
  } catch (error) {
    console.error('Error renderAdminPosts:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang quản lý dự án
const renderAdminProjects = async (req, res) => {
  try {
    const projects = await Project.getAllProjects();
    res.render('admin/projects', { projects, admin: req.session.adminUsername });
  } catch (error) {
    console.error('Error renderAdminProjects:', error);
    res.status(500).send('Lỗi server');
  }
};

// Render trang quản lý liên hệ
const renderAdminContacts = async (req, res) => {
  try {
    const contacts = await Contact.getAllContacts();
    res.render('admin/contacts', { contacts, admin: req.session.adminUsername });
  } catch (error) {
    console.error('Error renderAdminContacts:', error);
    res.status(500).send('Lỗi server');
  }
};

module.exports = {
  renderHome,
  renderProducts,
  renderProductDetail,
  renderSystems,
  renderProjects,
  renderProjectDetail,
  renderNews,
  renderNewsDetail,
  renderContact,
  renderAdminLogin,
  renderAdminDashboard,
  renderAdminProducts,
  renderAdminPosts,
  renderAdminProjects,
  renderAdminContacts
};
