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
    SERVICE_ID: 'service_eq84e5c',
    TEMPLATE_ID: 'template_oo7eodn',
    TO_EMAIL: 'Yosef.Luleseged@addispcb.com'
};

// Initialize EmailJS if configured
if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.PUBLIC_KEY !== 'STGvH3KwQ60RCn5Pg') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const phone = document.getElementById('phone')?.value || '';
        const service = document.getElementById('service')?.value || 'Not specified';
        const message = document.getElementById('message')?.value || '';

        // Show loading state
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Check if EmailJS is configured
        if (typeof emailjs === 'undefined' || 
            EMAILJS_CONFIG.PUBLIC_KEY === 'STGvH3KwQ60RCn5Pg' ||
            EMAILJS_CONFIG.SERVICE_ID === 'service_eq84e5c' ||
            EMAILJS_CONFIG.TEMPLATE_ID === 'template_oo7eodn') {
            
            // EmailJS not configured - show setup message
            alert('Email service is not configured yet. Please see EMAIL_SETUP_INSTRUCTIONS.md for setup.\n\nFor now, please contact us directly at: ' + EMAILJS_CONFIG.TO_EMAIL);
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            return;
        }

        // EmailJS template parameters
        const templateParams = {
            to_email: EMAILJS_CONFIG.TO_EMAIL,
            from_name: name,
            from_email: email,
            phone: phone || 'Not provided',
            service_interest: service,
            message: message,
            reply_to: email
        };

        // Send email using EmailJS
        emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
            .then(function(response) {
                // Success
                alert(`Thank you ${name}! Your message has been sent successfully to ${EMAILJS_CONFIG.TO_EMAIL}. We will contact you at ${email} shortly.`);
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }, function(error) {
                // Error
                console.error('EmailJS Error:', error);
                alert('Sorry, there was an error sending your message. Please try again later or contact us directly at ' + EMAILJS_CONFIG.TO_EMAIL);
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            });
    });
}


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



