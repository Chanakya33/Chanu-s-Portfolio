// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});


// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Add typing animation to hero text
const heroTitle = document.querySelector('.hero h1');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';

    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };

    // Start typing animation after page load
    setTimeout(typeWriter, 1000);
}

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-10px) scale(1)';
    });
});


// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-10px) scale(1)';
    });
});

// ✅ New scroll-spy fix starts here
document.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.scrollY;
    const navLinks = document.querySelectorAll(".nav-menu a");

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach((link) => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
});



// Performance optimization: throttle scroll events
let ticking = false;

function updateScrollEffects() {
    // All scroll-based effects go here
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

const scrollIndicator = document.getElementById('scrollIndicator');

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = scrollTop / docHeight;

    if (scrollIndicator) {
        scrollIndicator.style.transform = `scaleX(${scrollPercent})`;
    }
});

// Carousel Functionality
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.project-card').length;
let isAutoPlaying = true;
let autoPlayInterval;

// Initialize carousel
function initCarousel() {
    updateCarousel();
    startAutoPlay();
    setupTouchEvents();
}

// Move carousel
function moveCarousel(direction) {
    currentSlide += direction;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    updateCarousel();
    resetAutoPlay();
}

// Go to specific slide
function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
    resetAutoPlay();
}

// Update carousel position
function updateCarousel() {
    const carousel = document.querySelector('.projects-carousel');
    const cardWidth = getCardWidth();
    const gap = getGapSize();
    const offset = currentSlide * (cardWidth + gap);

    if (carousel) {
        carousel.style.transform = `translateX(-${offset}px)`;
    }

    // Update indicators
    updateIndicators();
}

// Get card width based on screen size
function getCardWidth() {
    if (window.innerWidth <= 480) return 250;
    if (window.innerWidth <= 768) return 280;
    return 350;
}

// Get gap size based on screen size
function getGapSize() {
    return window.innerWidth <= 480 ? 16 : 32;
}

// Update indicators
function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// Auto-play functionality
function startAutoPlay() {
    if (isAutoPlaying) {
        autoPlayInterval = setInterval(() => {
            moveCarousel(1);
        }, 4000);
    }
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
    isAutoPlaying = false;
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    if (isAutoPlaying) {
        startAutoPlay();
    }
}

// Touch/Swipe Events
function setupTouchEvents() {
    const carousel = document.querySelector('.carousel-wrapper');
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    // Mouse events
    carousel.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        carousel.style.cursor = 'grabbing';
        stopAutoPlay();
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
    });

    carousel.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        carousel.style.cursor = 'grab';

        const diffX = startX - currentX;
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                moveCarousel(1);
            } else {
                moveCarousel(-1);
            }
        }

        setTimeout(() => {
            isAutoPlaying = true;
            startAutoPlay();
        }, 2000);
    });

    carousel.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            carousel.style.cursor = 'grab';
        }
    });

    // Touch events
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        stopAutoPlay();
    });

    carousel.addEventListener('touchmove', (e) => {
        currentX = e.touches[0].clientX;
    });

    carousel.addEventListener('touchend', () => {
        const diffX = startX - currentX;
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                moveCarousel(1);
            } else {
                moveCarousel(-1);
            }
        }

        setTimeout(() => {
            isAutoPlaying = true;
            startAutoPlay();
        }, 2000);
    });
}

// Pause auto-play on hover
document.querySelector('.carousel-container')?.addEventListener('mouseenter', () => {
    stopAutoPlay();
});

