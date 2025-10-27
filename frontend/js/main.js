// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

const api = {
  async getBags(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_BASE_URL}/bags?${queryParams}`);
    return await response.json();
  },

  async getBag(id) {
    const response = await fetch(`${API_BASE_URL}/bags/${id}`);
    return await response.json();
  },

  async getBrands() {
    const response = await fetch(`${API_BASE_URL}/bags/brands`);
    return await response.json();
  }
};

// Update bag display function
async function displayBags(filter = 'all') {
  const bagsGrid = document.querySelector('.bags-grid');
  bagsGrid.innerHTML = '<div class="loading">Loading bags...</div>';
  
  try {
    const filters = {};
    if (filter !== 'all') filters.brand = filter;
    
    // For demo purposes, show sample data if API is not available
    let data;
    try {
      data = await api.getBags(filters);
    } catch (error) {
      // Fallback sample data
      data = {
        bags: [
          {
            _id: '1',
            name: 'Chanel Classic Flap Bag',
            brand: 'chanel',
            price: 5200,
            condition: 'excellent',
            status: 'available',
            description: 'Beautiful classic flap bag in excellent condition. Authentic Chanel with original packaging.',
            images: [{ url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1935&q=80' }]
          },
          {
            _id: '2',
            name: 'Hermès Birkin 30',
            brand: 'hermes',
            price: 12000,
            condition: 'very-good',
            status: 'available',
            description: 'Gorgeous Hermès Birkin 30 in black leather. Includes dust bag and authenticity card.',
            images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1887&q=80' }]
          }
        ]
      };
    }
    
    if (data.bags.length === 0) {
      bagsGrid.innerHTML = '<div class="no-bags">No bags found matching your criteria.</div>';
      return;
    }
    
    bagsGrid.innerHTML = '';
    
    data.bags.forEach(bag => {
      const bagCard = document.createElement('div');
      bagCard.className = 'bag-card';
      bagCard.innerHTML = `
        <div class="bag-image">
          <img src="${bag.images[0]?.url || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1935&q=80'}" alt="${bag.name}">
          <div class="bag-condition">${bag.condition}</div>
        </div>
        <div class="bag-info">
          <h3>${bag.name}</h3>
          <div class="bag-brand">${bag.brand}</div>
          <div class="bag-price">$${bag.price.toLocaleString()}</div>
          <div class="bag-description">${bag.description.substring(0, 100)}...</div>
          <span class="bag-status ${bag.status}">${bag.status}</span>
          <button class="btn view-details" data-id="${bag._id}">View Details</button>
        </div>
      `;
      bagsGrid.appendChild(bagCard);
    });
    
    document.querySelectorAll('.view-details').forEach(button => {
      button.addEventListener('click', function() {
        const bagId = this.getAttribute('data-id');
        viewBagDetails(bagId);
      });
    });
    
  } catch (error) {
    console.error('Error loading bags:', error);
    bagsGrid.innerHTML = '<div class="error">Error loading bags. Please try again later.</div>';
  }
}

function viewBagDetails(bagId) {
  alert('Bag details for ID: ' + bagId + '\n\nIn a real application, this would show detailed information about the bag.');
}

function attachFilterListeners() {
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      const filter = this.getAttribute('data-filter');
      displayBags(filter);
    });
  });
}

// Mobile menu functionality
document.querySelector('.mobile-menu').addEventListener('click', function() {
  document.querySelector('nav ul').classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelector('nav ul').classList.remove('active');
  });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  this.reset();
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if(targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if(targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
  displayBags();
  attachFilterListeners();
});
