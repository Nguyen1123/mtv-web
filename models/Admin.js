const pool = require('../config/database');

// Lấy admin theo username
const getAdminByUsername = async (username) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM admin WHERE username = ?', [username]);
    connection.release();
    return rows[0];
  } catch (error) {
    console.error('Error getAdminByUsername:', error);
    throw error;
  }
};

module.exports = {
  getAdminByUsername
};
