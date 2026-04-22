const Contact = require('../models/Contact');

// Lấy tất cả liên hệ (ADMIN)
const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.getAllContacts();
    res.json(contacts);
  } catch (error) {
    console.error('Error getAllContacts:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Tạo liên hệ (PUBLIC)
const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ message: 'Tên, số điện thoại và tin nhắn không được để trống' });
    }

    const result = await Contact.createContact(name, email, phone, message);
    
    res.status(201).json({ 
      message: 'Gửi liên hệ thành công'
    });
  } catch (error) {
    console.error('Error createContact:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xóa liên hệ (ADMIN)
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Contact.deleteContact(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Liên hệ không tồn tại' });
    }

    res.json({ message: 'Xóa liên hệ thành công' });
  } catch (error) {
    console.error('Error deleteContact:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

module.exports = {
  getAllContacts,
  createContact,
  deleteContact
};
