/* =========================================
   Ahmed Magdy Fawzy - Portfolio Scripts
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // --- Loading Screen ---
    // =========================================
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingRoleText = document.getElementById('loadingRoleText');
    const loadingBar = document.getElementById('loadingBar');

    if (loadingScreen) {
        const loadingRoles = [
            'Data Analyst & BI Developer',
            'Freelance Coach @ NTI – Eyouth',
            'Co-Founder @ KAMA AI Solutions',
            'Soft Skills & Freelance Instructor @ DEPI',
            'Top 5 BI & Data Viz Creator in Egypt'
        ];
        let loadingRoleIndex = 0;
        let loadProgress = 0;

        // Cycle through role texts
        const roleInterval = setInterval(() => {
            loadingRoleIndex = (loadingRoleIndex + 1) % loadingRoles.length;
            if (loadingRoleText) {
                loadingRoleText.style.animation = 'none';
                loadingRoleText.offsetHeight; // trigger reflow
                loadingRoleText.style.animation = 'loadingFadeText 0.5s ease';
                loadingRoleText.textContent = loadingRoles[loadingRoleIndex];
            }
        }, 1000);

        // Animate loading bar
        const barInterval = setInterval(() => {
            loadProgress += Math.random() * 15 + 5;
            if (loadProgress >= 100) loadProgress = 100;
            if (loadingBar) loadingBar.style.width = loadProgress + '%';
        }, 300);

        // Hide loading screen after content is ready
        const hideLoading = () => {
            clearInterval(roleInterval);
            clearInterval(barInterval);
            if (loadingBar) loadingBar.style.width = '100%';
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        };

        // Use window load event for actual content readiness
        window.addEventListener('load', () => {
            setTimeout(hideLoading, 2500); // minimum 2.5 seconds for effect
        });

        // Fallback: hide after 5 seconds max
        setTimeout(hideLoading, 5000);

        // Prevent scrolling while loading
        document.body.style.overflow = 'hidden';
    }

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // --- Theme Switcher ---
    const themeBtn = document.getElementById('themeToggle');
    const darkIcon = document.querySelector('.dark-icon');
    const lightIcon = document.querySelector('.light-icon');
    
    // Check localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        darkIcon.style.display = 'none';
        lightIcon.style.display = 'inline-block';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light');
            darkIcon.style.display = 'none';
            lightIcon.style.display = 'inline-block';
        } else {
            localStorage.setItem('theme', 'dark');
            darkIcon.style.display = 'inline-block';
            lightIcon.style.display = 'none';
        }
    });

    // --- Sticky Header & Active Link Highlighting ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting with mapping to the 8 top nav items
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 180)) {
                current = section.getAttribute('id');
            }
        });

        const navSectionMap = {
            'services': 'analytics',
            'skills': 'analytics',
            'achievements': 'analytics',
            'testimonials': 'freelance',
            'certifications': 'experience',
            'education': 'experience'
        };

        const activeNavId = navSectionMap[current] || current;

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (activeNavId && link.getAttribute('href') === `#${activeNavId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll Reveal Animations ---
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);

    // --- Typing Effect ---
    const typingText = document.querySelector('.typing-text');
    const roles = [
        'Data Analyst & BI Developer',
        'Freelance Coach @ NTI – Eyouth',
        'Co-Founder @ KAMA AI Solutions',
        'Soft Skills & Freelance Instructor @ DEPI',
        'Top 5 BI & Data Viz Creator in Egypt'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function type() {
        const currentRole = roles[roleIndex];
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeDelay = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500;
        }
        setTimeout(type, typeDelay);
    }

    if (typingText) {
        typingText.textContent = '';
        setTimeout(type, 1000);
    }

    // =========================================
    // --- Animated Counters ---
    // =========================================
    function animateCounter(element, target, suffix = '', duration = 2000, prefix = '') {
        let start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing: ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            element.textContent = prefix + current.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Observe stat counters for animation trigger
    const counterElements = document.querySelectorAll('.stat-number, .kpi-value');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const target = parseInt(entry.target.dataset.target) || 0;
                const suffix = entry.target.dataset.suffix || '';
                const prefix = entry.target.dataset.prefix || '';
                const duration = target > 100 ? 2500 : 1500;
                animateCounter(entry.target, target, suffix, duration, prefix);
            }
        });
    }, { threshold: 0.3 });

    counterElements.forEach(el => counterObserver.observe(el));

    // =========================================
    // --- Back to Top Button ---
    // =========================================
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you! Your message has been sent successfully. I will get back to you soon.');
            contactForm.reset();
        });
    }

    // --- Certificate Modal Logic ---
    const certModal = document.getElementById('certModal');
    const certModalImg = document.getElementById('certModalImg');
    const closeCertModalBtn = document.getElementById('closeCertModal');

    window.openModal = function(src) {
        certModal.style.display = 'block';
        certModalImg.src = src;
    };

    if (closeCertModalBtn) {
        closeCertModalBtn.addEventListener('click', () => {
            certModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.style.display = 'none';
        }
    });

    // --- Profile Photo Slider ---
    const sliderImgs = document.querySelectorAll('.slider-img');
    if (sliderImgs.length > 0) {
        let currentImgIndex = 0;
        setInterval(() => {
            sliderImgs[currentImgIndex].classList.remove('active');
            currentImgIndex = (currentImgIndex + 1) % sliderImgs.length;
            sliderImgs[currentImgIndex].classList.add('active');
        }, 3000);
    }

    // =========================================
    // --- Testimonials Carousel ---
    // =========================================
    const testiTrack         = document.getElementById('testiTrack');
    const testiPrevBtn       = document.getElementById('testiPrev');
    const testiNextBtn       = document.getElementById('testiNext');
    const testiDotsContainer = document.getElementById('testiDots');

    if (testiTrack) {
        const testiSlides = testiTrack.querySelectorAll('.testi-slide');

        if (testiSlides.length > 0) {
            let testiCurrent = 0;
            let testiAutoPlay = null;
            const AUTOPLAY_DELAY = 8000;  // 8 seconds per slide — comfortable reading time

            // Build dots
            testiSlides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.classList.add('testi-dot');
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => { goToSlide(i); stopAutoPlay(); startAutoPlay(); });
                testiDotsContainer.appendChild(dot);
            });

            const dots = testiDotsContainer.querySelectorAll('.testi-dot');

            function goToSlide(index) {
                testiCurrent = (index + testiSlides.length) % testiSlides.length;
                testiTrack.style.transform = `translateX(-${testiCurrent * 100}%)`;
                dots.forEach((d, i) => d.classList.toggle('active', i === testiCurrent));
            }

            function startAutoPlay() {
                testiAutoPlay = setInterval(() => goToSlide(testiCurrent + 1), AUTOPLAY_DELAY);
            }

            function stopAutoPlay() {
                clearInterval(testiAutoPlay);
            }

            if (testiPrevBtn) testiPrevBtn.addEventListener('click', () => { goToSlide(testiCurrent - 1); stopAutoPlay(); startAutoPlay(); });
            if (testiNextBtn) testiNextBtn.addEventListener('click', () => { goToSlide(testiCurrent + 1); stopAutoPlay(); startAutoPlay(); });

            // Pause on hover
            const carouselWrapper = document.querySelector('.testimonials-carousel-wrapper');
            if (carouselWrapper) {
                carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
                carouselWrapper.addEventListener('mouseleave', startAutoPlay);
            }

            // Touch / Swipe support
            let touchStartX = 0;
            const MIN_SWIPE = 50;

            testiTrack.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            testiTrack.addEventListener('touchend', (e) => {
                const diff = touchStartX - e.changedTouches[0].screenX;
                if (Math.abs(diff) >= MIN_SWIPE) {
                    goToSlide(diff > 0 ? testiCurrent + 1 : testiCurrent - 1);
                    stopAutoPlay();
                    startAutoPlay();
                }
            }, { passive: true });

            // Hide controls if only 1 slide
            if (testiSlides.length <= 1) {
                if (testiPrevBtn) testiPrevBtn.style.display = 'none';
                if (testiNextBtn) testiNextBtn.style.display = 'none';
                if (testiDotsContainer) testiDotsContainer.style.display = 'none';
            }

            startAutoPlay();
        }
    }

    // =========================================
    // --- Testimonials Lightbox ---
    // =========================================
    const testiModal          = document.getElementById('testiModal');
    const testiModalImg       = document.getElementById('testiModalImg');
    const testiModalContainer = document.getElementById('testiModalImgContainer');
    const closeTestiModalBtn  = document.getElementById('closeTestiModal');
    const testiZoomIn         = document.getElementById('testiZoomIn');
    const testiZoomOut        = document.getElementById('testiZoomOut');
    const testiZoomReset      = document.getElementById('testiZoomReset');

    let currentZoom = 1;
    const ZOOM_STEP = 0.25;
    const ZOOM_MIN  = 0.5;
    const ZOOM_MAX  = 4;

    function applyZoom(scale) {
        currentZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, scale));
        if (testiModalImg) testiModalImg.style.transform = `scale(${currentZoom})`;
    }

    window.openTestiModal = function(src) {
        if (!testiModal) return;
        currentZoom = 1;
        if (testiModalImg) {
            testiModalImg.style.transform = 'scale(1)';
            testiModalImg.src = src;
        }
        testiModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    function closeTestiLightbox() {
        if (testiModal) testiModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (closeTestiModalBtn) closeTestiModalBtn.addEventListener('click', closeTestiLightbox);
    if (testiZoomIn)        testiZoomIn.addEventListener('click', () => applyZoom(currentZoom + ZOOM_STEP));
    if (testiZoomOut)       testiZoomOut.addEventListener('click', () => applyZoom(currentZoom - ZOOM_STEP));
    if (testiZoomReset)     testiZoomReset.addEventListener('click', () => applyZoom(1));

    // Close on backdrop click
    if (testiModal) {
        testiModal.addEventListener('click', (e) => {
            if (e.target === testiModal) closeTestiLightbox();
        });
    }

    // Keyboard Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (testiModal && testiModal.classList.contains('open')) closeTestiLightbox();
            if (certModal && certModal.style.display === 'block') certModal.style.display = 'none';
        }
    });

    // Mouse wheel zoom in lightbox
    if (testiModalContainer) {
        testiModalContainer.addEventListener('wheel', (e) => {
            e.preventDefault();
            applyZoom(currentZoom + (e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
        }, { passive: false });
    }

});
