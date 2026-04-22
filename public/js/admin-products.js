// ===== Admin Products Management =====

let currentProductId = null;

document.addEventListener('DOMContentLoaded', () => {
  const addProductBtn = document.getElementById('addProductBtn');
  const productForm = document.getElementById('productForm');
  const productModal = document.getElementById('productModal');

  if (addProductBtn) {
    addProductBtn.addEventListener('click', () => {
      currentProductId = null;
      document.getElementById('modalTitle').textContent = 'Thêm Sản Phẩm Mới';
      productForm.reset();
      openModal('productModal');
    });
  }

  if (productForm) {
    productForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData();
      formData.append('name', document.getElementById('productName').value);
      formData.append('description', document.getElementById('productDescription').value);
      formData.append('power', document.getElementById('productPower').value);
      formData.append('price', document.getElementById('productPrice').value);
      
      const imageFile = document.getElementById('productImage').files[0];
      if (imageFile) {
        formData.append('image', imageFile);
      }

      try {
        const token = getToken();
        const method = currentProductId ? 'PUT' : 'POST';
        const url = currentProductId ? `/api/admin/products/${currentProductId}` : '/api/admin/products';

        const response = await fetch(url, {
          method: method,
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });

        const data = await response.json();

        if (response.ok) {
          closeModal('productModal');
          alert(data.message || 'Lưu thành công!');
          location.reload();
        } else {
          alert(data.message || 'Có lỗi xảy ra');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Có lỗi khi lưu sản phẩm');
      }
    });
  }
});

// Edit product
function editProduct(productId) {
  const row = document.querySelector(`tr[data-id="${productId}"]`);
  if (!row) return;

  currentProductId = productId;
  
  const cells = row.querySelectorAll('td');
  document.getElementById('productName').value = cells[1].textContent || '';
  document.getElementById('productPower').value = cells[2].textContent !== 'N/A' ? cells[2].textContent : '';
  document.getElementById('productPrice').value = cells[3].textContent !== 'N/A' ? cells[3].textContent : '';
  document.getElementById('productImage').value = '';
  
  document.getElementById('modalTitle').textContent = 'Chỉnh Sửa Sản Phẩm';
  openModal('productModal');
}

// Delete product
function deleteProduct(productId) {
  if (!confirmDelete('sản phẩm này')) return;

  try {
    const token = getToken();

    fetch(`/api/admin/products/${productId}`, {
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
      alert('Có lỗi khi xóa sản phẩm');
    });
  } catch (error) {
    console.error('Error:', error);
    alert('Có lỗi khi xóa sản phẩm');
  }
}
