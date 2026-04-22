const pool = require('../config/database');

// Lấy tất cả dự án
const getAllProjects = async () => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM projects ORDER BY created_at DESC');
    connection.release();
    return rows;
  } catch (error) {
    console.error('Error getAllProjects:', error);
    throw error;
  }
};

// Lấy dự án theo ID
const getProjectById = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM projects WHERE id = ?', [id]);
    connection.release();
    return rows[0];
  } catch (error) {
    console.error('Error getProjectById:', error);
    throw error;
  }
};

// Thêm dự án
const createProject = async (name, location, capacity, image, description) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO projects (name, location, capacity, image, description) VALUES (?, ?, ?, ?, ?)',
      [name, location, capacity, image, description]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error createProject:', error);
    throw error;
  }
};

// Cập nhật dự án
const updateProject = async (id, name, location, capacity, image, description) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'UPDATE projects SET name = ?, location = ?, capacity = ?, image = ?, description = ? WHERE id = ?',
      [name, location, capacity, image, description, id]
    );
    connection.release();
    return result;
  } catch (error) {
    console.error('Error updateProject:', error);
    throw error;
  }
};

// Xóa dự án
const deleteProject = async (id) => {
  try {
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM projects WHERE id = ?', [id]);
    connection.release();
    return result;
  } catch (error) {
    console.error('Error deleteProject:', error);
    throw error;
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};
