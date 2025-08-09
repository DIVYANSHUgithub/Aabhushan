// Product data with actual image files
const products = {
    "cuban-link-chain": {
        id: 1,
        name: "Cuban Link Gold Chain",
        price: 34999,
        originalPrice: 42999,
        description: "Luxurious Cuban link chain crafted from solid gold. This timeless piece adds elegance and sophistication to any outfit. Perfect for everyday wear or special occasions.",
        features: [
            "22K Gold",
            "High Polish Finish",
            "Weight: 25 grams",
            "Length: 20 inches",
            "Secure Lobster Clasp"
        ],
        images: [
            "cuban-link-chain.jpg",
            "cuban-link-chain-2.jpg",
            "cuban-link-chain-3.jpg"
        ]
    },
    "sapphire-ring": {
        id: 2,
        name: "Blue Sapphire Diamond Ring",
        price: 58999,
        originalPrice: 64999,
        description: "Stunning blue sapphire ring surrounded by brilliant diamonds. Set in white gold, this ring is the perfect statement piece for any occasion.",
        features: [
            "18K White Gold",
            "Natural Blue Sapphire (1.5 carats)",
            "VS Clarity Diamonds (0.75 carats total)",
            "Available in sizes 5-9",
            "Certificate of Authenticity Included"
        ],
        images: [
            "sapphire-ring.jpg",
            "sapphire-ring-2.jpg",
            "sapphire-ring-3.jpg"
        ]
    },
    "diamond-stud-earrings": {
        id: 3,
        name: "Diamond Stud Earrings",
        price: 25999,
        originalPrice: 29999,
        description: "Classic diamond stud earrings with exceptional sparkle. These versatile earrings feature round brilliant diamonds secured in a four-prong setting.",
        features: [
            "14K Yellow Gold",
            "Round Brilliant Diamonds",
            "Total Diamond Weight: 1 carat",
            "VS2-SI1 Clarity, G-H Color",
            "Secure Screw Backs"
        ],
        images: [
            "diamond-stud-earrings.jpg",
            "diamond-stud-earrings-2.jpg",
            "diamond-stud-earrings-3.jpg"
        ]
    },
    "gold-coin-ganesha": {
        id: 4,
        name: "Gold Coin - Lord Ganesha",
        price: 12999,
        originalPrice: 14999,
        description: "Pure gold coin featuring an intricately designed Lord Ganesha. Perfect for religious occasions, gifting, or as an investment piece.",
        features: [
            "24K Pure Gold",
            "Weight: 5 grams",
            "BIS Hallmarked",
            "Intricate Detailing",
            "Comes in Protective Case"
        ],
        images: [
            "gold-coin-ganesha.jpg",
            "gold-coin-ganesha-2.jpg",
            "gold-coin-ganesha-3.jpg"
        ]
    },
    "gold-coin-lakshmi": {
        id: 5,
        name: "Gold Coin - Goddess Lakshmi",
        price: 12999,
        originalPrice: 14999,
        description: "Pure gold coin featuring an intricately designed Goddess Lakshmi. Perfect for religious occasions, gifting, or as an investment piece.",
        features: [
            "24K Pure Gold",
            "Weight: 5 grams",
            "BIS Hallmarked",
            "Intricate Detailing",
            "Comes in Protective Case"
        ],
        images: [
            "gold-coin-lakshmi.jpg",
            "gold-coin-lakshmi-2.jpg",
            "gold-coin-lakshmi-3.jpg"
        ]
    },
    "rope-chain": {
        id: 6,
        name: "Gold Rope Chain",
        price: 28999,
        originalPrice: 32999,
        description: "Elegant rope chain crafted from solid gold. The intricate twisting pattern creates a stunning visual effect that catches the light beautifully.",
        features: [
            "22K Gold",
            "Weight: 18 grams",
            "Length: 22 inches",
            "Secure Lobster Clasp",
            "Thickness: 2.5mm"
        ],
        images: [
            "rope-chain.jpg",
            "rope-chain-2.jpg",
            "rope-chain-3.jpg"
        ]
    }
};

// DOM Elements
const mainImage = document.getElementById('main-product-image');
const thumbnailList = document.getElementById('thumbnail-list');
const productName = document.getElementById('product-name');
const productPrice = document.getElementById('product-price');
const originalPrice = document.getElementById('original-price');
const discount = document.getElementById('discount');
const productDescription = document.getElementById('product-description');
const productFeaturesList = document.getElementById('product-features-list');
const quantityInput = document.getElementById('quantity');
const modal = document.getElementById('payment-modal');
const closeModal = document.querySelector('.close-modal');
const paymentMethods = document.querySelectorAll('.payment-method');
const paymentForms = document.querySelectorAll('.payment-form');
const successModal = document.getElementById('success-modal');

// Get product from URL parameter or default to the first product
function getProductFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product');
    return productId && products[productId] ? products[productId] : products["cuban-link-chain"];
}

const product = getProductFromUrl();

// Initialize product details
function initializeProduct() {
    // Set main product details
    document.title = `${product.name} - Kisna Jewellery`;
    productName.textContent = product.name;
    productPrice.textContent = `₹${product.price.toLocaleString()}`;
    originalPrice.textContent = `₹${product.originalPrice.toLocaleString()}`;
    const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    discount.textContent = `${discountPercentage}% OFF`;
    productDescription.textContent = product.description;

    // Set product features
    productFeaturesList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        productFeaturesList.appendChild(li);
    });

    // Set product images
    mainImage.src = product.images[0];
    thumbnailList.innerHTML = '';
    product.images.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail' + (index === 0 ? ' active' : '');
        thumbnail.innerHTML = `<img src="${image}" alt="Product thumbnail ${index + 1}">`;
        thumbnail.addEventListener('click', () => updateMainImage(image, thumbnail));
        thumbnailList.appendChild(thumbnail);
    });

    // Initialize payment forms with validation
    initializePaymentForms();
}

