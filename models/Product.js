const pool = require('../config/database');

// Lấy tất cả sản phẩm
const getAllProducts = async () => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM products ORDER BY created_at DESC');
    connection.release();
    return rows;
  } catch (error) {
    console.error('Error getAllProducts:', error);
    throw error;
  }
};

// Lấy sản phẩm theo ID
const getProductById = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM products WHERE id = ?', [id]);
    connection.release();
    return rows[0];
  } catch (error) {
    console.error('Error getProductById:', error);
    throw error;
  }
};

// Thêm sản phẩm
const createProduct = async (name, description, image, power, price) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO products (name, description, image, power, price) VALUES (?, ?, ?, ?, ?)',
      [name, description, image, power, price]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error createProduct:', error);
    throw error;
  }
};

// Cập nhật sản phẩm
const updateProduct = async (id, name, description, image, power, price) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'UPDATE products SET name = ?, description = ?, image = ?, power = ?, price = ? WHERE id = ?',
      [name, description, image, power, price, id]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error updateProduct:', error);
    throw error;
  }
};

// Xóa sản phẩm
const deleteProduct = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM products WHERE id = ?', [id]);
    connection.release();
    return result;
  } catch (error) {
    console.error('Error deleteProduct:', error);
    throw error;
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
