const Product = require('../models/Product');

// Lấy tất cả sản phẩm (PUBLIC)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error('Error getAllProducts:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy sản phẩm theo ID (PUBLIC)
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.getProductById(id);
    
    if (!product) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error getProductById:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo sản phẩm (ADMIN)
const createProduct = async (req, res) => {
  try {
    const { name, description, power, price } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name) {
      return res.status(400).json({ message: 'Tên sản phẩm không được để trống' });
    }

    const result = await Product.createProduct(name, description, image, power, price);
    
    res.status(201).json({ 
      message: 'Tạo sản phẩm thành công',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error createProduct:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật sản phẩm (ADMIN)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, power, price } = req.body;
    
    // Lấy sản phẩm cũ
    const oldProduct = await Product.getProductById(id);
    
    if (!oldProduct) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }

    // Nếu có upload ảnh mới thì dùng ảnh mới, ngược lại dùng ảnh cũ
    const image = req.file ? req.file.filename : oldProduct.image;

    const result = await Product.updateProduct(id, name, description, image, power, price);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }

    res.json({ message: 'Cập nhật sản phẩm thành công' });
  } catch (error) {
    console.error('Error updateProduct:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa sản phẩm (ADMIN)
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Product.deleteProduct(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }

    res.json({ message: 'Xóa sản phẩm thành công' });
  } catch (error) {
    console.error('Error deleteProduct:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
