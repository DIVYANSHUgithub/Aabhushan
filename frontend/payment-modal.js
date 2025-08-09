// DOM Elements
const modal = document.getElementById('payment-modal');
const closeModal = document.querySelector('.close-modal');
const paymentOptions = document.querySelectorAll('.payment-option');
const paymentForms = document.querySelectorAll('.payment-form');
const buyNowBtn = document.querySelector('.buy-now-btn');

// Show modal when Buy Now is clicked
function showPaymentModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Hide modal
function hidePaymentModal() {
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Restore background scrolling
}

// Handle payment option selection
function handlePaymentOption(option) {
    // Remove active class from all options
    paymentOptions.forEach(opt => opt.classList.remove('active'));
    
    // Add active class to selected option
    option.classList.add('active');
    
    // Hide all forms
    paymentForms.forEach(form => form.classList.remove('active'));
    
    // Show selected form
    const method = option.dataset.method;
    document.getElementById(`${method}-form`).classList.add('active');
}

// Format card number input
function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})/g, '$1 ').trim();
    input.value = value;
}

// Format expiry date input
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    input.value = value;
}

// Format CVV input
function formatCVV(input) {
    input.value = input.value.replace(/\D/g, '').slice(0, 3);
}

// Handle form submissions
function handleFormSubmit(form, method) {
    const submitButton = form.querySelector('.confirm-payment');
    submitButton.disabled = true;
    submitButton.textContent = 'Processing...';

    // Simulate API call
    setTimeout(() => {
        submitButton.textContent = 'Payment Successful!';
        submitButton.style.backgroundColor = '#28a745';
        
        // Clear cart and redirect after success
        setTimeout(() => {
            localStorage.removeItem('cart');
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
}

// Event Listeners
closeModal.addEventListener('click', hidePaymentModal);

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        hidePaymentModal();
    }
});

// Handle payment option clicks
paymentOptions.forEach(option => {
    option.addEventListener('click', () => handlePaymentOption(option));
});

// Format card inputs
const cardNumberInput = document.getElementById('card-number');
if (cardNumberInput) {
    cardNumberInput.addEventListener('input', () => formatCardNumber(cardNumberInput));
}

const expiryInput = document.getElementById('expiry');
if (expiryInput) {
    expiryInput.addEventListener('input', () => formatExpiryDate(expiryInput));
}

const cvvInput = document.getElementById('cvv');
if (cvvInput) {
    cvvInput.addEventListener('input', () => formatCVV(cvvInput));
}

// Handle form submissions
paymentForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const method = form.id.split('-')[0];
        handleFormSubmit(form, method);
    });
});

// Update buy now button to show modal
if (buyNowBtn) {
    buyNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showPaymentModal();
    });
}

// Handle UPI option selection
const upiOptions = document.querySelectorAll('.upi-option');
upiOptions.forEach(option => {
    option.addEventListener('click', () => {
        upiOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
    });
}); 