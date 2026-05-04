window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const body = document.body;

    if (preloader) {
        // Add a minimum delay of 2 seconds so the user can actually see the premium loader
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                body.classList.remove('loader-active');
                preloader.style.display = 'none';
            }, 1000); // Matches the updated slower CSS transition duration
        }, 2000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Scroll Animations (Intersection Observer)
    // Select elements that should animate individually or as groups
    const singleElements = document.querySelectorAll('.section-title, .about-content, .hero-content');
    const grids = document.querySelectorAll('.services-grid, .menu-grid, .features-grid, .gallery-grid, .pricing-grid');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    singleElements.forEach(elem => {
        elem.classList.add('fade-in');
        appearOnScroll.observe(elem);
    });

    // Staggered Grid Animation
    const staggerObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 150); // 150ms delay between each item
                });
                observer.unobserve(entry.target);
            }
        });
    }, { ...observerOptions, threshold: 0.05 });

    grids.forEach(grid => {
        Array.from(grid.children).forEach(child => {
            child.classList.add('fade-in'); // Ensure children start hidden
        });
        staggerObserver.observe(grid);
    });

    // Pulse effect for main CTA
    const mainBtn = document.querySelector('.hero .btn');
    if (mainBtn) mainBtn.classList.add('pulse-btn');

    // Header Background on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '5px 0';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            header.style.padding = '0'; // default css padding if any, or reset
        }
    });
});
