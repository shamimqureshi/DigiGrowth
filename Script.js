// ======================
// MAIN APPLICATION MODULE
// ======================

document.addEventListener("DOMContentLoaded", function() {
    // Initialize all modules
    App.init();
});

const App = {
    init() {
        this.initCoreModules();
        this.initFeatureModules();
        this.initUtilityModules();
        
        console.log('🚀 DigiGrowthBuilder - All modules initialized successfully!');
    },

    initCoreModules() {
        Preloader.init();
        Navigation.init();
        ScrollManager.init();
    },

    initFeatureModules() {
        Animations.init();
        ParticlesManager.init();
        ChartsManager.init();
        FormsManager.init();
    },

    initUtilityModules() {
        BackToTop.init();
        Utilities.init();
    }
};

// ======================
// CORE MODULES
// ======================

// MODULE: Preloader - FIXED
const Preloader = {
    init() {
        this.preloader = document.getElementById('preloader');
        if (!this.preloader) {
            console.log('✅ No preloader found');
            return;
        }

        console.log('🔄 Hiding preloader...');

        // Hide immediately
        this.hide();

        // Hide on load
        window.addEventListener('load', () => {
            setTimeout(() => this.hide(), 300);
        });

        // Fallback: Force hide after 2 seconds
        setTimeout(() => {
            if (this.preloader && this.preloader.style.display !== 'none') {
                console.log('⚠️ Force hiding preloader (fallback)');
                this.hide();
            }
        }, 2000);
    },

    hide() {
        if (!this.preloader) return;

        this.preloader.style.opacity = '0';
        this.preloader.style.visibility = 'hidden';
        this.preloader.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';

        setTimeout(() => {
            if (this.preloader) {
                this.preloader.style.display = 'none';
                console.log('✅ Preloader hidden successfully');
            }
        }, 300);
    }
};

// MODULE: Navigation
const Navigation = {
    init() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navbarToggler = document.querySelector('.navbar-toggler');
        this.navbarCollapse = document.querySelector('.navbar-collapse');

        if (!this.navbar) return;

        this.bindEvents();
    },

    bindEvents() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.bindMobileMenuEvents();
        this.bindSmoothScrolling();
    },

    handleScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    },

    bindMobileMenuEvents() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992 && this.navbarCollapse) {
                    const bsCollapse = new bootstrap.Collapse(this.navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    },

    bindSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');

                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navbarHeight = this.navbar.offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// MODULE: Scroll Manager
const ScrollManager = {
    init() {
        this.handleNavbarScroll();
    },

    handleNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
};

// ======================
// FEATURE MODULES
// ======================

// MODULE: Animations
const Animations = {
    init() {
        this.initAOS();
        this.initCounterAnimation();
        this.initReelPlayback();
    },

    initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                offset: 100,
                disable: window.innerWidth < 768
            });
        }
    },

    initCounterAnimation() {
        const statsBox = document.querySelector('.stats-box');
        if (!statsBox) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounters(statsBox);
                    observer.unobserve(statsBox);
                }
            });
        }, { threshold: 0.4 });

        observer.observe(statsBox);
    },

    animateCounters(statsBox) {
        const counters = statsBox.querySelectorAll('.counter');

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const hasPlus = counter.innerText.includes('+');
            let current = 0;
            const duration = 2000;
            const stepTime = 20;
            const totalSteps = duration / stepTime;
            const increment = target / totalSteps;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(timer);
                    counter.innerText = target + (hasPlus ? '+' : '');
                } else {
                    counter.innerText = Math.ceil(current) + (hasPlus ? '+' : '');
                }
            }, stepTime);
        });
    },

    initReelPlayback() {
        const reels = document.querySelectorAll('.reel-item');
        if (!reels.length) return;

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const reelObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target.querySelector('.reel-video');
                if (!video) return;

                if (entry.isIntersecting) {
                    video.play().catch(e => console.log('Autoplay prevented:', e));
                } else {
                    video.pause();
                }
            });
        }, observerOptions);

        reels.forEach(reel => {
            const video = reel.querySelector('.reel-video');
            if (!video) return;

            video.setAttribute('loading', 'lazy');

            reel.addEventListener('click', () => {
                if (video.paused) {
                    video.play().catch(e => console.log('Play failed:', e));
                } else {
                    video.pause();
                }
            });

            video.addEventListener('play', () => reel.classList.add('is-playing'));
            video.addEventListener('pause', () => reel.classList.remove('is-playing'));

            reelObserver.observe(reel);
        });
    }
};

