// ===== Admin Login Handler =====

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginMessage = document.getElementById('loginMessage');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value
      };

      try {
        const response = await fetch('/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
          // Lưu token vào localStorage
          localStorage.setItem('token', data.token);
          localStorage.setItem('admin', JSON.stringify(data.admin));
          
          showMessage(loginMessage, 'Đăng nhập thành công!', 'success');
          
          // Redirect đến dashboard sau 1 giây
          setTimeout(() => {
            window.location.href = '/admin/dashboard';
          }, 1000);
        } else {
          showMessage(loginMessage, data.message || 'Đăng nhập thất bại', 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        showMessage(loginMessage, 'Có lỗi khi đăng nhập', 'error');
      }
    });
  }
});

// Show message
function showMessage(element, message, type = 'success') {
  if (!element) return;
  element.textContent = message;
  element.className = `form-message ${type}`;
  element.style.display = 'block';
}
