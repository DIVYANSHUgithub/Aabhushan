// DOM Elements
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const mobileInput = document.getElementById('mobile');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const otpSection = document.getElementById('otp-section');
const otpInput = document.getElementById('otp');
const signupBtn = document.getElementById('signup-btn');
const verifyBtn = document.getElementById('verify-btn');
const otpTimer = document.getElementById('otp-timer');
const timerSpan = document.getElementById('timer');

// Variables
let timerInterval;
let generatedOTP;
let userData = {};

// Form validation functions
function validateFullName(name) {
    return name.length >= 3 && /^[a-zA-Z\s]+$/.test(name);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateMobile(mobile) {
    return /^[6-9]\d{9}$/.test(mobile);
}

function validatePassword(password) {
    return password.length >= 8 && 
           /[A-Z]/.test(password) && 
           /[a-z]/.test(password) && 
           /[0-9]/.test(password);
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

// Handle Sign Up
function handleSignUp() {
    // Validate all fields
    if (!validateFullName(fullnameInput.value)) {
        showNotification('Please enter a valid full name (at least 3 characters, letters only)');
        return;
    }

    if (!validateEmail(emailInput.value)) {
        showNotification('Please enter a valid email address');
        return;
    }

    if (!validateMobile(mobileInput.value)) {
        showNotification('Please enter a valid 10-digit mobile number');
        return;
    }

    if (!validatePassword(passwordInput.value)) {
        showNotification('Password must be at least 8 characters long and contain uppercase, lowercase, and numbers');
        return;
    }

    if (passwordInput.value !== confirmPasswordInput.value) {
        showNotification('Passwords do not match');
        return;
    }

    // Check if email or mobile already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(user => user.email === emailInput.value)) {
        showNotification('Email already registered');
        return;
    }
    if (users.some(user => user.mobile === mobileInput.value)) {
        showNotification('Mobile number already registered');
        return;
    }

    // Store user data temporarily
    userData = {
        fullname: fullnameInput.value,
        email: emailInput.value,
        mobile: mobileInput.value,
        password: passwordInput.value
    };

    // Generate and store OTP
    generatedOTP = generateOTP();
    console.log('Generated OTP:', generatedOTP); // For testing purposes
    
    // Show OTP section
    otpSection.style.display = 'block';
    signupBtn.style.display = 'none';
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
        // Store user data in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Set current user as logged in
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userMobile', userData.mobile);
        localStorage.setItem('userName', userData.fullname);
        
        // Show success message
        showNotification('Account created successfully!');
        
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
    handleSignUp();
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

// Add password strength indicator
function updatePasswordStrength() {
    const password = passwordInput.value;
    const strength = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password)
    };
    
    const strengthText = document.createElement('div');
    strengthText.className = 'password-requirements';
    strengthText.innerHTML = `
        Password must have:
        <ul>
            <li class="${strength.length ? 'valid' : 'invalid'}">At least 8 characters</li>
            <li class="${strength.uppercase ? 'valid' : 'invalid'}">One uppercase letter</li>
            <li class="${strength.lowercase ? 'valid' : 'invalid'}">One lowercase letter</li>
            <li class="${strength.number ? 'valid' : 'invalid'}">One number</li>
        </ul>
    `;
    
    const existingRequirements = document.querySelector('.password-requirements');
    if (existingRequirements) {
        existingRequirements.remove();
    }
    
    passwordInput.parentNode.appendChild(strengthText);
}

// Event Listeners
signupBtn.addEventListener('click', handleSignUp);
verifyBtn.addEventListener('click', handleVerifyOTP);

// Input validation
mobileInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

otpInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '');
});

passwordInput.addEventListener('input', updatePasswordStrength);

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('userLoggedIn') === 'true') {
        window.location.href = 'index.html';
    }
}); 