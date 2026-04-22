const Project = require('../models/Project');

// Lấy tất cả dự án (PUBLIC)
const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.getAllProjects();
    res.json(projects);
  } catch (error) {
    console.error('Error getAllProjects:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Lấy dự án theo ID (PUBLIC)
const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.getProjectById(id);
    
    if (!project) {
      return res.status(404).json({ message: 'Dự án không tồn tại' });
    }
    
    res.json(project);
  } catch (error) {
    console.error('Error getProjectById:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo dự án (ADMIN)
const createProject = async (req, res) => {
  try {
    const { name, location, capacity, description } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || !location) {
      return res.status(400).json({ message: 'Tên và vị trí dự án không được để trống' });
    }

    const result = await Project.createProject(name, location, capacity, image, description);
    
    res.status(201).json({ 
      message: 'Tạo dự án thành công',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error createProject:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Cập nhật dự án (ADMIN)
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, capacity, description } = req.body;
    
    // Lấy dự án cũ
    const oldProject = await Project.getProjectById(id);
    
    if (!oldProject) {
      return res.status(404).json({ message: 'Dự án không tồn tại' });
    }

    // Nếu có upload ảnh mới thì dùng ảnh mới, ngược lại dùng ảnh cũ
    const image = req.file ? req.file.filename : oldProject.image;

    const result = await Project.updateProject(id, name, location, capacity, image, description);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Dự án không tồn tại' });
    }

    res.json({ message: 'Cập nhật dự án thành công' });
  } catch (error) {
    console.error('Error updateProject:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa dự án (ADMIN)
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Project.deleteProject(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Dự án không tồn tại' });
    }

    res.json({ message: 'Xóa dự án thành công' });
  } catch (error) {
    console.error('Error deleteProject:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};
