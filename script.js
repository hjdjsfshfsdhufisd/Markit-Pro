// Check if user is authenticated
function isUserAuthenticated() {
    return sessionStorage.getItem('mp_authenticated') === 'true';
}

// Set user as authenticated
function setUserAuthenticated(value) {
    sessionStorage.setItem('mp_authenticated', value ? 'true' : 'false');
}

// Update UI based on authentication state
function updateAuthUI() {
    const signInLinks = document.querySelectorAll('a[href="signin.html"]');
    
    if (isUserAuthenticated()) {
        // Hide sign in links when user is authenticated
        signInLinks.forEach(link => {
            link.style.display = 'none';
        });
        
        // Show user is signed in indicator if on home page
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && !document.querySelector('.user-signed-in')) {
            const signedInItem = document.createElement('li');
            signedInItem.className = 'nav-item user-signed-in';
            signedInItem.setAttribute('role', 'none');
            
            const signedInLink = document.createElement('a');
            signedInLink.className = 'nav-link';
            signedInLink.setAttribute('role', 'menuitem');
            signedInLink.href = '#';
            signedInLink.innerHTML = '<i class="fas fa-user-check"></i> Signed In';
            
            signedInItem.appendChild(signedInLink);
            navMenu.appendChild(signedInItem);
        }
    } else {
        // Show sign in links when user is not authenticated
        signInLinks.forEach(link => {
            link.style.display = '';
        });
        
        // Remove signed in indicator if exists
        const signedInItem = document.querySelector('.user-signed-in');
        if (signedInItem) {
            signedInItem.remove();
        }
    }
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navOverlay = document.querySelector('.nav-overlay');

hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link, .dropdown-item, .btn-cta').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Scrollspy: highlight active nav link
const sectionIds = ['#home', '#services', '#about', '#testimonials', '#contact'];
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const id = `#${entry.target.id}`;
        const link = navLinks.find(a => a.getAttribute('href') === id);
        if (!link) return;
        if (entry.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active-link'));
            link.classList.add('active-link');
        }
    });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0.25 });

sectionIds.forEach(id => {
    const el = document.querySelector(id);
    if (el) scrollSpyObserver.observe(el);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Dropdown toggle (mobile + keyboard support)
const dropdown = document.querySelector('.dropdown');
const dropdownToggle = document.querySelector('.dropdown-toggle');
if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
        // On desktop, let hover handle; on mobile, toggle open
        if (window.innerWidth <= 1024) {
            e.preventDefault();
            const isOpen = dropdown.classList.toggle('open');
            dropdownToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('open');
            dropdownToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const formObject = {};
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Simple form validation
    if (!formObject.name || !formObject.email || !formObject.service || !formObject.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formObject.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
    contactForm.reset();
});

}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(style);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .feature');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Counter animation for hero stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (target === 95 ? '%' : target === 500 ? '+' : 'M+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (target === 95 ? '%' : target === 500 ? '+' : 'M+');
        }
    }, 16);
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = document.querySelectorAll('.stat h3');
            stats.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('500')) {
                    animateCounter(stat, 500);
                } else if (text.includes('50M')) {
                    animateCounter(stat, 50);
                } else if (text.includes('95')) {
                    animateCounter(stat, 95);
                }
            });
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyle);

