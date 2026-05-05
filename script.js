// Vercel Speed Insights
(function() {
    window.si = window.si || function () { 
        (window.siq = window.siq || []).push(arguments); 
    };
})();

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
    const singleElements = document.querySelectorAll('.section-title, .about-content, .hero-content, .reveal-text, .img-reveal, .slide-in-left, .slide-in-right');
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
                // For hero content specifically, we might want to trigger children
                if (entry.target.classList.contains('hero-content')) {
                    entry.target.querySelectorAll('h1, p, .hero-btn-group').forEach(child => {
                        child.classList.add('visible');
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    singleElements.forEach(elem => {
        if (!elem.classList.contains('reveal-text') && !elem.classList.contains('img-reveal')) {
            elem.classList.add('fade-in');
        }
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
                    }, index * 150);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { ...observerOptions, threshold: 0.05 });

    grids.forEach(grid => {
        Array.from(grid.children).forEach(child => {
            if (!child.classList.contains('img-reveal')) {
                child.classList.add('fade-in');
            }
        });
        staggerObserver.observe(grid);
    });

    // Hero Parallax Effect
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;
        if (hero && scrollValue < window.innerHeight) {
            hero.style.backgroundPositionY = `${scrollValue * 0.5}px`;
        }
    });

    // Magnetic Button Effect (Subtle)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseout', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // Pulse effect for main CTA
    const mainBtn = document.querySelector('.hero .btn');
    if (mainBtn) mainBtn.classList.add('pulse-btn');

    // Header Background on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '5px 0';
        } else {
            header.style.background = 'white';
            header.style.backdropFilter = 'none';
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            header.style.padding = '0';
        }
    });
});
