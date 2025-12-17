// ===============================
// script.js
// Desktop | Tablet | Mobile Compatible
// ===============================


// -------------------------------
// Theme Toggle Functionality
// -------------------------------
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

// -------------------------------
// Theme toggle event listener
// -------------------------------
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateThemeIcon();
}

// Update theme icon based on current mode
function updateThemeIcon() {
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (!icon) return;

        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}


// -------------------------------
// Mobile / Tablet Menu Toggle (FIXED)
// -------------------------------
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn && mainNav) {
    const toggleMenu = () => {
        const isActive = mainNav.classList.contains('active');
        
        if (isActive) {
            // Close menu
            mainNav.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            document.body.style.overflow = ''; // Restore scrolling
        } else {
            // Open menu
            mainNav.classList.add('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
            document.body.style.overflow = 'hidden'; // Prevent body scrolling
        }
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
}

// Close mobile menu when clicking a link
if (mainNav) {
    document.querySelectorAll('#mainNav a, #mainNav button').forEach(element => {
        element.addEventListener('click', closeMenu);
    });
}

function closeMenu() {
    if (mainNav) {
        mainNav.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
    if (mobileMenuBtn) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
}

// Auto-close menu when resizing to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav?.classList.contains('active')) {
        closeMenu();
    }
});


// -------------------------------
// Form Submission with EmailJS
// -------------------------------
// CONFIGURATION REQUIRED:
// 1. Replace 'YOUR_PUBLIC_KEY' with your EmailJS Public Key
// 2. Replace 'YOUR_SERVICE_ID' with your EmailJS Service ID  
// 3. Replace 'YOUR_TEMPLATE_ID' with your EmailJS Template ID
// Get these from: https://dashboard.emailjs.com/
// See EMAIL_SETUP_INSTRUCTIONS.md for detailed setup guide

const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'STGvH3KwQ60RCn5Pg',
    SERVICE_ID: 'service_kgm8tfb',
    TEMPLATE_ID: 'template_1ik75la',
    TO_EMAIL: 'yoseflulseged56@gmail.com'
};


// -------------------------------
// Scroll Animations
// -------------------------------
const fadeElements = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    fadeElements.forEach(el => observer.observe(el));
} else {
    fadeElements.forEach(el => el.classList.add('visible'));
}


// -------------------------------
// Active Navigation Link
// -------------------------------
function setActiveNavLink() {
    const currentPage =
        window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('#mainNav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}


// -------------------------------
// Initialize After DOM Load
// -------------------------------
document.addEventListener('DOMContentLoaded', function () {
    setActiveNavLink();
    updateThemeIcon();
});


