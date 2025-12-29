// Caffeine & Co. JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const nav = document.querySelector('.nav');
    const headerActions = document.querySelector('.header-actions');
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav a, .footer-section a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Header Background Change on Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(245, 241, 232, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#F5F1E8';
            header.style.backdropFilter = 'none';
        }
    });

    // Search Button Functionality
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.addEventListener('click', function() {
        const searchTerm = prompt('What would you like to search for?');
        if (searchTerm) {
            alert(`Searching for: ${searchTerm}`);
            // In a real application, this would trigger a search function
        }
    });

    // Cart Button Functionality
    const cartBtn = document.querySelector('.cart-btn');
    let cartCount = 0;
    
    cartBtn.addEventListener('click', function() {
        if (cartCount === 0) {
            alert('Your cart is empty. Add some items first!');
        } else {
            alert(`You have ${cartCount} items in your cart.`);
        }
    });

    // Add to Cart Functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            cartCount++;
            const productName = this.closest('.product-card').querySelector('h3').textContent;
            
            // Visual feedback
            this.textContent = 'Added! ✓';
            this.style.backgroundColor = '#27AE60';
            
            setTimeout(() => {
                this.textContent = 'Add To Cart 🛒';
                this.style.backgroundColor = '#E67E22';
            }, 2000);
            
            // Update cart indicator
            updateCartIndicator();
            
            // Show notification
            showNotification(`${productName} added to cart!`);
        });
    });

    // Update Cart Indicator
    function updateCartIndicator() {
        if (cartCount > 0) {
            if (!document.querySelector('.cart-indicator')) {
                const indicator = document.createElement('span');
                indicator.className = 'cart-indicator';
                indicator.textContent = cartCount;
                cartBtn.style.position = 'relative';
                cartBtn.appendChild(indicator);
                
                // Add CSS for cart indicator
                const style = document.createElement('style');
                style.textContent = `
                    .cart-indicator {
                        position: absolute;
                        top: -5px;
                        right: -5px;
                        background-color: #E74C3C;
                        color: white;
                        border-radius: 50%;
                        width: 20px;
                        height: 20px;
                        font-size: 12px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-weight: bold;
                    }
                `;
                document.head.appendChild(style);
            } else {
                document.querySelector('.cart-indicator').textContent = cartCount;
            }
        }
    }

    // Testimonials Carousel
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');
    let currentTestimonial = 0;

    function showTestimonials(startIndex) {
        testimonialCards.forEach((card, index) => {
            if (window.innerWidth <= 768) {
                // Mobile: show one at a time
                card.style.display = index === startIndex ? 'block' : 'none';
            } else if (window.innerWidth <= 1024) {
                // Tablet: show two at a time
                card.style.display = (index >= startIndex && index < startIndex + 2) ? 'block' : 'none';
            } else {
                // Desktop: show all four
                card.style.display = 'block';
            }
        });
    }

    prevBtn.addEventListener('click', function() {
        currentTestimonial = currentTestimonial > 0 ? currentTestimonial - 1 : testimonialCards.length - 1;
        showTestimonials(currentTestimonial);
        this.style.backgroundColor = '#E67E22';
        nextBtn.style.backgroundColor = '#BDC3C7';
    });

    nextBtn.addEventListener('click', function() {
        currentTestimonial = currentTestimonial < testimonialCards.length - 1 ? currentTestimonial + 1 : 0;
        showTestimonials(currentTestimonial);
        this.style.backgroundColor = '#E67E22';
        prevBtn.style.backgroundColor = '#BDC3C7';
    });

    // Book Table Form Validation
    const bookingForm = document.querySelector('.booking-form form');
    const formInputs = bookingForm.querySelectorAll('input, select');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = {};
        
        formInputs.forEach(input => {
            const label = input.previousElementSibling.textContent.replace(':', '');
            formData[label] = input.value;
            
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderBottomColor = '#E74C3C';
                input.style.backgroundColor = '#FADBD8';
            } else {
                input.style.borderBottomColor = '#27AE60';
                input.style.backgroundColor = 'transparent';
            }
        });
        
        if (isValid) {
            showNotification('Table booking request submitted successfully!');
            bookingForm.reset();
            formInputs.forEach(input => {
                input.style.borderBottomColor = '#BDC3C7';
            });
        } else {
            showNotification('Please fill in all required fields.', 'error');
        }
    });

    // Newsletter Subscription
    const newsletterForm = document.querySelector('.newsletter');
    const newsletterInput = newsletterForm.querySelector('input');
    const newsletterBtn = newsletterForm.querySelector('button');
    
    newsletterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const email = newsletterInput.value.trim();
        
        if (email && isValidEmail(email)) {
            showNotification('Thank you for subscribing to our newsletter!');
            newsletterInput.value = '';
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });

    // Share Feedback Button
    const shareFeedbackBtn = document.querySelector('.share-feedback-btn');
    shareFeedbackBtn.addEventListener('click', function() {
        const feedback = prompt('We\'d love to hear your feedback! Please share your experience:');
        if (feedback && feedback.trim()) {
            showNotification('Thank you for your feedback! We appreciate it.');
        }
    });

    // Menu Item Hover Effects
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Product Card Hover Effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });

    // Animate Elements on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.menu-section, .sustainability, .bestsellers, .testimonials, .book-table');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Utility Functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNotification(message, type = 'success') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: ${type === 'error' ? '#E74C3C' : '#27AE60'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 25px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }

    // Initialize testimonials display
    showTestimonials(0);

    // Handle window resize for testimonials
    window.addEventListener('resize', function() {
        showTestimonials(currentTestimonial);
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });

    // Add click effects to buttons
    const buttons = document.querySelectorAll('button, .cta-btn, .view-menu-btn, .visit-shop-btn');
    buttons.forEach(button => {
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
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            // Add ripple animation
            if (!document.querySelector('#ripple-style')) {
                const style = document.createElement('style');
                style.id = 'ripple-style';
                style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    console.log('Caffeine & Co. website loaded successfully! ☕');
});