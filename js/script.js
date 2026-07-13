/**
 * ============================================================
 * CLEANPRO - PREMIUM CLEANING SERVICE LANDING PAGE
 * script.js - Main JavaScript
 * ============================================================
 */

'use strict';

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */

/**
 * Select a single DOM element
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - parent element (optional)
 * @returns {HTMLElement|null}
 */
const $ = (selector, parent = document) => parent.querySelector(selector);

/**
 * Select multiple DOM elements
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - parent element (optional)
 * @returns {NodeList}
 */
const $$ = (selector, parent = document) => parent.querySelectorAll(selector);

/**
 * Add event listener
 * @param {HTMLElement} el - element
 * @param {string} event - event name
 * @param {Function} cb - callback
 * @param {Object} options - event options
 */
const on = (el, event, cb, options = false) => {
    if (el) el.addEventListener(event, cb, options);
};

/* ============================================================
   DOM READY - Initialize everything when DOM is loaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCustomCursor();
    initScrollProgress();
    initNavbar();
    initSmoothScroll();
    initHeroParallax();
    initScrollAnimations();
    initCounterAnimation();
    initTestimonialSlider();
    initPortfolioFilter();
    initAccordion();
    initForms();
    initPricingToggle();
    initBackToTop();
    initDarkMode();
    initLazyLoading();
    initProgressBars();
    initYearUpdate();
});

/* ============================================================
   1. PRELOADER
   ============================================================ */
function initPreloader() {
    const preloader = $('#preloader');
    if (!preloader) return;

    document.body.classList.add('preloader-active');

    // Simulate loading progress
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('preloader-active');

        // Trigger AOS after preloader hides
        setTimeout(() => {
            triggerInitialAnimations();
        }, 200);
    }, 2200);
}

/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
function initCustomCursor() {
    const cursor = $('#cursor');
    const follower = $('#cursor-follower');
    if (!cursor || !follower) return;

    // Only show on non-touch devices
    if (window.matchMedia('(hover: none)').matches) {
        cursor.style.display = 'none';
        follower.style.display = 'none';
        return;
    }

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follower using RAF
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Enlarge on interactive elements
    const interactiveEls = $$('a, button, .portfolio-item, .why-card, .service-card, .icon-box, .blog-card');
    interactiveEls.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursor.style.opacity = '0.5';
            follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '1';
            follower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        follower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        follower.style.opacity = '0.6';
    });
}

/* ============================================================
   3. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
    const progressBar = $('#scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + '%';
        progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
    }, { passive: true });
}

/* ============================================================
   4. STICKY NAVBAR
   ============================================================ */
function initNavbar() {
    const header = $('#header');
    const hamburger = $('#hamburger');
    const navMenu = $('#nav-menu');
    const navLinks = $$('.nav-link');
    if (!header) return;

    let lastScrollY = 0;
    let menuOverlay = null;

    // Create mobile overlay
    menuOverlay = document.createElement('div');
    menuOverlay.className = 'menu-overlay';
    document.body.appendChild(menuOverlay);

    // Navbar scroll behavior
    function handleNavbarScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            header.classList.add('scrolled');
            header.classList.remove('transparent');
        } else {
            header.classList.remove('scrolled');
            header.classList.add('transparent');
        }

        // Hide on scroll down, show on scroll up (mobile)
        if (window.innerWidth <= 768) {
            if (scrollY > lastScrollY && scrollY > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollY = scrollY;
    }

    // Initialize navbar state
    header.classList.add('transparent');
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();

    // Hamburger toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            navMenu.classList.toggle('open');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(!isOpen));
            menuOverlay.classList.toggle('active');
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });

        menuOverlay.addEventListener('click', closeMenu);

        function closeMenu() {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Close on nav link click
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }

    // Active link on scroll
    const sections = $$('section[id], footer[id]');
    const observerOpts = { rootMargin: '-40% 0px -40% 0px' };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    link.removeAttribute('aria-current');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                        link.setAttribute('aria-current', 'page');
                    }
                });
            }
        });
    }, observerOpts);

    sections.forEach(section => sectionObserver.observe(section));
}

/* ============================================================
   5. SMOOTH SCROLLING
   ============================================================ */
