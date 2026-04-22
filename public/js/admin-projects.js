// ===== Admin Projects Management =====

let currentProjectId = null;

document.addEventListener('DOMContentLoaded', () => {
  const addProjectBtn = document.getElementById('addProjectBtn');
  const projectForm = document.getElementById('projectForm');
  const projectModal = document.getElementById('projectModal');

  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
      currentProjectId = null;
      document.getElementById('modalTitle').textContent = 'Thêm Dự Án Mới';
      projectForm.reset();
      openModal('projectModal');
    });
  }

  if (projectForm) {
    projectForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData();
      formData.append('name', document.getElementById('projectName').value);
      formData.append('location', document.getElementById('projectLocation').value);
      formData.append('capacity', document.getElementById('projectCapacity').value);
      formData.append('description', document.getElementById('projectDescription').value);
      
      const imageFile = document.getElementById('projectImage').files[0];
      if (imageFile) {
        formData.append('image', imageFile);
      }

      try {
        const token = getToken();
        const method = currentProjectId ? 'PUT' : 'POST';
        const url = currentProjectId ? `/api/admin/projects/${currentProjectId}` : '/api/admin/projects';

        const response = await fetch(url, {
          method: method,
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok) {
          closeModal('projectModal');
          alert(data.message || 'Lưu thành công!');
          location.reload();
        } else {
          alert(data.message || 'Có lỗi xảy ra');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Có lỗi khi lưu dự án');
      }
    });
  }
});

// Edit project
function editProject(projectId) {
  const row = document.querySelector(`tr[data-id="${projectId}"]`);
  if (!row) return;

  currentProjectId = projectId;
  
  const cells = row.querySelectorAll('td');
  document.getElementById('projectName').value = cells[1].textContent || '';
  document.getElementById('projectLocation').value = cells[2].textContent || '';
  document.getElementById('projectCapacity').value = cells[3].textContent !== 'N/A' ? cells[3].textContent : '';
  document.getElementById('projectImage').value = '';
  
  document.getElementById('modalTitle').textContent = 'Chỉnh Sửa Dự Án';
  openModal('projectModal');
}

// Delete project
function deleteProject(projectId) {
  if (!confirmDelete('dự án này')) return;

  try {
    const token = getToken();

    fetch(`/api/admin/projects/${projectId}`, {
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
      alert('Có lỗi khi xóa dự án');
    });
  } catch (error) {
    console.error('Error:', error);
    alert('Có lỗi khi xóa dự án');
  }
}
