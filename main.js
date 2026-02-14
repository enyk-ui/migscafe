/* ============================================
   MIG'S CAFE — MAIN.JS
   Navigation, Scroll Effects, Animations
   ============================================ */

(function () {
    'use strict';

    // ── DOM Elements ──
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');

    // ── Mobile Menu Toggle ──
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ── Navbar Scroll Effect ──
    function handleNavScroll() {
        if (!navbar) return;
        // Skip for pages where nav is always solid (like menu.html)
        if (navbar.classList.contains('nav--scrolled') && !document.querySelector('.hero')) return;

        if (window.scrollY > 60) {
            navbar.classList.add('nav--scrolled');
        } else {
            navbar.classList.remove('nav--scrolled');
        }
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); // Run on load

    // ── Smooth Scroll for Anchor Links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Intersection Observer for Fade-In Animations ──
    const fadeElements = document.querySelectorAll(
        '.about-strip__item, .vibe__item, .menu-preview__card, .location__detail, .social__item, .section-header'
    );

    if ('IntersectionObserver' in window && fadeElements.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.1
        };

        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation delay
                    const delay = Math.min(index * 80, 400);
                    entry.target.style.transitionDelay = `${delay}ms`;
                    entry.target.classList.add('fade-in', 'visible');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => {
            el.classList.add('fade-in');
            fadeObserver.observe(el);
        });
    }

    // ── Menu Page: Tab Navigation ──
    const menuTabs = document.querySelectorAll('.menu-nav__tab');
    if (menuTabs.length > 0) {
        menuTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Update active tab
                menuTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Scroll to target section
                const targetId = tab.getAttribute('data-target');
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    const menuNavHeight = document.querySelector('.menu-nav')?.offsetHeight || 0;
                    const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - menuNavHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Update active tab on scroll
        const menuSections = document.querySelectorAll('.menu-section');
        if (menuSections.length > 0) {
            window.addEventListener('scroll', () => {
                const menuNavHeight = document.querySelector('.menu-nav')?.offsetHeight || 0;
                let current = '';

                menuSections.forEach(section => {
                    const sectionTop = section.offsetTop - menuNavHeight - 100;
                    if (window.pageYOffset >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });

                menuTabs.forEach(tab => {
                    tab.classList.remove('active');
                    if (tab.getAttribute('data-target') === current) {
                        tab.classList.add('active');
                    }
                });
            }, { passive: true });
        }
    }

    // ── Active Nav Link Highlighting ──
    const sections = document.querySelectorAll('section[id], header[id]');
    if (sections.length > 0) {
        window.addEventListener('scroll', () => {
            const navHeight = navbar ? navbar.offsetHeight : 0;
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - navHeight - 120;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('nav__link--active');
                const href = link.getAttribute('href');
                if (href === `#${current}` || (href.includes('#') && href.split('#')[1] === current)) {
                    link.classList.add('nav__link--active');
                }
            });
        }, { passive: true });
    }

    // ── Parallax-lite for Hero (desktop only) ──
    const hero = document.querySelector('.hero');
    if (hero && window.matchMedia('(min-width: 1024px)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = `${scrolled * 0.35}px`;
            }
        }, { passive: true });
    }

    // ── Console Easter Egg ──
    console.log(
        '%c☕ Mig\'s Cafe %c— Your Daily Neighborhood Escape',
        'color: #A67C52; font-size: 18px; font-weight: bold; font-family: Georgia, serif;',
        'color: #6B6B6B; font-size: 14px; font-family: sans-serif;'
    );
    console.log('Built with care. Come visit us!');

})();