function initSmoothScroll() {
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = $(targetId);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

/* ============================================================
   6. HERO PARALLAX
   ============================================================ */
function initHeroParallax() {
    const heroBg = $('#hero-bg');
    if (!heroBg) return;

    // Disable on mobile/touch
    if (window.matchMedia('(max-width: 768px)').matches) return;

    function parallaxHero() {
        const scrollY = window.scrollY;
        heroBg.style.transform = `translateY(${scrollY * 0.45}px)`;
    }

    window.addEventListener('scroll', parallaxHero, { passive: true });
}

/* ============================================================
   7. INTERSECTION OBSERVER ANIMATIONS (AOS)
   ============================================================ */
function initScrollAnimations() {
    const animatedEls = $$('[data-aos]');

    const observerOpts = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.08
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.getAttribute('data-aos-delay');
                if (delay) {
                    el.style.transitionDelay = delay + 'ms';
                }
                el.classList.add('aos-animate');
                // Don't unobserve — keep animated
            }
        });
    }, observerOpts);

    animatedEls.forEach(el => observer.observe(el));
}

/**
 * Trigger animations for elements visible on page load
 */
function triggerInitialAnimations() {
    const animatedEls = $$('[data-aos]');
    animatedEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            const delay = el.getAttribute('data-aos-delay') || '0';
            el.style.transitionDelay = delay + 'ms';
            el.classList.add('aos-animate');
        }
    });
}

/* ============================================================
   8. COUNTER ANIMATION
   ============================================================ */
function initCounterAnimation() {
    const counters = $$('.stat-number');
    if (!counters.length) return;

    const observerOpts = { threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOpts);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target + suffix;
        }
    }

    requestAnimationFrame(update);
}

/* ============================================================
   9. TESTIMONIAL SLIDER
   ============================================================ */
