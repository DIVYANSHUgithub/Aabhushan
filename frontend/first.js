let k=25;
let newk=k++;
newk=++k;

// Product data
const products = {
    1: {
        name: 'Diamond Ring',
        price: 25000,
        image: 'luxury ring.webp',
        description: 'Exquisite diamond ring featuring a brilliant cut center stone surrounded by smaller diamonds. Perfect for special occasions.',
        features: [
            '18K Gold Setting',
            'VS Clarity Diamonds',
            'Brilliant Cut',
            'Certificate of Authenticity',
            'Lifetime Warranty'
        ],
        images: ['luxury ring.webp', 'image.jpeg', 'imagee.jpeg.webp'],
        category: 'rings'
    },
    2: {
        name: 'Gold Chain',
        price: 35000,
        image: 'sparkle chain.webp',
        description: 'Elegant gold chain with intricate design, perfect for everyday wear or special occasions.',
        features: [
            '22K Pure Gold',
            'Handcrafted Design',
            'Adjustable Length',
            'Hallmark Certified',
            'Lifetime Warranty'
        ],
        images: ['sparkle chain.webp', 'image.jpeg', 'imagee.jpeg.webp'],
        category: 'chains'
    },
    3: {
        name: 'Pearl Earrings',
        price: 15000,
        image: 'image.jpeg',
        description: 'Classic pearl earrings with a modern twist, featuring freshwater pearls and diamond accents.',
        features: [
            'Freshwater Pearls',
            'Diamond Accents',
            'Sterling Silver Posts',
            'Hypoallergenic',
            'Gift Box Included'
        ],
        images: ['image.jpeg', 'luxury ring.webp', 'sparkle chain.webp'],
        category: 'earrings'
    },
    4: {
        name: 'Diamond Necklace',
        price: 45000,
        image: 'imagee.jpeg.webp',
        description: 'Stunning diamond necklace with a pendant design, perfect for making a statement.',
        features: [
            '18K Gold Chain',
            'VS Clarity Diamonds',
            'Adjustable Length',
            'Certificate of Authenticity',
            'Lifetime Warranty'
        ],
        images: ['imagee.jpeg.webp', 'luxury ring.webp', 'sparkle chain.webp'],
        category: 'necklaces'
    },
    5: {
        name: 'Gold Coin - Lakshmi',
        price: 55000,
        image: 'gold-coin-lakshmi.jpg',
        description: 'Pure gold coin featuring Goddess Lakshmi, perfect for investment and auspicious occasions.',
        features: [
            '24K Pure Gold',
            'Goddess Lakshmi Design',
            'Hallmark Certified',
            'Investment Grade',
            'Certificate of Authenticity'
        ],
        images: ['gold-coin-lakshmi.jpg', 'gold-coin-lakshmi-2.jpg', 'gold-coin-lakshmi-3.jpg'],
        category: 'gold-coins'
    },
    6: {
        name: 'Diamond Stud Earrings',
        price: 28000,
        image: 'diamond-stud-earrings.jpg',
        description: 'Classic diamond stud earrings with brilliant cut stones, perfect for everyday elegance.',
        features: [
            '18K Gold Setting',
            'VS Clarity Diamonds',
            'Brilliant Cut',
            'Screw Back Design',
            'Gift Box Included'
        ],
        images: ['diamond-stud-earrings.jpg', 'diamond-stud-earrings-2.jpg', 'diamond-stud-earrings-3.jpg'],
        category: 'earrings'
    },
    7: {
        name: 'Gold Chain - Cuban Link',
        price: 42000,
        image: 'cuban-link-chain.jpg',
        description: 'Bold Cuban link chain in pure gold, making a strong style statement.',
        features: [
            '22K Pure Gold',
            'Cuban Link Design',
            'Adjustable Length',
            'Hallmark Certified',
            'Lifetime Warranty'
        ],
        images: ['cuban-link-chain.jpg', 'cuban-link-chain-2.jpg', 'cuban-link-chain-3.jpg'],
        category: 'chains'
    },
    8: {
        name: 'Gold Coin - Ganesha',
        price: 52000,
        image: 'gold-coin-ganesha.jpg',
        description: 'Pure gold coin featuring Lord Ganesha, ideal for investment and blessings.',
        features: [
            '24K Pure Gold',
            'Lord Ganesha Design',
            'Hallmark Certified',
            'Investment Grade',
            'Certificate of Authenticity'
        ],
        images: ['gold-coin-ganesha.jpg', 'gold-coin-ganesha-2.jpg', 'gold-coin-ganesha-3.jpg'],
        category: 'gold-coins'
    },
    9: {
        name: 'Sapphire Ring',
        price: 38000,
        image: 'sapphire-ring.jpg',
        description: 'Elegant sapphire ring with diamond accents, perfect for special occasions.',
        features: [
            '18K Gold Setting',
            'Natural Sapphire',
            'Diamond Accents',
            'Certificate of Authenticity',
            'Lifetime Warranty'
        ],
        images: ['sapphire-ring.jpg', 'sapphire-ring-2.jpg', 'sapphire-ring-3.jpg'],
        category: 'rings'
    },
    10: {
        name: 'Gold Chain - Rope',
        price: 32000,
        image: 'rope-chain.jpg',
        description: 'Classic rope chain in pure gold, versatile for everyday wear.',
        features: [
            '22K Pure Gold',
            'Rope Design',
            'Adjustable Length',
            'Hallmark Certified',
            'Lifetime Warranty'
        ],
        images: ['rope-chain.jpg', 'rope-chain-2.jpg', 'rope-chain-3.jpg'],
        category: 'chains'
    }
};