// Button click effects
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add smooth reveal animation for sections
const revealElements = document.querySelectorAll('.section-header, .about-text, .contact-info');
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication status on page load
    updateAuthUI();
    
    // Handle "I don't have code" button click

    
    // Handle verification button click
    const verifyBtn = document.getElementById('verifyBtn');
    const codeInput = document.getElementById('codeInput');
    const verifyBlock = document.getElementById('verifyBlock');
    const clientCodeBlock = document.getElementById('clientCodeBlock');
    
    if (verifyBtn && codeInput) {
        verifyBtn.addEventListener('click', function(){
            const code = codeInput.value.trim();
            if(code.length !== 6 || !/^\d+$/.test(code)){
                showNotification('Please enter a valid 6-digit code.', 'error');
                return;
            }
            const generatedCode = sessionStorage.getItem('mp_code') || '123456';
            if(code === generatedCode){
                // Set user as authenticated
                setUserAuthenticated(true);
                
                if(verifyBlock) verifyBlock.style.display = 'none';
                if(clientCodeBlock) clientCodeBlock.style.display = 'block';
                showNotification('Verification successful!', 'success');
                
                // Update UI to reflect authenticated state
                updateAuthUI();
            } else {
                showNotification('Invalid code. Please try again.', 'error');
            }
        });
    }
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
    // Mark tilt and reveal targets
    document.querySelectorAll('.service-card, .testimonial-card, .feature').forEach(el => el.classList.add('tilt', 'reveal'));

    // Load marketing lottie animation if container exists
    const lottieContainer = document.getElementById('lottie-hero');
    if (lottieContainer && window.lottie) {
        window.lottie.loadAnimation({
            container: lottieContainer,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'https://assets10.lottiefiles.com/packages/lf20_9wpyhdzo.json'
        });
    }
    // Hero toolbox toggle
    const heroToolboxBtn = document.getElementById('heroToolboxBtn');
    const heroToolboxPanel = document.getElementById('heroToolboxPanel');
    if (heroToolboxBtn && heroToolboxPanel) {
        heroToolboxBtn.addEventListener('click', () => {
            heroToolboxPanel.classList.toggle('open');
            const open = heroToolboxPanel.classList.contains('open');
            heroToolboxPanel.setAttribute('aria-hidden', open ? 'false' : 'true');
        });
    }

    // Comments feature (requires sign-in)
    const commentsList = document.getElementById('commentsList');
    const commentForm = document.getElementById('commentForm');
    const commentText = document.getElementById('commentText');
    const commentLocked = document.getElementById('commentLocked');
    const isVerified = (sessionStorage.getItem('mp_verified') === '1');

    function loadComments(){
        try { return JSON.parse(localStorage.getItem('mp_comments') || '[]'); } catch(e){ return []; }
    }
    function saveComments(list){
        try { localStorage.setItem('mp_comments', JSON.stringify(list)); } catch(e){}
    }
    function renderComments(){
        if (!commentsList) return;
        const list = loadComments();
        commentsList.innerHTML = '';
        list.forEach(item => {
            const card = document.createElement('div');
            card.className = 'testimonial-card reveal';
            card.innerHTML = `<div class="testimonial-content"><p>${item.text}</p></div><div class="testimonial-author"><div class="author-avatar"><i class="fas fa-user"></i></div><div class="author-info"><h4>${item.user || 'Client'}</h4><p>${new Date(item.time).toLocaleString()}</p></div></div>`;
            commentsList.appendChild(card);
        });
    }
    renderComments();

    if (commentForm && commentText) {
        if (!isVerified) {
            commentForm.style.display = 'none';
            if (commentLocked) commentLocked.style.display = 'block';
        } else {
            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const text = (commentText.value || '').trim();
                if (!text) return;
                const list = loadComments();
                list.unshift({ text, time: Date.now(), user: 'Verified Client' });
                saveComments(list);
                commentText.value = '';
                renderComments();
                if (window.showNotification) showNotification('Comment posted!', 'success');
            });
        }
    }
});

console.log('MarketPro website loaded successfully! 🚀');

// Spotlight mouse move
const spotlight = document.querySelector('.spotlight');
if (spotlight) {
    window.addEventListener('mousemove', (e) => {
        spotlight.style.setProperty('--mx', `${e.clientX}px`);
        spotlight.style.setProperty('--my', `${e.clientY}px`);
    });
}

// 3D tilt on cards
function attachTilt(el) {
    const strength = 12;
    let rect;
    function onMove(e){
        rect = rect || el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -strength;
        const ry = ((x / rect.width) - 0.5) * strength;
        el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
    function onLeave(){
        rect = null;
        el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    }
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
}

document.querySelectorAll('.tilt').forEach(attachTilt);

// Staggered reveal
const revealObserver2 = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver2.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    revealObserver2.observe(el);
});