function initTestimonialSlider() {
    const slider = $('#testimonial-slider');
    const slides = $$('.testimonial-slide', slider);
    const dots = $$('.dot');
    const avatars = $$('.testi-avatar');
    const prevBtn = $('#testi-prev');
    const nextBtn = $('#testi-next');

    if (!slides.length) return;

    let currentIndex = 0;
    let autoPlayTimer = null;
    const AUTO_PLAY_INTERVAL = 5000;

    function goToSlide(index) {
        // Clamp index
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        // Deactivate current
        slides[currentIndex].classList.remove('active');
        if (dots[currentIndex]) {
            dots[currentIndex].classList.remove('active');
            dots[currentIndex].setAttribute('aria-selected', 'false');
        }
        if (avatars[currentIndex]) {
            avatars[currentIndex].classList.remove('active');
        }

        // Activate new
        currentIndex = index;
        slides[currentIndex].classList.add('active');
        if (dots[currentIndex]) {
            dots[currentIndex].classList.add('active');
            dots[currentIndex].setAttribute('aria-selected', 'true');
        }
        if (avatars[currentIndex]) {
            avatars[currentIndex].classList.add('active');
        }

        // Update aria-live
        if (slider) {
            slider.setAttribute('aria-label', `Testimonial ${currentIndex + 1} of ${slides.length}`);
        }
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayTimer = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, AUTO_PLAY_INTERVAL);
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    }

    // Controls
    on(prevBtn, 'click', () => {
        goToSlide(currentIndex - 1);
        stopAutoPlay();
        startAutoPlay();
    });

    on(nextBtn, 'click', () => {
        goToSlide(currentIndex + 1);
        stopAutoPlay();
        startAutoPlay();
    });

    // Dot navigation
    dots.forEach((dot, index) => {
        on(dot, 'click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Avatar navigation
    avatars.forEach((avatar, index) => {
        on(avatar, 'click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Touch/Swipe support
    let startX = 0;
    let isDragging = false;

    on(slider, 'touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoPlay();
    }, { passive: true });

    on(slider, 'touchend', (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        if (Math.abs(diff) > 50) {
            goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
        isDragging = false;
        startAutoPlay();
    });

    // Keyboard navigation
    on(slider, 'keydown', (e) => {
        if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
        if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });

    // Pause on hover
    on(slider, 'mouseenter', stopAutoPlay);
    on(slider, 'mouseleave', startAutoPlay);

    // Initialize
    goToSlide(0);
    startAutoPlay();
}

/* ============================================================
   10. PORTFOLIO FILTER
   ============================================================ */
function initPortfolioFilter() {
    const filterBtns = $$('.filter-btn');
    const portfolioItems = $$('.portfolio-item');

    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach((item, i) => {
                const category = item.getAttribute('data-category');
                const shouldShow = filter === 'all' || category === filter;

                if (shouldShow) {
                    item.classList.remove('hidden');
                    item.style.animationDelay = (i * 80) + 'ms';
                    item.style.animation = 'fadeUpItem 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Add keyframe animation for portfolio items
    if (!$('#portfolio-item-keyframes')) {
        const style = document.createElement('style');
        style.id = 'portfolio-item-keyframes';
        style.textContent = `
            @keyframes fadeUpItem {
                from { opacity: 0; transform: translateY(20px) scale(0.95); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
}

/* ============================================================
   11. FAQ ACCORDION
   ============================================================ */
function initAccordion() {
    const accordionItems = $$('.accordion-item');

    accordionItems.forEach(item => {
        const header = $('.accordion-header', item);
        const content = $('.accordion-content', item);

        if (!header || !content) return;

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            accordionItems.forEach(i => {
                i.classList.remove('active');
                const c = $('.accordion-content', i);
                const h = $('.accordion-header', i);
                if (c) c.classList.remove('open');
                if (h) h.setAttribute('aria-expanded', 'false');
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                content.classList.add('open');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* ============================================================
   12. FORMS (Quote & Newsletter)
   ============================================================ */
function initForms() {
    // Quote Form
    const quoteForm = $('#quote-form');
    on(quoteForm, 'submit', (e) => {
        e.preventDefault();
        if (validateForm(quoteForm)) {
            showToast('✓ Quote request sent! We\'ll contact you within 2 hours.', 'success');
            quoteForm.reset();
        }
    });

    // Newsletter Form
    const newsletterForm = $('#newsletter-form');
    on(newsletterForm, 'submit', (e) => {
        e.preventDefault();
        const emailInput = $('#newsletter-email');
        if (emailInput && emailInput.value && isValidEmail(emailInput.value)) {
            showToast('🎉 Successfully subscribed to our newsletter!', 'success');
            newsletterForm.reset();
        } else {
            showToast('⚠ Please enter a valid email address.', 'error');
        }
    });

    // Add ripple effect to all ripple-btn elements
    $$('.ripple-btn').forEach(btn => {
        btn.addEventListener('click', createRipple);
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = $$('[required]', form);

    requiredFields.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        }
    });

    if (!isValid) {
        showToast('⚠ Please fill in all required fields.', 'error');
    }

    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Create ripple wave on button click
 */
function createRipple(e) {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.3);
        transform: scale(0);
        animation: rippleEffect 0.7s ease-out forwards;
        pointer-events: none;
        z-index: 1;
    `;

    // Add keyframe if not exists
    if (!$('#ripple-keyframes')) {
        const style = document.createElement('style');
        style.id = 'ripple-keyframes';
        style.textContent = `
            @keyframes rippleEffect {
                to { transform: scale(1); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
}

/* ============================================================
   13. PRICING TOGGLE (Monthly / Yearly)
   ============================================================ */
function initPricingToggle() {
    const toggle = $('#billing-toggle');
    if (!toggle) return;

    toggle.addEventListener('change', () => {
        const isYearly = toggle.checked;
        const monthlyPrices = $$('.monthly-price');
        const yearlyPrices = $$('.yearly-price');

        if (isYearly) {
            monthlyPrices.forEach(el => el.style.display = 'none');
            yearlyPrices.forEach(el => el.style.display = 'inline');
        } else {
            monthlyPrices.forEach(el => el.style.display = 'inline');
            yearlyPrices.forEach(el => el.style.display = 'none');
        }
    });
}

/* ============================================================
   14. BACK TO TOP
   ============================================================ */
function initBackToTop() {
    const btn = $('#back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================================
   15. DARK MODE TOGGLE
   ============================================================ */
function initDarkMode() {
    const toggle = $('#dark-mode-toggle');
    const themeIcon = $('#theme-icon');
    const body = document.body;
    const htmlEl = document.documentElement;

    if (!toggle) return;

    // Check saved preference
    const savedTheme = localStorage.getItem('cleanpro-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    applyTheme(savedTheme);

    toggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('cleanpro-theme', newTheme);
    });

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        body.setAttribute('data-theme', theme);

        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.className = 'fas fa-sun';
                toggle.setAttribute('aria-label', 'Switch to light mode');
            } else {
                themeIcon.className = 'fas fa-moon';
                toggle.setAttribute('aria-label', 'Switch to dark mode');
            }
        }
    }

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('cleanpro-theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
}

/* ============================================================
   16. LAZY LOADING IMAGES
   ============================================================ */
function initLazyLoading() {
    const lazyImages = $$('img[loading="lazy"]');
    if (!lazyImages.length) return;

    // Modern browsers support loading="lazy" natively
    // Add skeleton loading effect
    lazyImages.forEach(img => {
        // Show skeleton while loading
        img.style.backgroundColor = '#e0e0e0';

        img.addEventListener('load', () => {
            img.style.backgroundColor = '';
            img.style.animation = 'imgFadeIn 0.5s ease forwards';
        });

        img.addEventListener('error', () => {
            img.style.backgroundColor = '#f0f0f0';
        });
    });

    // Add image fade-in keyframe
    if (!$('#img-fade-keyframes')) {
        const style = document.createElement('style');
        style.id = 'img-fade-keyframes';
        style.textContent = `
            @keyframes imgFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

/* ============================================================
   17. PROGRESS BARS ANIMATION
   ============================================================ */
function initProgressBars() {
    const progressFills = $$('.progress-fill');
    if (!progressFills.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.getAttribute('data-width');
                setTimeout(() => {
                    fill.style.width = width + '%';
                }, 200);
                observer.unobserve(fill);
            }
        });
    }, { threshold: 0.5 });

    progressFills.forEach(fill => observer.observe(fill));
}

/* ============================================================
   18. YEAR UPDATE IN FOOTER
   ============================================================ */
function initYearUpdate() {
    const yearEl = $('#current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ============================================================
   19. TOAST NOTIFICATION
   ============================================================ */
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existing = $('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';

    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    toast.style.borderLeft = type === 'success'
        ? '4px solid #20C863'
        : '4px solid #e74c3c';

    if (type === 'error') {
        toast.querySelector('i').style.color = '#e74c3c';
    }

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

/* ============================================================
   20. PERFORMANCE: THROTTLE / DEBOUNCE HELPERS
   ============================================================ */

/**
 * Throttle a function - limits calls to once per interval
 */
function throttle(fn, wait = 100) {
    let lastTime = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastTime >= wait) {
            fn.apply(this, args);
            lastTime = now;
        }
    };
}

/**
 * Debounce a function - delays execution until after wait ms
 */
function debounce(fn, wait = 300) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), wait);
    };
}

/* ============================================================
   21. OPTIMIZE: APPLY THROTTLE TO SCROLL EVENTS
   ============================================================ */
(function optimizeScrollEvents() {
    // Already using passive: true on most scroll listeners for perf
    // Additional passive touch events
    window.addEventListener('touchstart', () => {}, { passive: true });
    window.addEventListener('touchmove', () => {}, { passive: true });
})();

/* ============================================================
   22. WINDOW RESIZE HANDLER
   ============================================================ */
window.addEventListener('resize', debounce(() => {
    // Re-check hero parallax
    initHeroParallax();
}, 300));

/* ============================================================
   23. PAGE VISIBILITY API - Pause animations when hidden
   ============================================================ */
document.addEventListener('visibilitychange', () => {
    const logoSlider = $('.logo-slider-inner');
    const tickers = $$('.ticker-inner');

    if (document.hidden) {
        if (logoSlider) logoSlider.style.animationPlayState = 'paused';
        tickers.forEach(t => t.style.animationPlayState = 'paused');
    } else {
        if (logoSlider) logoSlider.style.animationPlayState = 'running';
        tickers.forEach(t => t.style.animationPlayState = 'running');
    }
});

/* ============================================================
   24. PORTFOLIO LIGHTBOX (Simple)
   ============================================================ */
(function initLightbox() {
    const zoomLinks = $$('.portfolio-zoom');
    if (!zoomLinks.length) return;

    // Create lightbox elements
    const overlay = document.createElement('div');
    overlay.id = 'lightbox-overlay';
    overlay.style.cssText = `
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.92);
        z-index: 99999;
        align-items: center;
        justify-content: center;
        cursor: zoom-out;
    `;

    const img = document.createElement('img');
    img.style.cssText = `
        max-width: 90vw;
        max-height: 90vh;
        border-radius: 16px;
        box-shadow: 0 30px 80px rgba(0,0,0,0.5);
        animation: lightboxIn 0.4s ease;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.setAttribute('aria-label', 'Close image');
    closeBtn.style.cssText = `
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        width: 48px;
        height: 48px;
        background: rgba(255,255,255,0.1);
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        color: white;
        font-size: 1.1rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s;
    `;
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = '#20C863';
        closeBtn.style.borderColor = '#20C863';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = 'rgba(255,255,255,0.1)';
        closeBtn.style.borderColor = 'rgba(255,255,255,0.3)';
    });

    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    // Add keyframe for lightbox
    if (!$('#lightbox-keyframes')) {
        const style = document.createElement('style');
        style.id = 'lightbox-keyframes';
        style.textContent = `
            @keyframes lightboxIn {
                from { opacity: 0; transform: scale(0.88); }
                to { opacity: 1; transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    function openLightbox(src) {
        img.src = src;
        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        img.src = '';
    }

    zoomLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openLightbox(link.getAttribute('href'));
        });
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeLightbox();
    });

    closeBtn.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.style.display === 'flex') {
            closeLightbox();
        }
    });
})();

