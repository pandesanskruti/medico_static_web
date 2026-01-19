// ==================== Navbar Scroll Effect ====================
const navbar = document.getElementById('mainNav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ==================== Active Navigation Link ====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== Live Counter Animation ====================
const counters = document.querySelectorAll('.stat-number');
let counterAnimated = false;
let liveCounterIntervals = [];

const animateCounters = () => {
    counters.forEach((counter, index) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds for initial animation
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (target === 24 ? '' : '+');

                // Start live updates after initial animation
                // Only for customer counters (not for percentage or hours)
                if (target > 100) {
                    startLiveCounter(counter, target);
                }
            }
        };

        updateCounter();
    });
};

// Function to make counter live with continuous updates
const startLiveCounter = (counter, baseValue) => {
    let currentValue = baseValue;

    // Update every 3-5 seconds with random increments
    const interval = setInterval(() => {
        // Random increment between 1-5
        const increment = Math.floor(Math.random() * 5) + 1;
        currentValue += increment;

        // Animate the change
        let displayValue = parseInt(counter.textContent.replace('+', ''));
        const steps = 20;
        const stepIncrement = increment / steps;
        let step = 0;

        const animateIncrement = setInterval(() => {
            if (step < steps) {
                displayValue += stepIncrement;
                counter.textContent = Math.floor(displayValue) + '+';
                step++;
            } else {
                clearInterval(animateIncrement);
                counter.textContent = currentValue + '+';
            }
        }, 50);

    }, Math.random() * 2000 + 3000); // Random interval between 3-5 seconds

    liveCounterIntervals.push(interval);
};


// Trigger counter animation when hero section is in view
const heroSection = document.querySelector('.hero-section');
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            animateCounters();
            counterAnimated = true;
        }
    });
}, observerOptions);

if (heroSection) {
    observer.observe(heroSection);
}

// ==================== Scroll to Top Button ====================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Scroll Animations ====================
const observeElements = document.querySelectorAll('.service-card, .product-card, .feature-item');

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            elementObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

observeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    elementObserver.observe(element);
});

// ==================== Product Card Interactions ====================
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    const addToCartBtn = card.querySelector('.btn');

    addToCartBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';

        this.style.position = 'relative';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        // Show success message
        const productName = card.querySelector('h4').textContent;
        showNotification(`${productName} added to cart!`, 'success');
    });
});

// ==================== Contact Form Handling ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);

        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Sent!';
            showNotification('Message sent successfully! We will get back to you soon.', 'success');

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                this.reset();
            }, 2000);
        }, 1500);
    });
}

// ==================== Newsletter Form ====================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;

        showNotification('Thank you for subscribing to our newsletter!', 'success');
        this.reset();
    });
}

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)' : 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.16);
        z-index: 10000;
        display: flex;
        align-items: center;
        font-weight: 600;
        animation: slideInRight 0.4s ease, slideOutRight 0.4s ease 2.6s;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== Service Cards Hover Effect ====================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== Parallax Effect for Hero ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const floatingCards = document.querySelectorAll('.floating-card');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;

        floatingCards.forEach((card, index) => {
            card.style.transform = `translateY(${scrolled * (0.1 + index * 0.05)}px)`;
        });
    }
});

// ==================== Loading Animation ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== Mobile Menu Close on Click ====================
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggler && navbarCollapse) {
    document.addEventListener('click', (e) => {
        const isClickInside = navbarCollapse.contains(e.target) || navbarToggler.contains(e.target);

        if (!isClickInside && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    });
}

// ==================== Initialize ====================
console.log('%c🏥 MediCare Plus ', 'background: linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%); color: white; font-size: 20px; padding: 10px 20px; border-radius: 8px;');
console.log('%cWebsite loaded successfully!', 'color: #10b981; font-size: 14px; font-weight: bold;');