document.querySelector('.carousel-container')?.addEventListener('mouseleave', () => {
    isAutoPlaying = true;
    startAutoPlay();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        moveCarousel(-1);
    } else if (e.key === 'ArrowRight') {
        moveCarousel(1);
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initCarousel);

// Responsive adjustment
function adjustCarouselForScreen() {
    updateCarousel();
}

window.addEventListener('resize', adjustCarouselForScreen);

/**
* Professional Smooth Carousel Implementation
* Fixed to prevent half cards from showing
*/
class ProjectCarousel {
    constructor(selector) {
        // Core elements
        this.carousel = document.querySelector(selector);
        this.wrapper = this.carousel?.parentElement;

        // Configuration
        this.config = {
            animationDuration: 30000, // 30 seconds for smoother experience
            dragThreshold: 50,
            resumeDelay: 2000
        };

        // State management
        this.state = {
            isDragging: false,
            startPos: 0,
            currentTranslate: 0,
            prevTranslate: 0,
            animationId: 0,
            isPaused: false
        };

        // Initialize carousel if element exists
        if (this.carousel && this.wrapper) {
            this.init();
        }
    }

    /**
     * Initialize carousel functionality
     */
    init() {
        this.setupEventListeners();
        this.setupAccessibility();
        this.handleResponsiveChanges();
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Mouse events
        this.wrapper.addEventListener('mousedown', this.handleDragStart.bind(this));
        this.wrapper.addEventListener('mousemove', this.handleDragMove.bind(this));
        this.wrapper.addEventListener('mouseup', this.handleDragEnd.bind(this));
        this.wrapper.addEventListener('mouseleave', this.handleDragEnd.bind(this));

        // Touch events for mobile
        this.wrapper.addEventListener('touchstart', this.handleDragStart.bind(this), { passive: false });
        this.wrapper.addEventListener('touchmove', this.handleDragMove.bind(this), { passive: false });
        this.wrapper.addEventListener('touchend', this.handleDragEnd.bind(this));

        // Hover events for animation control
        this.wrapper.addEventListener('mouseenter', this.pauseAnimation.bind(this));
        this.wrapper.addEventListener('mouseleave', this.resumeAnimation.bind(this));

        // Prevent context menu on drag
        this.wrapper.addEventListener('contextmenu', (e) => e.preventDefault());

        // Window events
        window.addEventListener('resize', this.handleResize.bind(this));
        window.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    }

    /**
     * Handle drag start (mouse/touch)
     */
    handleDragStart(e) {
        this.state.isDragging = true;
        this.state.startPos = this.getPositionX(e);

        // Pause animation and update cursor
        this.pauseAnimation();
        this.carousel.style.cursor = 'grabbing';

        // Get current transform position
        this.getCurrentTransform();

        // Start animation frame for smooth dragging
        this.state.animationId = requestAnimationFrame(this.updatePosition.bind(this));

        // Prevent default to avoid text selection
        e.preventDefault();
    }

    /**
     * Handle drag move (mouse/touch)
     */
    handleDragMove(e) {
        if (!this.state.isDragging) return;

        const currentPosition = this.getPositionX(e);
        const diff = currentPosition - this.state.startPos;
        this.state.currentTranslate = this.state.prevTranslate + diff;

        e.preventDefault();
    }

    /**
     * Handle drag end (mouse/touch)
     */
    handleDragEnd() {
        if (!this.state.isDragging) return;

        this.state.isDragging = false;
        cancelAnimationFrame(this.state.animationId);

        // Reset cursor
        this.carousel.style.cursor = 'grab';

        // Resume animation after delay
        setTimeout(() => {
            this.resumeAnimation();
        }, this.config.resumeDelay);
    }

    /**
     * Get X position from mouse or touch event
     */
    getPositionX(e) {
        return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    }

    /**
     * Get current transform value
     */
    getCurrentTransform() {
        const style = window.getComputedStyle(this.carousel);
        const matrix = new DOMMatrixReadOnly(style.transform);
        this.state.currentTranslate = matrix.m41;
        this.state.prevTranslate = this.state.currentTranslate;
    }

    /**
     * Update carousel position during drag
     */
    updatePosition() {
        if (this.state.isDragging) {
            this.carousel.style.transform = `translateX(${this.state.currentTranslate}px)`;
            this.state.animationId = requestAnimationFrame(this.updatePosition.bind(this));
        }
    }

    /**
     * Pause carousel animation
     */
    pauseAnimation() {
        this.carousel.style.animationPlayState = 'paused';
        this.state.isPaused = true;
    }

    /**
     * Resume carousel animation
     */
    resumeAnimation() {
        if (!this.state.isDragging) {
            this.carousel.style.animationPlayState = 'running';
            this.state.isPaused = false;
        }
    }

    /**
     * Handle window resize - Fixed to prevent half cards
     */
    handleResize() {
        // Reset animation to ensure proper scaling
        this.carousel.style.animation = 'none';

        // Force reflow and restart animation with proper timing
        setTimeout(() => {
            this.carousel.style.animation = `infiniteScroll ${this.config.animationDuration / 1000}s linear infinite`;
        }, 100);
    }

    /**
     * Handle page visibility change (pause when tab is hidden)
     */
    handleVisibilityChange() {
        if (document.hidden) {
            this.pauseAnimation();
        } else if (!this.state.isDragging) {
            this.resumeAnimation();
        }
    }

    /**
     * Setup accessibility features
     */
    setupAccessibility() {
        // Add ARIA labels
        this.carousel.setAttribute('aria-label', 'Featured projects carousel');
        this.wrapper.setAttribute('role', 'region');
        this.wrapper.setAttribute('aria-live', 'polite');

        // Add keyboard navigation
        this.wrapper.addEventListener('keydown', this.handleKeyNavigation.bind(this));
        this.wrapper.setAttribute('tabindex', '0');
    }

    /**
     * Handle keyboard navigation
     */
    handleKeyNavigation(e) {
        switch (e.key) {
            case 'ArrowLeft':
                this.manualScroll(-100);
                break;
            case 'ArrowRight':
                this.manualScroll(100);
                break;
            case ' ':
                e.preventDefault();
                this.state.isPaused ? this.resumeAnimation() : this.pauseAnimation();
                break;
        }
    }

    /**
     * Manual scroll functionality
     */
    manualScroll(distance) {
        this.getCurrentTransform();
        this.state.currentTranslate += distance;
        this.carousel.style.transform = `translateX(${this.state.currentTranslate}px)`;

        // Resume after delay
        setTimeout(() => {
            this.resumeAnimation();
        }, this.config.resumeDelay);
    }

    /**
     * Handle responsive changes
     */
    handleResponsiveChanges() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            this.carousel.style.animation = 'none';
        }
    }

    /**
     * Destroy carousel (cleanup)
     */
    destroy() {
        // Remove all event listeners
        cancelAnimationFrame(this.state.animationId);
    }
}

/**
 * Initialize carousel when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the carousel
    const projectCarousel = new ProjectCarousel('#projectsCarousel');

    // Store reference globally for potential external access
    window.ProjectCarousel = projectCarousel;
});

/**
 * Intersection Observer for performance optimization
 */
const carouselObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const carousel = entry.target.querySelector('.projects-carousel');
        if (carousel) {
            if (entry.isIntersecting) {
                carousel.style.animationPlayState = 'running';
            } else {
                carousel.style.animationPlayState = 'paused';
            }
        }
    });
}, {
    threshold: 0.1
});

// Observe carousel when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselObserver.observe(carouselContainer);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.querySelector(".welcome-overlay");

    // Check if animation has already played in this session
    if (sessionStorage.getItem("welcomePlayed")) {
        // Skip animation
        if (overlay) {
            overlay.style.display = "none";
        }
    } else {
        // First time in this session → play animation
        sessionStorage.setItem("welcomePlayed", "true");

        // Remove overlay after animation ends
        if (overlay) {
            overlay.addEventListener("animationend", () => {
                overlay.style.display = "none";
            });
        }
    }
});