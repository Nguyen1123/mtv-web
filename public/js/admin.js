// ===== Admin Common Functions =====

// Lấy token từ localStorage
function getToken() {
  return localStorage.getItem('token');
}

// Đăng xuất
function logout() {
  fetch('/admin/logout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  })
  .then(response => response.json())
  .then(data => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    window.location.href = '/';
  })
  .catch(error => console.error('Error:', error));
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Close modal khi click outside
document.addEventListener('DOMContentLoaded', () => {
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('.close');

  modals.forEach(modal => {
    window.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  });

  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      const modal = button.closest('.modal');
      if (modal) {
        modal.style.display = 'none';
      }
    });
  });
});

// Show message
function showMessage(element, message, type = 'success') {
  if (!element) return;
  element.textContent = message;
  element.className = `form-message ${type}`;
  element.style.display = 'block';
  setTimeout(() => {
    element.style.display = 'none';
  }, 5000);
}

// Format date
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('vi-VN');
}

// Confirm before delete
function confirmDelete(name) {
  return confirm(`Bạn chắc chắn muốn xóa ${name}?`);
}