// Function to create product card
function createProductCard(product) {
    return `
        <div class="product-card" onclick="window.location.href='product-details.html?id=${product.id}'">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price.toLocaleString()}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
}

// Function to load products
function loadProducts(category = 'all') {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return; // Guard clause if element doesn't exist
    
    productGrid.innerHTML = '';

    Object.entries(products).forEach(([id, product]) => {
        product.id = id; // Add id to product object
        if (category === 'all' || product.category === category) {
            productGrid.innerHTML += createProductCard(product);
        }
    });

    // Add event listeners to new Add to Cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click
            addToCart(button.dataset.id);
        });
    });
}

// Category filter functionality
document.querySelectorAll('.rut').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;
        
        // Update active state
        document.querySelectorAll('.rut').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Load products for selected category
        loadProducts(category);
    });
});

// Cart functionality
function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const product = products[productId];
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Product added to cart!');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

// Cart modal functionality
const cartModal = document.getElementById('cart-modal');
const cartIcon = document.querySelector('.cart-icon');
const closeBtn = document.querySelector('.close');

cartIcon.addEventListener('click', () => {
    updateCart();
    cartModal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total-amount');
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString()} x ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart('${item.id}')">×</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function removeFromCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const updatedCart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    updateCart();
    updateCartCount();
}

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// WhatsApp functionality
document.getElementById('whatsapp-icon').addEventListener('click', function() {
    const phone = this.dataset.phone;
    const message = this.dataset.message;
    const formattedPhone = phone.startsWith('91') ? phone : `91${phone}`;
    const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
});

// Check login status and update UI
function updateLoginStatus() {
    const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const userMobile = localStorage.getItem('userMobile');
    const userMobileElement = document.getElementById('user-mobile');
    const logoutBtn = document.getElementById('logout-btn');
    const userIcon = document.getElementById('user-icon');

    if (userLoggedIn && userMobile) {
        userMobileElement.textContent = userMobile;
        logoutBtn.style.display = 'block';
        userIcon.style.display = 'none';
    } else {
        userMobileElement.textContent = '';
        logoutBtn.style.display = 'none';
        userIcon.style.display = 'block';
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userMobile');
    updateLoginStatus();
    showNotification('Logged out successfully');
}

// Add event listeners for login/logout
document.getElementById('user-icon').addEventListener('click', () => {
    window.location.href = 'login.html';
});

document.getElementById('logout-btn').addEventListener('click', handleLogout);

// Update login status on page load
document.addEventListener('DOMContentLoaded', () => {
    updateLoginStatus();
    loadProducts();
    updateCartCount();
});

// Checkout functionality
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (localStorage.getItem('cart') === null || localStorage.getItem('cart') === '[]') {
        showNotification('Your cart is empty!');
        return;
    }
    
    // Here you would typically integrate with a payment gateway
    showNotification('Proceeding to checkout...');
    // For demo purposes, we'll just clear the cart
    localStorage.removeItem('cart');
    updateCart();
    cartModal.style.display = 'none';
    showNotification('Order placed successfully!');
});

// Add WhatsApp hover effect styles
const whatsappStyle = document.createElement('style');
whatsappStyle.textContent = `
    #whatsapp-icon {
        color: #25D366 !important;
        transition: transform 0.3s ease;
        cursor: pointer;
    }

    #whatsapp-icon:hover {
        transform: scale(1.2);
    }

    .whatsapp-tooltip {
        position: absolute;
        background-color: #333;
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        margin-bottom: 10px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        z-index: 1000;
    }

    .whatsapp-container:hover .whatsapp-tooltip {
        opacity: 1;
        visibility: visible;
    }

    .whatsapp-tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-width: 5px;
        border-style: solid;
        border-color: #333 transparent transparent transparent;
    }
`;
document.head.appendChild(whatsappStyle);

// Add some CSS for notifications
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #333;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        animation: slideIn 0.5s ease-out;
        z-index: 1000;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .cart-item {
        display: flex;
        align-items: center;
        padding: 10px;
        border-bottom: 1px solid #eee;
    }
    
    .cart-item-details {
        flex: 1;
        margin: 0 15px;
    }
    
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .cart-item-actions button {
        background: none;
        border: 1px solid #ddd;
        padding: 5px 10px;
        cursor: pointer;
        border-radius: 3px;
    }
    
    .remove-btn {
        color: #e74c3c;
        border: none !important;
        font-size: 18px;
    }
`;
document.head.appendChild(style);