// MODULE: Particles Manager
const ParticlesManager = {
    init() {
        if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
            particlesJS('particles-js', this.getParticlesConfig());
        }
    },

    getParticlesConfig() {
        return {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 }},
                color: { value: "#6b8e23" },
                shape: { type: "circle", stroke: { width: 0, color: "#000000" }},
                opacity: { value: 0.3, random: false },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#6b8e23",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "grab" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                },
                modes: {
                    grab: { distance: 140, line_linked: { opacity: 0.5 }},
                    push: { particles_nb: 4 }
                }
            },
            retina_detect: true
        };
    }
};

// MODULE: Charts Manager
const ChartsManager = {
    init() {
        if (typeof Chart !== 'undefined') {
            this.initSocialGrowthChart();
            this.initFollowerGrowthChart();
            this.initEngagementChart();
        }
    },

    initSocialGrowthChart() {
        const ctx = document.getElementById('socialGrowthChart');
        if (!ctx) return;

        try {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                    datasets: [{
                        label: 'Followers Growth',
                        data: [1200, 1900, 3000, 5000, 8000, 12000, 15000],
                        backgroundColor: 'rgba(107, 142, 35, 0.1)',
                        borderColor: 'rgba(107, 142, 35, 1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: 'rgba(107, 142, 35, 1)',
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: this.getChartOptions('Followers Growth Over Time')
            });
        } catch (error) {
            console.error('Social Growth Chart failed:', error);
        }
    },

    initFollowerGrowthChart() {
        const ctx = document.getElementById('followerGrowthChart');
        if (!ctx) return;

        try {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Before', '3 Months', '6 Months', 'Now'],
                    datasets: [{
                        label: 'Followers',
                        data: [1200, 5000, 9000, 15000],
                        backgroundColor: [
                            'rgba(107, 142, 35, 0.7)',
                            'rgba(107, 142, 35, 0.7)',
                            'rgba(107, 142, 35, 0.7)',
                            'rgba(188, 107, 35, 0.7)'
                        ],
                        borderColor: [
                            'rgba(107, 142, 35, 1)',
                            'rgba(107, 142, 35, 1)',
                            'rgba(107, 142, 35, 1)',
                            'rgba(188, 107, 35, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: this.getChartOptions('Follower Growth Timeline')
            });
        } catch (error) {
            console.error('Follower Growth Chart failed:', error);
        }
    },

    initEngagementChart() {
        const ctx = document.getElementById('engagementChart');
        if (!ctx) return;

        try {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Likes', 'Comments', 'Shares', 'Saves'],
                    datasets: [{
                        data: [30000, 5000, 8000, 12000],
                        backgroundColor: [
                            'rgba(107, 142, 35, 0.7)',
                            'rgba(188, 107, 35, 0.7)',
                            'rgba(143, 188, 143, 0.7)',
                            'rgba(126, 159, 126, 0.7)'
                        ],
                        borderColor: [
                            'rgba(107, 142, 35, 1)',
                            'rgba(188, 107, 35, 1)',
                            'rgba(143, 188, 143, 1)',
                            'rgba(126, 159, 126, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: 'rgba(248, 249, 247, 0.8)',
                                padding: 20,
                                font: { size: 12 }
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(18, 21, 16, 0.9)',
                            titleColor: 'rgba(248, 249, 247, 0.95)',
                            bodyColor: 'rgba(248, 249, 247, 0.8)',
                            borderColor: 'rgba(107, 142, 35, 1)',
                            borderWidth: 1,
                            padding: 12,
                            cornerRadius: 8
                        }
                    },
                    cutout: '70%'
                }
            });
        } catch (error) {
            console.error('Engagement Chart failed:', error);
        }
    },

    getChartOptions(title = '') {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: {
                    display: !!title,
                    text: title,
                    color: 'rgba(248, 249, 247, 0.95)',
                    font: { size: 16, weight: '600' }
                },
                tooltip: {
                    backgroundColor: 'rgba(18, 21, 16, 0.9)',
                    titleColor: 'rgba(248, 249, 247, 0.95)',
                    bodyColor: 'rgba(248, 249, 247, 0.8)',
                    borderColor: 'rgba(107, 142, 35, 1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(248, 249, 247, 0.7)' }
                },
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: 'rgba(248, 249, 247, 0.7)' }
                }
            }
        };
    }
};

