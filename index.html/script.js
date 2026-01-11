/* ============================================
   CAFE PRIME - JavaScript Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Navigation
    // ========================================
    
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ========================================
    // Smooth Scroll
    // ========================================
    
    document.querySelectorAll('a[href^=\"#\"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            var target = document.querySelector(targetId);
            if (target) {
                var offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // Scroll Reveal Animations
    // ========================================
    
    function revealOnScroll() {
        var reveals = document.querySelectorAll('.scroll-reveal');
        var windowHeight = window.innerHeight;
        var revealPoint = 150;
        
        reveals.forEach(function(element) {
            var elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Add scroll-reveal class to elements
    var sectionsToReveal = [
        '.about-content',
        '.about-image-wrapper',
        '.menu-card',
        '.experience-card',
        '.location-content',
        '.location-image-wrapper',
        '.contact-wrapper'
    ];
    
    sectionsToReveal.forEach(function(selector) {
        document.querySelectorAll(selector).forEach(function(el) {
            el.classList.add('scroll-reveal');
        });
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
    
    // ========================================
    // Contact Form
    // ========================================
    
    var contactForm = document.getElementById('contact-form');
    var formSuccess = document.getElementById('form-success');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            var submitBtn = this.querySelector('button[type=\"submit\"]');
            var originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(function() {
                contactForm.style.display = 'none';
                formSuccess.classList.add('show');
                
                // Reset form
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
    
    // ========================================
    // Image Lazy Loading with Fade
    // ========================================
    
    var images = document.querySelectorAll('img[loading=\"lazy\"]');
    
    images.forEach(function(img) {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // If already loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
    
    // ========================================
    // Parallax Effect (subtle)
    // ========================================
    
    var heroImage = document.querySelector('.hero-image');
    
    if (heroImage && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            var scrolled = window.scrollY;
            var rate = scrolled * 0.15;
            heroImage.style.transform = 'translateY(' + rate + 'px) scale(1.03)';
        });
    }
    
    // ========================================
    // Active navigation link highlighting
    // ========================================
    
    var sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        var scrollY = window.scrollY;
        
        sections.forEach(function(section) {
            var sectionHeight = section.offsetHeight;
            var sectionTop = section.offsetTop - 100;
            var sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // ========================================
    // Intersection Observer for animations
    // ========================================
    
    if ('IntersectionObserver' in window) {
        var observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.scroll-reveal').forEach(function(el) {
            observer.observe(el);
        });
    }
    
    console.log('Cafe Prime - Landing page initialized');
});