// Update main image when thumbnail is clicked
function updateMainImage(imageSrc, clickedThumbnail) {
    mainImage.src = imageSrc;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    clickedThumbnail.classList.add('active');
}

// Update quantity
function updateQuantity(change) {
    const currentValue = parseInt(quantityInput.value);
    const newValue = currentValue + change;
    if (newValue >= 1) {
        quantityInput.value = newValue;
    }
}

// Buy Now functionality
function buyNow() {
    const quantity = parseInt(quantityInput.value);
    const subtotal = product.price * quantity;
    const shipping = 0; // Free shipping
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + shipping + tax;

    // Update modal content
    document.getElementById('modal-product-image').src = product.images[0];
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-quantity').textContent = quantity;
    document.getElementById('modal-price').textContent = `₹${product.price.toLocaleString()}`;
    document.getElementById('modal-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('modal-shipping').textContent = 'Free';
    document.getElementById('modal-tax').textContent = `₹${tax.toLocaleString()}`;
    document.getElementById('modal-total').textContent = `₹${total.toLocaleString()}`;

    // Reset payment method selection
    paymentMethods.forEach(method => method.classList.remove('active'));
    paymentForms.forEach(form => form.classList.remove('active'));

    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling of background
}

// Add to Cart functionality
function addToCart() {
    const quantity = parseInt(quantityInput.value);
    
    // Get current cart or initialize new one
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product is already in cart
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex !== -1) {
        // Update quantity if product already exists
        cart[existingProductIndex].quantity += quantity;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: quantity
        });
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count in UI
    updateCartCount();
    
    // Show confirmation
    showNotification(`Added ${quantity} item(s) to cart!`);
}

// Update cart count in UI
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) {
        cartCountElem.textContent = count;
    }
}

// Show notification
function showNotification(message) {
    // Create notification element if it doesn't exist
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        document.body.appendChild(notification);
    }
    
    // Set message and show notification
    notification.textContent = message;
    notification.className = 'notification show';
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.className = 'notification';
    }, 3000);
}

// Initialize payment forms with validation
function initializePaymentForms() {
    // Card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            value = value.replace(/(.{4})/g, '$1 ').trim();
            this.value = value.substring(0, 19); // 16 digits + 3 spaces
        });
    }
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
    
    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').substring(0, 3);
        });
    }
}

// Process payment
function processPayment(method) {
    // Get form data based on payment method
    let formData = {};
    let isValid = true;
    
    if (method === 'bank') {
        const reference = document.getElementById('bank-reference').value;
        if (!reference) {
            alert('Please enter a transaction reference number');
            isValid = false;
        } else {
            formData.reference = reference;
        }
    } else if (method === 'upi') {
        const upiId = document.getElementById('upi-id').value;
        if (!upiId || !upiId.includes('@')) {
            alert('Please enter a valid UPI ID');
            isValid = false;
        } else {
            formData.upiId = upiId;
        }
    } else if (method === 'card') {
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        const cardName = document.getElementById('card-name').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (cardNumber.length !== 16) {
            alert('Please enter a valid 16-digit card number');
            isValid = false;
        } else if (!cardName) {
            alert('Please enter the name on card');
            isValid = false;
        } else if (!expiry || expiry.length !== 5) {
            alert('Please enter a valid expiry date (MM/YY)');
            isValid = false;
        } else if (!cvv || cvv.length !== 3) {
            alert('Please enter a valid 3-digit CVV');
            isValid = false;
        } else {
            formData = { cardNumber, cardName, expiry, cvv };
        }
    }
    
    if (isValid) {
        // In a real application, this would send data to a payment processor
        
        // Hide payment modal
        modal.style.display = 'none';
        
        // Show success message
        showPaymentSuccess();
    }
}

// Show payment success
function showPaymentSuccess() {
    // Generate order ID
    const orderId = 'ORD' + Date.now().toString().substring(5);
    document.getElementById('order-id').textContent = orderId;
    
    // Show success modal
    successModal.style.display = 'block';
}

// Close success modal and return to homepage
function finishPurchase() {
    successModal.style.display = 'none';
    document.body.style.overflow = '';
    window.location.href = 'index.html';
}

// Close modal
function closePaymentModal() {
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Restore scrolling
}

// Event Listeners
if (closeModal) {
    closeModal.addEventListener('click', closePaymentModal);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closePaymentModal();
    } else if (e.target === successModal) {
        finishPurchase();
    }
});

// Handle payment method selection
paymentMethods.forEach(method => {
    method.addEventListener('click', () => {
        const selectedMethod = method.dataset.method;
        
        // Update active state
        paymentMethods.forEach(m => m.classList.remove('active'));
        method.classList.add('active');

        // Show corresponding form
        paymentForms.forEach(form => {
            form.style.display = 'none';
        });
        
        const selectedForm = document.getElementById(`${selectedMethod}-form`);
        if (selectedForm) {
            selectedForm.style.display = 'block';
        }
    });
});

// Handle UPI options
document.querySelectorAll('.upi-option').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('.upi-option').forEach(opt => {
            opt.classList.remove('active');
        });
        option.classList.add('active');
    });
});

// Handle payment confirmation
document.querySelectorAll('.confirm-payment').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const methodId = button.closest('.payment-form').id.split('-')[0];
        processPayment(methodId);
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeProduct();
    updateCartCount();
}); 