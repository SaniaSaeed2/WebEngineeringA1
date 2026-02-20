
// ==========================================
// DOM Content Loaded Event
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initProgramTabs();
    initBackToTop();
    initContactForm();
    initNavbarScroll();
    initSmoothScroll();
});

// ==========================================
// Navigation - Mobile Toggle
// ==========================================
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            this.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (navToggle) {
                navToggle.classList.remove('active');
            }
        });
    });

    // Highlight active navigation link on scroll
    highlightActiveNavLink();
}

// ==========================================
// Smooth Scroll for Navigation Links
// ==========================================
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate offset for fixed navbar
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// Highlight Active Navigation Link 
// ==========================================
function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const navHeight = document.getElementById('navbar').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }, { passive: true }); 
}

// ==========================================
// Fade-in Animations on Scroll (optimized)
// ==========================================
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    // Use a more performant threshold for animation trigger
    const observerOptions = {
        root: null,
        rootMargin: '50px', 
        threshold: 0.05 // Lower threshold for earlier trigger
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class without delays for better perf
                entry.target.classList.add('visible');
                
                // Stop observing once animated 
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Trigger animation for hero elements immediately (no delays for faster load)
    const heroElements = document.querySelectorAll('.hero .fade-in');
    heroElements.forEach((element) => {
        element.classList.add('visible');
    });
}

// ==========================================
// Program Tabs Switching
// ==========================================
function initProgramTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const programContents = document.querySelectorAll('.program-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            programContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show target content with animation
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                
                // Re-trigger fade-in animation for new content
                const fadeElements = targetContent.querySelectorAll('.fade-in');
                fadeElements.forEach(element => {
                    element.classList.remove('visible');
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, 100);
                });
            }
        });
    });
}

// ==========================================
// Program Accordion Toggle
// ==========================================
function toggleProgram(element) {
    
    const parentCard = element.closest('.program-card');
    const allPrograms = parentCard.querySelectorAll('.program-item');
    
    allPrograms.forEach(program => {
        if (program !== element && program.classList.contains('active')) {
            program.classList.remove('active');
        }
    });
    
    // Toggle current program
    element.classList.toggle('active');
}

// ==========================================
// Back to Top Button (optimized)
// ==========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true }); 
        
     
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// Navbar Scroll Effects 
// ==========================================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true }); /* Passive listener */
    }
}

// ==========================================
// Contact Form Handling
// ==========================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Validate form data
            if (validateForm(data)) {
                // disable submit button while sending
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.dataset.originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                }

                // Submit form to FormSubmit.co
                setTimeout(() => {
                    contactForm.submit();
                }, 300);
            }
        });
    }
}

// ==========================================
// Form Validation
// ==========================================
function validateForm(data) {
    // Check required fields
    if (!data.firstName || !data.lastName || !data.email || !data.subject || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }

    // Optional phone validation (basic)
    if (data.phone && data.phone.trim().length > 0) {
        const phoneRegex = /^[0-9+\-()\s]{7,20}$/;
        if (!phoneRegex.test(data.phone)) {
            showNotification('Please enter a valid phone number.', 'error');
            return false;
        }
    }

    // Message length
    if (data.message.trim().length < 10) {
        showNotification('Message is too short. Please provide more details.', 'error');
        return false;
    }
    
    return true;
}

// ==========================================
// Notification System
// ==========================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" aria-label="Close notification"><i class="fas fa-times"></i></button>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Close button functionality using CSS class to trigger animation
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.add('hide');
            setTimeout(() => {
                if (notification.parentNode) notification.remove();
            }, 300);
        }
    }, 5000);
}

// ==========================================
// Parallax Effect for Hero Section 
// ==========================================
window.addEventListener('scroll', function() {
    const heroBackground = document.querySelector('.hero-background img');
    
    if (heroBackground && window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.15; 
        heroBackground.style.transform = `translate3d(0, ${rate}px, 0)`; 
    }
}, { passive: true }); /* passive listener for better scroll performance */

// ==========================================
// Counter Animation for Stats
// ==========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    }
    
    updateCounter();
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ==========================================
// Lazy Loading Images
// ==========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// Keyboard Navigation Support
// ==========================================
document.addEventListener('keydown', function(e) {
    
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.getElementById('navToggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// ==========================================
// Preloader (Optional)
// ==========================================
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }
});

// ==========================================
// Console Welcome Message
// ==========================================
console.log('%c Welcome to PAF-IAST ', 'background: linear-gradient(135deg, #1e4d8c, #2d6bc4); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology ', 'color: #1e4d8c; font-size: 14px;');
console.log('%c For inquiries, visit: https://paf-iast.edu.pk/', 'color: #6b6b7b; font-size: 12px;');
