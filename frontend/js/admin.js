function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => section.style.display = 'none');
    document.getElementById(sectionName + '-section').style.display = 'block';
}

function deleteBag(bagId) {
    if (!confirm('Are you sure you want to delete this bag?')) return;
    alert('Bag ' + bagId + ' would be deleted in a real application.');
    // In real app, this would call the API
}

function editBag(bagId) {
    alert('Edit functionality for bag ' + bagId + ' would be implemented here.');
    // In a real application, you would show an edit form with pre-filled data
}

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // For demo purposes, always succeed
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'block';
});

document.getElementById('add-bag-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const bagData = Object.fromEntries(formData);
    
    alert('Bag would be added in real application:\n' + JSON.stringify(bagData, null, 2));
    this.reset();
});

function logout() {
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
}
