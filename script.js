// Global state management
let cart = [];
let wishlist = [];
let currentUser = null;
let currentProduct = null;

// Product data
const products = [
    {
        id: 1,
        name: "Auriculares NoiseCancel Pro",
        price: 299,
        originalPrice: 375,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/19b6c209e-e273-40c0-97c6-ebd72c35ba94.png",
        category: "auriculares",
        rating: 5,
        reviews: 128,
        description: "Cancelación de ruido activa, 30h de batería, sonido premium con bajos profundos.",
        features: ["Cancelación de ruido activa", "30 horas de batería", "Sonido Hi-Fi", "Conectividad Bluetooth 5.0", "Controles táctiles"],
        inStock: true,
        discount: 20
    },
    {
        id: 2,
        name: "Smartwatch Elite Series 5",
        price: 449,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/1a416cb3e-541a-4ec6-b9f5-499567093768.png",
        category: "smartwatches",
        rating: 4.5,
        reviews: 89,
        description: "Monitor de salud avanzado, GPS integrado, resistente al agua y batería de larga duración.",
        features: ["Monitor de salud 24/7", "GPS integrado", "Resistente al agua 50m", "Batería 7 días", "Pantalla AMOLED"],
        inStock: true,
        isNew: true
    },
    {
        id: 3,
        name: "VR Headset Immersive",
        price: 599,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/171e2fd7a-33ea-419a-98f2-ac41136e6075.png",
        category: "accesorios",
        rating: 4,
        reviews: 56,
        description: "Realidad virtual 4K con controladores ergonómicos y seguimiento preciso.",
        features: ["Resolución 4K", "Controladores incluidos", "Seguimiento 6DOF", "Audio espacial", "Comodidad ergonómica"],
        inStock: true
    },
    {
        id: 4,
        name: "Laptop Gaming Ultra",
        price: 1899,
        originalPrice: 2299,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/101479302-d42c-4e52-9fa2-f1a4d0aadfae.png",
        category: "laptops",
        rating: 5,
        reviews: 203,
        description: "Potente laptop gaming con RTX 4070, 32GB RAM y almacenamiento SSD ultrarrápido.",
        features: ["RTX 4070 8GB", "32GB DDR5 RAM", "1TB NVMe SSD", "Pantalla 165Hz QHD", "Teclado RGB"],
        inStock: true,
        discount: 17
    },
    {
        id: 5,
        name: "Teclado Mecánico RGB",
        price: 129,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/19b6c209e-e273-40c0-97c6-ebd72c35ba94.png",
        category: "accesorios",
        rating: 4.5,
        reviews: 67,
        description: "Teclado mecánico con switches Cherry MX y iluminación RGB personalizable.",
        features: ["Switches Cherry MX Red", "Iluminación RGB", "Anti-ghosting", "Cable USB-C", "Software de configuración"],
        inStock: true
    },
    {
        id: 6,
        name: "Monitor 4K Ultra HD",
        price: 399,
        image: "https://image.qwenlm.ai/public_source/419fa3a8-2e0e-4c90-ac69-982a40fbcab3/1a416cb3e-541a-4ec6-b9f5-499567093768.png",
        category: "accesorios",
        rating: 4.5,
        reviews: 134,
        description: "Monitor 4K de 27 pulgadas con HDR y tecnología IPS para colores vibrantes.",
        features: ["Resolución 4K UHD", "Tecnología IPS", "HDR10", "27 pulgadas", "Conectividad HDMI/DisplayPort"],
        inStock: true
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    updateWishlistCount();
    setupEventListeners();
});

// Navigation functions
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show selected page
    const targetPage = document.getElementById(page + '-page');
    if (targetPage) {
        targetPage.classList.add('active');

        // Load page-specific content
        switch(page) {
            case 'products':
                loadAllProducts();
                break;
            case 'cart':
                loadCart();
                break;
            case 'wishlist':
                loadWishlist();
                break;
        }
    }

    // Update navigation active state
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('text-primary', 'font-semibold');
        link.classList.add('text-gray-600');
    });

    const activeLink = document.querySelector(`nav a[onclick="navigateTo('${page}')"]`);
    if (activeLink) {
        activeLink.classList.remove('text-gray-600');
        activeLink.classList.add('text-primary', 'font-semibold');
    }
}

// Product loading functions
function loadProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (featuredContainer) {
        const featuredProducts = products.slice(0, 4);
        featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    }
}

function loadAllProducts() {
    const container = document.getElementById('products-grid');
    if (container) {
        container.innerHTML = products.map(product => createProductCard(product)).join('');
    }
}

