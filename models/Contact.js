const pool = require('../config/database');

// Lấy tất cả liên hệ
const getAllContacts = async () => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM contacts ORDER BY created_at DESC');
    connection.release();
    return rows;
  } catch (error) {
    console.error('Error getAllContacts:', error);
    throw error;
  }
};

// Thêm liên hệ
const createContact = async (name, email, phone, message) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)',
      [name, email, phone, message]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error createContact:', error);
    throw error;
  }
};

// Xóa liên hệ
const deleteContact = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM contacts WHERE id = ?', [id]);
    connection.release();
    return result;
  } catch (error) {
    console.error('Error deleteContact:', error);
    throw error;
  }
};

module.exports = {
  getAllContacts,
  createContact,
  deleteContact
};
