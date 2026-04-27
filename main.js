// =====================================================
//  SHOPZONE - main.js
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Price Range Slider ----
  const range = document.getElementById('priceRange');
  const priceVal = document.getElementById('priceVal');
  if (range && priceVal) {
    range.addEventListener('input', () => {
      priceVal.textContent = '$' + range.value;
    });
  }

  // ---- Tabs (Deals filter) ----
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // ---- View Toggle (Grid / List) ----
  const viewBtns = document.querySelectorAll('.view-btn');
  const grid = document.getElementById('productGrid');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.querySelector('.fa-list') && grid) {
        grid.style.gridTemplateColumns = '1fr';
      } else if (grid) {
        grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
      }
    });
  });

  // ---- Wishlist Toggle ----
  const wishBtns = document.querySelectorAll('.card-wish');
  wishBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon.style.color = '#e53935';
        showToast('Added to wishlist!');
      } else {
        icon.style.color = '';
        showToast('Removed from wishlist.');
      }
    });
  });

  // ---- Add to Cart ----
  const cartBtns = document.querySelectorAll('.add-cart-btn');
  let cartCount = 5;
  const cartBadge = document.querySelector('.action-btn .badge');
  cartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartBadge) cartBadge.textContent = cartCount;
      btn.textContent = '✓ Added!';
      btn.style.background = 'var(--green)';
      btn.style.color = 'white';
      btn.style.borderColor = 'var(--green)';
      showToast('Item added to cart!');
      setTimeout(() => {
        btn.innerHTML = '<i class="fa fa-cart-plus"></i> Add to Cart';
        btn.style.background = '';
        btn.style.color = '';
        btn.style.borderColor = '';
      }, 2000);
    });
  });

  // ---- Category Dropdown stays open on click (mobile friendly) ----
  const catBtn = document.querySelector('.cat-btn');
  const catDropdown = document.querySelector('.cat-dropdown');
  if (catBtn && catDropdown) {
    catBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      catDropdown.style.display =
        catDropdown.style.display === 'block' ? 'none' : 'block';
    });
    document.addEventListener('click', () => {
      catDropdown.style.display = 'none';
    });
  }

  // ---- Scroll to Top Button ----
  const scrollBtn = document.createElement('button');
  scrollBtn.id = 'scrollTop';
  scrollBtn.innerHTML = '<i class="fa fa-arrow-up"></i>';
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Toast Notification ----
  function showToast(message) {
    // Remove existing toast
    const old = document.querySelector('.toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 80px;
      right: 28px;
      background: #1c1c2e;
      color: white;
      padding: 12px 22px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      z-index: 9999;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      animation: fadeInUp 0.3s ease;
      border-left: 4px solid #1a73e8;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  // ---- Active Nav Link ----
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // ---- Search Bar Focus Effect ----
  const searchBar = document.querySelector('.search-bar');
  const searchInput = document.querySelector('.search-bar input');
  if (searchInput && searchBar) {
    searchInput.addEventListener('focus', () => {
      searchBar.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.15)';
    });
    searchInput.addEventListener('blur', () => {
      searchBar.style.boxShadow = '';
    });
  }

});
