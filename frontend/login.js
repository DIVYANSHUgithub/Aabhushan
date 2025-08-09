// DOM Elements
const mobileInput = document.getElementById('mobile');
const otpSection = document.getElementById('otp-section');
const otpInput = document.getElementById('otp');
const loginBtn = document.getElementById('login-btn');
const verifyBtn = document.getElementById('verify-btn');
const otpTimer = document.getElementById('otp-timer');
const timerSpan = document.getElementById('timer');
const signupLink = document.getElementById('signup-link');

// Variables
let timerInterval;
let generatedOTP;

// Mobile number validation
function validateMobile(mobile) {
    return /^[6-9]\d{9}$/.test(mobile);
}

// Generate random 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Start OTP timer
function startOTPTimer() {
    let timeLeft = 60;
    timerSpan.textContent = timeLeft;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerSpan.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            otpTimer.innerHTML = '<a href="#" id="resend-otp">Resend OTP</a>';
            document.getElementById('resend-otp').addEventListener('click', handleResendOTP);
        }
    }, 1000);
}

// Handle Send OTP
function handleSendOTP() {
    const mobile = mobileInput.value;
    
    if (!validateMobile(mobile)) {
        showNotification('Please enter a valid 10-digit mobile number');
        return;
    }
    
    // Generate and store OTP
    generatedOTP = generateOTP();
    console.log('Generated OTP:', generatedOTP); // For testing purposes
    
    // Show OTP section
    otpSection.style.display = 'block';
    loginBtn.style.display = 'none';
    verifyBtn.style.display = 'block';
    
    // Start timer
    startOTPTimer();
    
    // Show success message
    showNotification('OTP sent successfully!');
}

// Handle Verify OTP
function handleVerifyOTP() {
    const enteredOTP = otpInput.value;
    
    if (enteredOTP.length !== 6) {
        showNotification('Please enter a valid 6-digit OTP');
        return;
    }
    
    if (enteredOTP === generatedOTP) {
        // Store user session
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userMobile', mobileInput.value);
        
        // Show success message
        showNotification('Login successful!');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showNotification('Invalid OTP. Please try again.');
    }
}

// Handle Resend OTP
function handleResendOTP(e) {
    e.preventDefault();
    handleSendOTP();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Event Listeners
loginBtn.addEventListener('click', handleSendOTP);
verifyBtn.addEventListener('click', handleVerifyOTP);

// Input validation
mobileInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

otpInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('userLoggedIn') === 'true') {
        window.location.href = 'index.html';
    }
}); 