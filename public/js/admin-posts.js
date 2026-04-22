// ===== Admin Posts Management =====

let currentPostId = null;

document.addEventListener('DOMContentLoaded', () => {
  const addPostBtn = document.getElementById('addPostBtn');
  const postForm = document.getElementById('postForm');
  const postModal = document.getElementById('postModal');

  if (addPostBtn) {
    addPostBtn.addEventListener('click', () => {
      currentPostId = null;
      document.getElementById('modalTitle').textContent = 'Viết Bài Viết Mới';
      postForm.reset();
      openModal('postModal');
    });
  }

  if (postForm) {
    postForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData();
      formData.append('title', document.getElementById('postTitle').value);
      formData.append('content', document.getElementById('postContent').value);
      
      const imageFile = document.getElementById('postImage').files[0];
      if (imageFile) {
        formData.append('image', imageFile);
      }

      try {
        const token = getToken();
        const method = currentPostId ? 'PUT' : 'POST';
        const url = currentPostId ? `/api/admin/posts/${currentPostId}` : '/api/admin/posts';

        const response = await fetch(url, {
          method: method,
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok) {
          closeModal('postModal');
          alert(data.message || 'Lưu thành công!');
          location.reload();
        } else {
          alert(data.message || 'Có lỗi xảy ra');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Có lỗi khi lưu bài viết');
      }
    });
  }
});

// Edit post
function editPost(postId) {
  const row = document.querySelector(`tr[data-id="${postId}"]`);
  if (!row) return;

  currentPostId = postId;
  
  const cells = row.querySelectorAll('td');
  document.getElementById('postTitle').value = cells[1].textContent || '';
  document.getElementById('postImage').value = '';
  
  document.getElementById('modalTitle').textContent = 'Chỉnh Sửa Bài Viết';
  openModal('postModal');
}

// Delete post
function deletePost(postId) {
  if (!confirmDelete('bài viết này')) return;

  try {
    const token = getToken();

    fetch(`/api/admin/posts/${postId}`, {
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
      alert('Có lỗi khi xóa bài viết');
    });
  } catch (error) {
    console.error('Error:', error);
    alert('Có lỗi khi xóa bài viết');
  }
}
