// Mock Data
const products = [
    {
        id: 1,
        category: "Ganesh Ji",
        price: 1299,
        image: "https://m.media-amazon.com/images/I/6142qjbyAJL._AC_.jpg",
        description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
        
    },
    {
        id: 2,
        category: "Krishna Ji",
        price: 899,
        image: "https://m.media-amazon.com/images/I/51lX0PyzqFL._AC_.jpg",
         description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
      
    },
    {
        id: 3,
        category: "Shiv Ji",
        price: 1599,
        image: "https://m.media-amazon.com/images/I/71r2BGkUteL._SL1500_.jpg",
         description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
        
    },
    {
        id: 4,
        category: "Hanuman Ji",
        price: 1099,
        image: "https://m.media-amazon.com/images/I/81Yr3nZQJrL.jpg",
        description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
        
    },
    {
        id: 5,
        category: "Durga Maa",
        price: 2199,
        image: "https://shubham.uk/image/cache/cache/1-1000/145/main/9905-mu-1063-1-0-1-1250x1250.jpg",
        description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
       
    },
    {
        id: 6,
        category: "Laxmi Ji",
        price: 1499,
        image: "https://m.media-amazon.com/images/I/81UebsieosL._SL1500_.jpg",
         description: "This beautifully handcrafted Ganesh Ji murti is designed to bring wisdom, prosperity and positive energy into your home. The divine details and premium finish make it perfect for pooja rooms, office tables or gifting on special occasions. A symbol of new beginnings and good fortune",
       
    }
];

// Cart system (unused now but kept for safety)
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartCount = document.querySelector('.cart-count');

function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

function updateCartCount() {
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// No more addToCart used
function addToCart() {}

// Page URL
const path = window.location.pathname;

// Index Page Logic
if (path.includes('index.html') || path.endsWith('/')) {
    const featuredContainer = document.getElementById('featured-products');
    if (featuredContainer) {
        const featured = products.slice(0, 4);
        featuredContainer.innerHTML = featured.map(product => createProductCard(product)).join('');
    }
}

// Explore Page Logic
if (path.includes('explore.html')) {
    const grid = document.getElementById('products-grid');
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    const priceInputs = document.querySelectorAll('input[name="price"]');

    function renderProducts(items) {
        grid.innerHTML = items.map(product => createProductCard(product)).join('');
    }

    function filterProducts() {
        let filtered = products;

        const selectedCategory = Array.from(categoryInputs)
            .find(input => input.checked)?.value;

        if (selectedCategory && selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        const selectedPrice = Array.from(priceInputs)
            .find(input => input.checked)?.value;

        if (selectedPrice) {
            const [min, max] = selectedPrice.split('-').map(Number);
            if (max) {
                filtered = filtered.filter(p => p.price >= min && p.price <= max);
            } else {
                filtered = filtered.filter(p => p.price >= min);
            }
        }

        renderProducts(filtered);
    }

    categoryInputs.forEach(input => input.addEventListener('change', filterProducts));
    priceInputs.forEach(input => input.addEventListener('change', filterProducts));

    renderProducts(products);
}

// Product Detail Page
if (path.includes('product-detail.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (product) {
        document.getElementById('detail-image').src = product.image;
        document.getElementById('detail-title').textContent = product.category;
        document.getElementById('detail-price').textContent = formatPrice(product.price);
        document.getElementById('detail-desc').textContent = product.description;

        const specsHtml = Object.entries(product.specs)
            .map(([key, value]) => `
                <div class="spec-row">
                    <span class="spec-label">${key}</span>
                    <span class="spec-value">${value}</span>
                </div>
            `).join('');
        document.getElementById('detail-specs').innerHTML = specsHtml;

        let qty = 1;
        const qtyDisplay = document.getElementById('qty-display');

        document.getElementById('qty-minus').addEventListener('click', () => {
            if (qty > 1) {
                qty--;
                qtyDisplay.textContent = qty;
            }
        });

        document.getElementById('qty-plus').addEventListener('click', () => {
            qty++;
            qtyDisplay.textContent = qty;
        });
    }
}

// BUY NOW PRODUCT CARD
function createProductCard(product) {
    return `
        <div class="product-card">
            <a href="product-detail.html?id=${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.category}">
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <div class="product-price">${formatPrice(product.price)}</div>

                   
                </div>
            </a>
            <div style="text-align:center"><button class="btn btn-primary" onclick="openAddressModal(event)">Buy Now </button></div>
        </div>
    `;
}


function toggleMenu() {
    const menu = document.getElementById("navMenu");
    const toggleIcon = document.getElementById("menuToggle").querySelector("i");

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        toggleIcon.classList.remove("fa-bars");
        toggleIcon.classList.add("fa-times"); //
    } else {
        toggleIcon.classList.remove("fa-times");
        toggleIcon.classList.add("fa-bars"); //
    }
}
// Cart Page Logic
if (path.includes('cart.html')) {
    const cartContainer = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    function renderCart() {
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty.</p>';
            updateTotals();
            return;
        }

        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info" style="flex-grow: 1;">
                    <h3>${item.name}</h3>
                    <p>${formatPrice(item.price)}</p>
                </div>
                <div class="cart-item-actions" style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="updateItemQty(${item.id}, ${item.quantity - 1})" class="qty-btn">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateItemQty(${item.id}, ${item.quantity + 1})" class="qty-btn">+</button>
                    <button onclick="removeFromCart(${item.id})" class="btn-outline" style="padding: 5px 10px; margin-left: 10px;">Remove</button>
                </div>
            </div>
        `).join('');

        updateTotals();
    }

    function updateTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.1;
        const total = subtotal + tax;

        subtotalEl.textContent = formatPrice(subtotal);
        taxEl.textContent = formatPrice(tax);
        totalEl.textContent = formatPrice(total);
    }

    window.updateItemQty = (id, newQty) => {
        if (newQty < 1) return;
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity = newQty;
            saveCart();
            renderCart();
        }
    };

    window.removeFromCart = (id) => {
        cart = cart.filter(i => i.id !== id);
        saveCart();
        renderCart();
    };

    renderCart();
}


var swiper = new Swiper(".hero-slider", {
    loop: true,
    autoplay: {
        delay: 4000,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }
});


function openModal() {
    document.getElementById("modal").style.display = "flex";
}
function closeModal() {
    document.getElementById("modal").style.display = "none";
}
// Click outside to close
window.onclick = function (e) {
    if (e.target == document.getElementById("modal")) {
        closeModal();
    }
};

function switchProfileTab(tabId, element) {

  // Remove active from menu
  document.querySelectorAll('.menu-tab-item')
    .forEach(item => item.classList.remove('menu-tab-active'));

  element.classList.add('menu-tab-active');

  // Hide all content
  document.querySelectorAll('.content-view-box')
    .forEach(view => view.classList.remove('content-view-active'));

  // Show selected content
  document.getElementById(tabId).classList.add('content-view-active');
}


// Open file picker
function openImagePicker() {
  document.getElementById('profileImageInput').click();
}


// Preview selected image
function handleImagePreview(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('profileImagePreview').src = e.target.result;
  };
  reader.readAsDataURL(file);
};
function openAddressModal() {
  document.getElementById("addressModal").style.display = "flex";
}

function closeAddressModal() {
  document.getElementById("addressModal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(e){
  const modal = document.getElementById("addressModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
};
// Initialize
updateCartCount();





