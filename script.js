// DOM Elements
const headerMenuToggle = document.querySelector('.header__menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuOverlay = document.querySelector('.mobile-menu__overlay');
const mobileMenuClose = document.querySelector('.mobile-menu__close');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

const cartIcon = document.querySelector('.header__cart');
const cartModal = document.querySelector('.cart');
const cartContent = document.querySelector('.cart__content');

const productImageMain = document.querySelector('.product__image-main img');
const productImageMainContainer = document.querySelector('.product__image-main');
const lightboxOverlay = document.querySelector('.lightbox__overlay');
const lightboxImage = document.querySelector('.product__image-main--lightbox img');
const lightboxImageContainer = document.querySelector('.product__image-main--lightbox');
const lightboxClose = document.querySelector('.lightbox__close');

const productPreviousBtn = document.querySelector('.product__control-btn--previous');
const productNextBtn = document.querySelector('.product__control-btn--next');
const productThumbnails = document.querySelectorAll('.product__thumbnail');

const quantityMinusBtn = document.querySelector('.product__quantity-btn:first-child');
const quantityPlusBtn = document.querySelector('.product__quantity-btn:last-child');
const quantityValue = document.querySelector('.product__quantity-value');
const addToCartBtn = document.querySelector('.product__add-to-cart');

const cartCount = document.querySelector('.header__cart-count');

// State
let currentImageIndex = 0;
let quantity = 0;
let cartItems = [];

const productImages = [
  'images/image-product-1.jpg',
  'images/image-product-2.jpg',
  'images/image-product-3.jpg',
  'images/image-product-4.jpg'
];

const productThumbnailImages = [
  'images/image-product-1-thumbnail.jpg',
  'images/image-product-2-thumbnail.jpg',
  'images/image-product-3-thumbnail.jpg',
  'images/image-product-4-thumbnail.jpg'
];

// Mobile Menu Functions
function openMobileMenu() {
  mobileMenu.classList.add('active');
  mobileMenuOverlay.classList.add('active');
}

function closeMobileMenu() {
  mobileMenu.classList.remove('active');
  mobileMenuOverlay.classList.remove('active');
}

// Cart Functions
function toggleCart() {
  cartModal.classList.toggle('active');
}

function closeCart() {
  cartModal.classList.remove('active');
}

function updateCartDisplay() {
  if (cartItems.length === 0) {
    cartContent.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cartContent.innerHTML = '';
    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'cart__items';

    cartItems.forEach((item, index) => {
      const itemElement = document.createElement('div');
      itemElement.className = 'cart__item';
      itemElement.innerHTML = `
        <div class="cart__item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart__item-info">
          <div class="cart__item-name">${item.name}</div>
          <div class="cart__item-price">
            $${item.price.toFixed(2)} x <span>${item.quantity}</span> <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
          </div>
        </div>
        <button class="cart__item-delete" onclick="removeCartItem(${index})">
          <svg width="14" height="16" xmlns="http://www.w3.org/2000/svg"><path d="M0 2.625V16c0 .355.144.695.4.94.256.245.596.4.95.4h10.3c.354 0 .694-.155.95-.4.256-.245.4-.585.4-.94V2.625h2.4c.356 0 .694-.144.95-.4C15.855 2.08 16 1.74 16 1.385c0-.355-.145-.695-.4-.95-.256-.245-.594-.4-.95-.4h-2.4V.625c0-.356-.144-.696-.4-.95-.256-.245-.596-.4-.95-.4h-7.85c-.354 0-.694.155-.95.4-.256.254-.4.594-.4.95v.375H.75c-.356 0-.694.144-.95.4C.019.69.004 1.03.004 1.385c0 .355.145.695.4.95.256.245.594.4.95.4h2.4z" fill="currentColor"/></svg>
        </button>
      `;
      itemsContainer.appendChild(itemElement);
    });

    cartContent.appendChild(itemsContainer);
  }
}

function addToCart() {
  if (quantity > 0) {
    const existingItem = cartItems.find(item => item.name === 'Fall Limited Edition Sneakers');
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({
        name: 'Fall Limited Edition Sneakers',
        price: 125,
        quantity: quantity,
        image: 'images/image-product-1-thumbnail.jpg'
      });
    }

    updateCartCount();
    updateCartDisplay();
    quantity = 0;
    quantityValue.textContent = quantity;
  }
}

function removeCartItem(index) {
  cartItems.splice(index, 1);
  updateCartCount();
  updateCartDisplay();
}

function updateCartCount() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  if (totalItems > 0) {
    cartCount.textContent = totalItems;
    cartCount.style.display = 'flex';
  } else {
    cartCount.style.display = 'none';
  }
}

// Image Gallery Functions
function updateProductImage(index) {
  currentImageIndex = (index + productImages.length) % productImages.length;
  productImageMain.src = productImages[currentImageIndex];
  lightboxImage.src = productImages[currentImageIndex];
  
  updateThumbnailActive();
}

function updateThumbnailActive() {
  productThumbnails.forEach((thumbnail, index) => {
    if (index === currentImageIndex) {
      thumbnail.classList.add('active');
    } else {
      thumbnail.classList.remove('active');
    }
  });
}

function openLightbox() {
  lightboxOverlay.classList.add('active');
  lightboxImageContainer.classList.add('active');
}

function closeLightbox() {
  lightboxOverlay.classList.remove('active');
  lightboxImageContainer.classList.remove('active');
}

// Quantity Functions
function updateQuantity() {
  quantityValue.textContent = quantity;
}

function increaseQuantity() {
  quantity++;
  updateQuantity();
}

function decreaseQuantity() {
  if (quantity > 0) {
    quantity--;
    updateQuantity();
  }
}

// Event Listeners
// Mobile Menu
headerMenuToggle.addEventListener('click', openMobileMenu);
mobileMenuClose.addEventListener('click', closeMobileMenu);
mobileMenuOverlay.addEventListener('click', closeMobileMenu);
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Cart
cartIcon.addEventListener('click', toggleCart);

// Close cart when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.header__cart') && !e.target.closest('.cart')) {
    closeCart();
  }
});

// Lightbox
productImageMainContainer.addEventListener('click', openLightbox);
lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
lightboxImage.addEventListener('click', (e) => e.stopPropagation());

// Product Controls (Lightbox)
document.querySelectorAll('.product__control-btn').forEach(btn => {
  if (btn.classList.contains('product__control-btn--previous')) {
    btn.addEventListener('click', () => updateProductImage(currentImageIndex - 1));
  } else if (btn.classList.contains('product__control-btn--next')) {
    btn.addEventListener('click', () => updateProductImage(currentImageIndex + 1));
  }
});

// Thumbnails
productThumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener('click', () => updateProductImage(index));
});

// Quantity
quantityMinusBtn.addEventListener('click', decreaseQuantity);
quantityPlusBtn.addEventListener('click', increaseQuantity);

// Add to Cart
addToCartBtn.addEventListener('click', addToCart);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  if (lightboxImageContainer.classList.contains('active')) {
    if (e.key === 'ArrowLeft') {
      updateProductImage(currentImageIndex - 1);
    } else if (e.key === 'ArrowRight') {
      updateProductImage(currentImageIndex + 1);
    } else if (e.key === 'Escape') {
      closeLightbox();
    }
  }
});

// Initialize
updateThumbnailActive();
updateCartDisplay();
updateCartCount();