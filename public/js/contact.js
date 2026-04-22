// ===== Contact Form Handler =====

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
      };

      try {
        const response = await fetch('/api/contacts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (response.ok) {
          showMessage(formMessage, 'Gửi liên hệ thành công! Chúng tôi sẽ liên hệ lại ngay.', 'success');
          contactForm.reset();
        } else {
          showMessage(formMessage, data.message || 'Có lỗi xảy ra', 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        showMessage(formMessage, 'Có lỗi khi gửi form', 'error');
      }
    });
  }
});

// Show/Hide message
function showMessage(element, message, type = 'success') {
  if (!element) return;
  element.textContent = message;
  element.className = `form-message ${type}`;
  element.style.display = 'block';
}