/* ============================================================
   25. ANIMATED BACKGROUND BLUR ELEMENTS
   ============================================================ */
(function initBackgroundBlurs() {
    const sections = ['.statistics', '.cta-banner', '.newsletter'];

    sections.forEach(sel => {
        const section = $(sel);
        if (!section) return;

        const blur1 = document.createElement('div');
        const blur2 = document.createElement('div');

        [blur1, blur2].forEach((el, i) => {
            el.style.cssText = `
                position: absolute;
                border-radius: 50%;
                filter: blur(80px);
                pointer-events: none;
                z-index: 0;
                opacity: 0.12;
                background: ${i === 0 ? '#20C863' : '#4dd980'};
                width: ${200 + i * 100}px;
                height: ${200 + i * 100}px;
                ${i === 0 ? 'top: -50px; left: -50px;' : 'bottom: -50px; right: -50px;'}
                animation: blurFloat ${8 + i * 3}s ease-in-out infinite ${i === 1 ? 'reverse' : ''};
            `;
        });

        // Ensure section is relatively positioned
        const pos = window.getComputedStyle(section).position;
        if (pos === 'static') section.style.position = 'relative';

        section.appendChild(blur1);
        section.appendChild(blur2);
    });

    // Add blur float keyframe
    if (!$('#blur-float-keyframes')) {
        const style = document.createElement('style');
        style.id = 'blur-float-keyframes';
        style.textContent = `
            @keyframes blurFloat {
                0%, 100% { transform: translate(0, 0) scale(1); }
                33% { transform: translate(30px, -20px) scale(1.1); }
                66% { transform: translate(-20px, 30px) scale(0.9); }
            }
        `;
        document.head.appendChild(style);
    }
})();

