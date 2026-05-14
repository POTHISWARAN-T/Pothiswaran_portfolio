// script.js - Portfolio Interactions

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Intersection Observer for Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal animation to sections and cards
    const revealElements = document.querySelectorAll('section, .glass-panel');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(el);

        // Fallback: If for some reason the observer doesn't trigger, show the element after 1.5s
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 1500);
    });

    // 3. Navbar background change on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(15, 23, 42, 0.95)';
            nav.style.height = '60px';
        } else {
            nav.style.background = 'rgba(15, 23, 42, 0.8)';
            nav.style.height = '70px';
        }
    });

    // 4. Parallax effect for Background Mesh
    window.addEventListener('mousemove', (e) => {
        const mesh = document.querySelector('.bg-mesh');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        mesh.style.background = `
            radial-gradient(circle at ${20 + x * 10}% ${30 + y * 10}%, rgba(59, 130, 246, 0.08) 0%, transparent 40%),
            radial-gradient(circle at ${80 - x * 10}% ${70 - y * 10}%, rgba(34, 211, 238, 0.08) 0%, transparent 40%)
        `;
    });

    // 5. Active Link Highlighting
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
});