function createProductCard(product) {
    const discountBadge = product.discount ? `<div class="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">-${product.discount}%</div>` : '';
    const newBadge = product.isNew ? `<div class="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold">Nuevo</div>` : '';

    const ratingStars = createRatingStars(product.rating);
    const priceDisplay = product.originalPrice ?
        `<span class="text-2xl font-bold text-primary">$${product.price}</span>
         <span class="text-gray-400 line-through ml-2">$${product.originalPrice}</span>` :
        `<span class="text-2xl font-bold text-primary">$${product.price}</span>`;

    return `
        <div class="product-card card-hover">
            <div class="relative overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${discountBadge}
                ${newBadge}
            </div>
            <div class="p-6">
                <div class="flex items-center mb-2">
                    <div class="flex text-yellow-400 text-sm">
                        ${ratingStars}
                    </div>
                    <span class="text-gray-500 text-sm ml-2">(${product.reviews})</span>
                </div>
                <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                <p class="text-gray-600 text-sm mb-4">${product.description}</p>
                <div class="flex items-center justify-between">
                    <div>
                        ${priceDisplay}
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="addToCart(${product.id})" class="btn-primary text-white p-3 rounded-lg" title="Agregar al carrito">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button onclick="toggleWishlist(${product.id})" class="border border-gray-300 text-gray-600 p-3 rounded-lg hover:border-red-500 hover:text-red-500 transition" title="Agregar a wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button onclick="viewProduct(${product.id})" class="border border-gray-300 text-gray-600 p-3 rounded-lg hover:border-primary hover:text-primary transition" title="Ver detalles">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Cart management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showToast('Producto agregado al carrito');
    saveCartToStorage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    loadCart();
    saveCartToStorage();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, newQuantity);
        loadCart();
        saveCartToStorage();
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function loadCart() {
    const cartContent = document.getElementById('cart-content');
    const cartTotal = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600 mb-2">Tu carrito está vacío</h3>
                <p class="text-gray-500 mb-6">¡Agrega algunos productos para comenzar!</p>
                <button onclick="navigateTo('products')" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold">
                    Ver Productos
                </button>
            </div>
        `;
        cartTotal.innerHTML = '';
        return;
    }

    cartContent.innerHTML = cart.map(item => `
        <div class="bg-white p-6 rounded-xl shadow-sm mb-4">
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-bold text-lg">${item.name}</h4>
                    <p class="text-gray-600 text-sm">${item.description}</p>
                    <div class="flex items-center justify-between mt-2">
                        <div class="flex items-center space-x-4">
                            <div class="flex items-center space-x-2">
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                                    <i class="fas fa-minus text-sm"></i>
                                </button>
                                <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.id}, parseInt(this.value))" class="quantity-input">
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300">
                                    <i class="fas fa-plus text-sm"></i>
                                </button>
                            </div>
                            <span class="font-bold text-primary">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;

    cartTotal.innerHTML = `
        <div class="space-y-4">
            <div class="flex justify-between">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="flex justify-between">
                <span>Impuestos:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="flex justify-between">
                <span>Envío:</span>
                <span>${shipping === 0 ? 'Gratis' : '$' + shipping.toFixed(2)}</span>
            </div>
            <hr>
            <div class="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button onclick="navigateTo('checkout')" class="w-full btn-primary text-white py-4 rounded-lg font-semibold text-lg">
                Proceder al Pago
            </button>
        </div>
    `;
}

// Wishlist management
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const index = wishlist.findIndex(item => item.id === productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Producto removido de la wishlist');
    } else {
        wishlist.push(product);
        showToast('Producto agregado a la wishlist');
    }

    updateWishlistCount();
    saveWishlistToStorage();
}

function updateWishlistCount() {
    document.getElementById('wishlist-count').textContent = wishlist.length;
}

function loadWishlist() {
    const container = document.getElementById('wishlist-content');

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 col-span-full">
                <i class="fas fa-heart text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-600 mb-2">Tu wishlist está vacía</h3>
                <p class="text-gray-500 mb-6">¡Guarda productos que te gusten para después!</p>
                <button onclick="navigateTo('products')" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold">
                    Explorar Productos
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = wishlist.map(product => `
        <div class="product-card card-hover">
            <div class="relative overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <button onclick="toggleWishlist(${product.id})" class="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="p-6">
                <div class="flex items-center mb-2">
                    <div class="flex text-yellow-400 text-sm">
                        ${createRatingStars(product.rating)}
                    </div>
                    <span class="text-gray-500 text-sm ml-2">(${product.reviews})</span>
                </div>
                <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                <p class="text-gray-600 text-sm mb-4">${product.description}</p>
                <div class="flex items-center justify-between">
                    <span class="text-2xl font-bold text-primary">$${product.price}</span>
                    <button onclick="addToCart(${product.id})" class="btn-primary text-white px-4 py-2 rounded-lg text-sm">
                        Agregar al Carrito
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Product filtering and sorting
function filterProducts() {
    const categoryFilters = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);
    const priceFilter = document.querySelector('input[name="price"]:checked')?.value;
    const ratingFilters = Array.from(document.querySelectorAll('.rating-filter:checked')).map(cb => parseInt(cb.value));

    let filteredProducts = products.filter(product => {
        // Category filter
        if (categoryFilters.length > 0 && !categoryFilters.includes(product.category)) {
            return false;
        }

        // Price filter
        if (priceFilter) {
            const [min, max] = priceFilter.split('-').map(v => v === '+' ? Infinity : parseInt(v));
            if (product.price < min || product.price > max) {
                return false;
            }
        }

        // Rating filter
        if (ratingFilters.length > 0 && !ratingFilters.some(rating => product.rating >= rating)) {
            return false;
        }

        return true;
    });

    const container = document.getElementById('products-grid');
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function sortProducts() {
    const sortBy = document.getElementById('sort-select').value;
    let sortedProducts = [...products];

    switch(sortBy) {
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
    }

    const container = document.getElementById('products-grid');
    container.innerHTML = sortedProducts.map(product => createProductCard(product)).join('');
}

function clearFilters() {
    document.querySelectorAll('.category-filter, .rating-filter').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[name="price"]').forEach(rb => rb.checked = false);
    loadAllProducts();
}

// Product detail view
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentProduct = product;

    const detailContainer = document.getElementById('product-detail-content');
    detailContainer.innerHTML = `
        <div class="grid md:grid-cols-2 gap-12">
            <div>
                <img src="${product.image}" alt="${product.name}" class="w-full rounded-xl shadow-lg">
            </div>
            <div class="space-y-6">
                <div>
                    <h1 class="text-4xl font-bold mb-4">${product.name}</h1>
                    <div class="flex items-center mb-4">
                        <div class="flex text-yellow-400 text-lg mr-4">
                            ${createRatingStars(product.rating)}
                        </div>
                        <span class="text-gray-600">(${product.reviews} reseñas)</span>
                    </div>
                    <div class="text-3xl font-bold text-primary mb-4">
                        $${product.price}
                        ${product.originalPrice ? `<span class="text-gray-400 line-through ml-4 text-xl">$${product.originalPrice}</span>` : ''}
                    </div>
                    <p class="text-gray-600 text-lg">${product.description}</p>
                </div>

                <div>
                    <h3 class="text-xl font-bold mb-4">Características</h3>
                    <ul class="space-y-2">
                        ${product.features.map(feature => `<li class="flex items-center"><i class="fas fa-check text-green-500 mr-2"></i>${feature}</li>`).join('')}
                    </ul>
                </div>

                <div class="flex space-x-4">
                    <button onclick="addToCart(${product.id})" class="btn-primary text-white px-8 py-4 rounded-lg font-semibold flex-1">
                        <i class="fas fa-shopping-cart mr-2"></i>Agregar al Carrito
                    </button>
                    <button onclick="toggleWishlist(${product.id})" class="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-red-500 hover:text-red-500 transition">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    navigateTo('product-detail');
}

// Modal management
function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Form handling
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        currentUser = { email, name: email.split('@')[0] };
        closeModal('login-modal');
        showToast('¡Bienvenido de vuelta!');
        updateUserInterface();
    }
}

function handleRegister(event) {
    event.preventDefault();

    const firstName = document.getElementById('register-firstname').value;
    const lastName = document.getElementById('register-lastname').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    if (password !== confirmPassword) {
        showToast('Las contraseñas no coinciden', 'error');
        return;
    }

    currentUser = { email, name: `${firstName} ${lastName}` };
    closeModal('register-modal');
    showToast('¡Cuenta creada exitosamente!');
    updateUserInterface();
}

function handleContact(event) {
    event.preventDefault();
    showToast('¡Mensaje enviado! Te responderemos pronto.');
    event.target.reset();
}

function handleCheckout(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showToast('Tu carrito está vacío', 'error');
        return;
    }

    // In a real app, this would process payment
    showToast('¡Pedido realizado exitosamente!');
    cart = [];
    updateCartCount();
    saveCartToStorage();
    navigateTo('home');
}

function updateUserInterface() {
    const loginBtn = document.querySelector('button[onclick="openModal(\'login-modal\'")');
    if (currentUser) {
        loginBtn.textContent = `Hola, ${currentUser.name}`;
        loginBtn.onclick = () => {/* Show user menu */};
    }
}

// Utility functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.className = `toast ${type}`;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function switchToRegister() {
    closeModal('login-modal');
    openModal('register-modal');
}

function switchToLogin() {
    closeModal('register-modal');
    openModal('login-modal');
}

// Storage functions
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function saveWishlistToStorage() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadFromStorage() {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
}

// Event listeners setup
function setupEventListeners() {
    // Form submissions
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('register-form')?.addEventListener('submit', handleRegister);
    document.getElementById('contact-form')?.addEventListener('submit', handleContact);
    document.getElementById('checkout-form')?.addEventListener('submit', handleCheckout);

    // Filter checkboxes
    document.querySelectorAll('.category-filter, .rating-filter').forEach(cb => {
        cb.addEventListener('change', filterProducts);
    });

    // Price radio buttons
    document.querySelectorAll('input[name="price"]').forEach(rb => {
        rb.addEventListener('change', filterProducts);
    });

    // Load data from storage
    loadFromStorage();
}

// Initialize on page load
loadFromStorage();