/* ============================================================
   26. FLOATING SHAPES ENHANCED ANIMATION
   ============================================================ */
(function enhanceFloatingShapes() {
    const shapes = $$('.shape');
    shapes.forEach((shape, i) => {
        shape.style.animationDuration = (10 + i * 2.5) + 's';
        shape.style.animationDelay = (i * 0.8) + 's';
    });
})();

/* ============================================================
   27. CARD TILT EFFECT (3D hover)
   ============================================================ */
(function initCardTilt() {
    // Disable on mobile/touch
    if (window.matchMedia('(hover: none)').matches) return;

    const tiltCards = $$('.service-card, .pricing-card, .process-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `translateY(-10px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'all 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease, box-shadow 0.4s ease, border-color 0.4s ease';
        });
    });
})();

/* ============================================================
   28. NUMBERS FORMATTING (for 299K suffix handling)
   ============================================================ */
// Already handled in animateCounter function above

/* ============================================================
   29. SERVICE CARDS SCROLL REVEAL WITH STAGGER
   ============================================================ */
(function initServiceCardStagger() {
    const serviceCards = $$('.service-card');
    if (!serviceCards.length) return;

    // Already handled by [data-aos] with delays
    // Additional entrance animation when entering viewport
})();

/* ============================================================
   30. LOG PAGE PERFORMANCE (Development helper)
   ============================================================ */
window.addEventListener('load', () => {
    // Update current year (safety fallback)
    const yearEl = $('#current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Performance metrics (available in browser console)
    if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`%c CleanPro %c Page loaded in ${loadTime}ms `,
            'background: #0D2D28; color: #20C863; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;',
            'background: #20C863; color: white; font-weight: bold; padding: 4px 8px; border-radius: 0 4px 4px 0;'
        );
    }
});
