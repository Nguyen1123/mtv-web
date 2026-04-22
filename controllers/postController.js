const Post = require('../models/Post');

// Lấy tất cả bài viết (PUBLIC)
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.json(posts);
  } catch (error) {
    console.error('Error getAllPosts:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy bài viết theo ID (PUBLIC)
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.getPostById(id);
    
    if (!post) {
      return res.status(404).json({ message: 'Bài viết không tồn tại' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Error getPostById:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo bài viết (ADMIN)
const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !content) {
      return res.status(400).json({ message: 'Tiêu đề và nội dung không được để trống' });
    }

    const result = await Post.createPost(title, content, image);
    
    res.status(201).json({ 
      message: 'Tạo bài viết thành công',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error createPost:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật bài viết (ADMIN)
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    
    // Lấy bài viết cũ
    const oldPost = await Post.getPostById(id);
    
    if (!oldPost) {
      return res.status(404).json({ message: 'Bài viết không tồn tại' });
    }

    // Nếu có upload ảnh mới thì dùng ảnh mới, ngược lại dùng ảnh cũ
    const image = req.file ? req.file.filename : oldPost.image;

    const result = await Post.updatePost(id, title, content, image);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Bài viết không tồn tại' });
    }

    res.json({ message: 'Cập nhật bài viết thành công' });
  } catch (error) {
    console.error('Error updatePost:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa bài viết (ADMIN)
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Post.deletePost(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Bài viết không tồn tại' });
    }

    res.json({ message: 'Xóa bài viết thành công' });
  } catch (error) {
    console.error('Error deletePost:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
