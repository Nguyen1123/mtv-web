const pool = require('../config/database');

// Lấy tất cả bài viết
const getAllPosts = async () => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM posts ORDER BY created_at DESC');
    connection.release();
    return rows;
  } catch (error) {
    console.error('Error getAllPosts:', error);
    throw error;
  }
};

// Lấy bài viết theo ID
const getPostById = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM posts WHERE id = ?', [id]);
    connection.release();
    return rows[0];
  } catch (error) {
    console.error('Error getPostById:', error);
    throw error;
  }
};

// Thêm bài viết
const createPost = async (title, content, image) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO posts (title, content, image) VALUES (?, ?, ?)',
      [title, content, image]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error createPost:', error);
    throw error;
  }
};

// Cập nhật bài viết
const updatePost = async (id, title, content, image) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?',
      [title, content, image, id]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error updatePost:', error);
    throw error;
  }
};

// Xóa bài viết
const deletePost = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM posts WHERE id = ?', [id]);
    connection.release();
    return result;
  } catch (error) {
    console.error('Error deletePost:', error);
    throw error;
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
