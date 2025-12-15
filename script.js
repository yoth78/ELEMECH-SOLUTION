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
        mainNav.classList.toggle('active');
        mobileMenuBtn.innerHTML = mainNav.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
}

// Close mobile menu when clicking a link
document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

function closeMenu() {
    if (mainNav) mainNav.classList.remove('active');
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
// Form Submission (Mobile Safe)
// -------------------------------
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const message = document.getElementById('message')?.value || '';

        alert(
            `Thank you ${name}! Your message has been received. We will contact you at ${email} shortly.`
        );

        contactForm.reset();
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
