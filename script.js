// Smooth scrolling for anchor links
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

// FAQ Accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const faqItem = this.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            }
        });
        
        // Toggle current FAQ item
        if (isActive) {
            faqItem.classList.remove('active');
            this.setAttribute('aria-expanded', 'false');
        } else {
            faqItem.classList.add('active');
            this.setAttribute('aria-expanded', 'true');
        }
    });
});

// Form handling
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.phone || !data.email || !data.injury) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\(\)\-]+$/;
        if (!phoneRegex.test(data.phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // In a real application, you would send this data to a server
        // For now, we'll show a success message
        console.log('Form submitted with data:', data);
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.style.cssText = `
            background-color: #d4edda;
            color: #155724;
            padding: 1rem;
            border-radius: 6px;
            margin-bottom: 1rem;
            text-align: center;
            font-weight: 600;
        `;
        successMessage.textContent = 'Thank you! Your appointment request has been submitted. We will contact you shortly.';
        
        // Insert success message before form
        bookingForm.parentElement.insertBefore(successMessage, bookingForm);
        
        // Reset form
        bookingForm.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });
}

// Set minimum date for date input to today
const dateInput = document.getElementById('preferred-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Menu toggle (for mobile menu if needed in future)
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        // This can be expanded if a mobile menu is added
        console.log('Menu toggle clicked');
    });
}

// Enhanced scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const animationObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered delay for multiple items
            setTimeout(() => {
                entry.target.classList.add('animated');
            }, index * 100);
            animationObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    // Service cards with stagger
    document.querySelectorAll('.service-card').forEach((el, index) => {
        animationObserver.observe(el);
    });

    // Testimonials
    document.querySelectorAll('.testimonial').forEach((el, index) => {
        animationObserver.observe(el);
    });

    // Why choose items
    document.querySelectorAll('.why-choose-item').forEach((el, index) => {
        animationObserver.observe(el);
    });

    // Doctor image
    const doctorImage = document.querySelector('.doctor-image');
    if (doctorImage) {
        animationObserver.observe(doctorImage);
    }

    // FAQ items
    document.querySelectorAll('.faq-item').forEach((el, index) => {
        animationObserver.observe(el);
    });

    // Booking form
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        animationObserver.observe(bookingForm);
    }

    // Section titles with fade in
    document.querySelectorAll('.section-title').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        const titleObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 200);
                    titleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        titleObserver.observe(el);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && scrolled < 500) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add counter animation for numbers (if any)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

