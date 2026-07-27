/* ==============================================================
   SCRIPT.JS — Premium Portfolio for Anum Suffa
   Minimal vanilla JS for interactive features
   ============================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

    // ============================================================
    // TYPING ANIMATION
    // ============================================================
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const words = [
            'Java Developer',
            'Python Developer',
            'React Learner',
            'UI/UX Enthusiast',
            'Problem Solver',
            'Team Leader'
        ];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000;
                isPaused = true;
                setTimeout(() => {
                    isDeleting = true;
                    isPaused = false;
                    typeEffect();
                }, typeSpeed);
                return;
            }

            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            if (!isPaused) {
                setTimeout(typeEffect, typeSpeed);
            }
        }

        setTimeout(typeEffect, 1500);
    }

    // ============================================================
    // MOBILE NAVIGATION TOGGLE
    // ============================================================
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close nav on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close nav on outside click
        document.addEventListener('click', function (e) {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ============================================================
    // HEADER SCROLL EFFECT
    // ============================================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ============================================================
    // SCROLL PROGRESS INDICATOR
    // ============================================================
    const scrollProgressBar = document.querySelector('.scroll-progress-bar');
    const scrollProgress = document.getElementById('scrollProgress');

    if (scrollProgressBar && scrollProgress) {
        window.addEventListener('scroll', function () {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollProgressBar.style.width = scrolled + '%';
            scrollProgress.setAttribute('aria-valuenow', Math.round(scrolled));
        });
    }

    // ============================================================
    // BACK TO TOP BUTTON
    // ============================================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================================
    // ACTIVE NAV LINK INDICATOR
    // ============================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        let current = '';
        const scrollPos = window.pageYOffset + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinkEls.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ============================================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================================
    const revealElements = document.querySelectorAll('.animate-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ============================================================
    // ANIMATED STATISTICS COUNTERS
    // ============================================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseFloat(el.getAttribute('data-target'));
                const decimal = parseInt(el.getAttribute('data-decimal')) || 0;
                const duration = 2000;
                const step = Math.max(target / 60, 0.01);
                let current = 0;
                const increment = target / (duration / 16);

                function updateCounter() {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target.toFixed(decimal);
                        counterObserver.unobserve(el);
                        return;
                    }
                    el.textContent = current.toFixed(decimal);
                    requestAnimationFrame(updateCounter);
                }

                updateCounter();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ============================================================
    // CONTACT FORM VALIDATION
    // ============================================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const formName = document.getElementById('formName');
        const formEmail = document.getElementById('formEmail');
        const formSubject = document.getElementById('formSubject');
        const formMessage = document.getElementById('formMessage');

        function showError(input, message) {
            input.classList.add('error');
            const errorEl = input.nextElementSibling;
            if (errorEl && errorEl.classList.contains('form-error')) {
                errorEl.textContent = message;
            }
        }

        function clearError(input) {
            input.classList.remove('error');
            const errorEl = input.nextElementSibling;
            if (errorEl && errorEl.classList.contains('form-error')) {
                errorEl.textContent = '';
            }
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function validateField(input) {
            clearError(input);
            
            if (!input.value.trim()) {
                showError(input, 'This field is required');
                return false;
            }

            if (input.type === 'email' && !validateEmail(input.value.trim())) {
                showError(input, 'Please enter a valid email address');
                return false;
            }

            return true;
        }

        // Real-time validation on blur
        [formName, formEmail, formSubject, formMessage].forEach(input => {
            if (input) {
                input.addEventListener('blur', function () {
                    validateField(this);
                });

                input.addEventListener('input', function () {
                    if (this.classList.contains('error')) {
                        validateField(this);
                    }
                });
            }
        });

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const isNameValid = validateField(formName);
            const isEmailValid = validateField(formEmail);
            const isSubjectValid = validateField(formSubject);
            const isMessageValid = validateField(formMessage);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;

                submitBtn.innerHTML = '<span>Sending...</span>';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = '<span>✓ Message Sent!</span>';
                    submitBtn.style.background = 'linear-gradient(135deg, #2ECC71, #27AE60)';

                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                        contactForm.reset();
                    }, 3000);
                }, 1500);
            }
        });
    }

    // ============================================================
    // KEYBOARD NAVIGATION SUPPORT
    // ============================================================
    document.addEventListener('keydown', function (e) {
        // Escape key closes mobile nav
        if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.focus();
        }
    });

    // ============================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS (FALLBACK)
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 90;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('%c Anum Suffa Portfolio ',
        'background: #5E2B5C; color: #C8A24D; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 4px;'
    );
    console.log('%c Crafted with ❤️ and lots of code ', 'color: #666; font-size: 12px;');

}); // End DOMContentLoaded

