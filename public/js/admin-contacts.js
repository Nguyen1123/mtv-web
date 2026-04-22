// ===== Admin Contacts Management =====

// Delete contact
function deleteContact(contactId) {
  if (!confirmDelete('liên hệ này')) return;

  try {
    const token = getToken();

    fetch(`/api/admin/contacts/${contactId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(response => response.json())
    .then(data => {
      alert(data.message || 'Xóa thành công!');
      location.reload();
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Có lỗi khi xóa liên hệ');
    });
  } catch (error) {
    console.error('Error:', error);
    alert('Có lỗi khi xóa liên hệ');
  }
}

// Show full message
function showMessage(contactId, message) {
  document.getElementById('messageContent').textContent = message;
  openModal('messageModal');
}

// Close message modal
function closeMessageModal() {
  closeModal('messageModal');
}