// =============================================
// MODULE: Forms Manager - FORMPREE INTEGRATION
// =============================================

const FormsManager = {
    init() {
        this.initContactForm();
        this.initNewsletterForm();
    },

    initContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) {
            console.log('Contact form not found');
            return;
        }

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    this.validateField(input);
                }
            });
        });

        // Form submit handler with AJAX
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!this.validateContactForm(contactForm)) {
                return;
            }
            this.submitForm(contactForm);
        });

        console.log('✅ Contact form initialized with Formspree');
    },

    validateContactForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    },

    validateField(field) {
        const value = field.value.trim();
        field.classList.remove('is-invalid', 'is-valid');

        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.classList.add('is-invalid');
                return false;
            }
        } else if (field.hasAttribute('required') && value === '') {
            field.classList.add('is-invalid');
            return false;
        }

        field.classList.add('is-valid');
        return true;
    },

    submitForm(form) {
        const loading = form.querySelector('.loading');
        const errorMessage = form.querySelector('.error-message');
        const sentMessage = form.querySelector('.sent-message');
        const submitBtn = form.querySelector('#submitBtn');

        // Show loading
        loading.style.display = 'block';
        errorMessage.style.display = 'none';
        sentMessage.style.display = 'none';
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        const formData = new FormData(form);

        // Formspree Form ID: mlgqopgb
        fetch('https://formspree.io/f/mlgqopgb', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error('Network response was not ok');
        })
        .then(data => {
            console.log('✅ Success:', data);
            loading.style.display = 'none';
            sentMessage.style.display = 'block';
            form.reset();
            form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

            // Auto-hide success message after 5 seconds
            setTimeout(() => {
                sentMessage.style.display = 'none';
            }, 5000);
        })
        .catch(error => {
            console.error('❌ Error:', error);
            loading.style.display = 'none';
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'Failed to send message. Please try again.';
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        });
    },

    initNewsletterForm() {
        const newsletterForm = document.querySelector('.footer-newsletter form');
        if (!newsletterForm) return;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');

            if (this.validateEmail(emailInput.value)) {
                emailInput.value = '';
                this.showNewsletterMessage('Thank you for subscribing!', 'success');
            } else {
                this.showNewsletterMessage('Please enter a valid email address.', 'error');
            }
        });
    },

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    },

    showNewsletterMessage(message, type) {
        let messageDiv = document.querySelector('.newsletter-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.className = 'newsletter-message mt-2';
            document.querySelector('.footer-newsletter').appendChild(messageDiv);
        }

        messageDiv.textContent = message;
        messageDiv.style.color = type === 'success' ? 'var(--primary-color)' : 'var(--accent-color)';

        setTimeout(() => messageDiv.textContent = '', 5000);
    }
};

// ======================
// UTILITY MODULES
// ======================

// MODULE: Back to Top
const BackToTop = {
    init() {
        this.button = document.querySelector('.back-to-top');
        if (!this.button) return;

        this.bindEvents();
    },

    bindEvents() {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                this.button.classList.add('active');
            } else {
                this.button.classList.remove('active');
            }
        });

        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

// MODULE: Utilities
const Utilities = {
    init() {
        this.setCurrentYear();
        this.initScrollDown();
    },

    setCurrentYear() {
        const currentYearElements = document.querySelectorAll('#currentYear');
        const currentYear = new Date().getFullYear();

        currentYearElements.forEach(element => {
            element.textContent = currentYear;
        });
    },

    initScrollDown() {
        const scrollDown = document.querySelector('.scroll-down');
        if (!scrollDown) return;

        scrollDown.addEventListener('click', (e) => {
            e.preventDefault();
            const target = scrollDown.getAttribute('data-scroll');
            const targetElement = document.querySelector(target);

            if (targetElement) {
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 70;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    }
};

// ======================
// ERROR HANDLING & GLOBAL ACCESS
// ======================

window.addEventListener('error', function(e) {
    console.error('Global error caught:', e.error);
});

// Make modules globally available for debugging
window.DigiGrowthBuilder = {
    App,
    Navigation,
    Preloader,
    BackToTop,
    Animations,
    ParticlesManager,
    ChartsManager,
    FormsManager,
    Utilities
};