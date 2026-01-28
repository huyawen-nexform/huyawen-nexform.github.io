// ==================== 
// NEXFORM PARTNERS - INTERACTIVE SCRIPTS
// Modern Smooth Interactions & Animations
// ====================

// ==================== NAVBAR FUNCTIONALITY ====================

const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = navMenu.querySelectorAll('a');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.setAttribute('aria-expanded', 
        navMenu.classList.contains('active') ? 'true' : 'false'
    );
});

// Close mobile menu when nav link clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
});

// ==================== SMOOTH SCROLL ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe animated elements
document.querySelectorAll('.section-header, .service-card, .approach-card, .experience-item, .highlight-item').forEach(el => {
    observer.observe(el);
});

// ==================== CONTACT SECTION ==================== 

// No form handling needed - using simple link-based contact

// ==================== PARALLAX EFFECT ====================

const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) {
        const scrollY = window.scrollY;
        if (heroBackground && scrollY < 1000) {
            heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    }
});

// ==================== KEYBOARD NAVIGATION ====================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }
    
    // Quick jump to contact form with Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// ==================== PERFORMANCE OPTIMIZATIONS ====================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== THEME DETECTION ====================

// Detect user's preferred color scheme
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

function updateTheme(isDark) {
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

updateTheme(prefersDark.matches);
prefersDark.addEventListener('change', (e) => updateTheme(e.matches));

// ==================== UTILITY FUNCTIONS ====================

/**
 * Debounce function for performance-intensive operations
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==================== SCROLL POSITION RESTORATION ====================

window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('scrollPosition', window.scrollY);
});

window.addEventListener('load', () => {
    const scrollPosition = sessionStorage.getItem('scrollPosition');
    if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
    }
});

// ==================== CONSOLE WELCOME MESSAGE ====================

console.log('%c🚀 Welcome to Nexform Partners', 'font-size: 16px; color: #00d4ff; font-weight: bold;');
console.log('%cExperience • Strategy • Transformation', 'font-size: 12px; color: #b4b9d1;');
console.log('%cReady to transform your organization?', 'font-size: 11px; color: #00d4ff; margin-top: 10px;');

// ==================== ACCESSIBILITY ENHANCEMENTS ====================

// Add focus visible styles for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ==================== SERVICE CARD INTERACTIONS ====================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ==================== INITIALIZATION ====================

// Initialize all interactive features on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ Nexform Partners interactive features initialized');
    
    // Add loading class to body
    document.body.classList.add('loaded');
    
    // Trigger any pending animations
    document.querySelectorAll('[style*="animation"]').forEach(el => {
        el.style.animationPlayState = 'running';
    });
});
