// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});



// Loading screen
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1000);
    }
});

// Scroll progress bar
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (scrollProgress) {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    }
});

// Back to top button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.toggleAttribute('data-theme');
        const icon = themeToggle.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = document.body.hasAttribute('data-theme') ? '☀️' : '🌙';
        }
    });
}

// Testimonial slider
let currentSlide = 0;
const testimonialItems = document.querySelectorAll('.testimonial-item');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    testimonialItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-advance testimonials
setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialItems.length;
    showSlide(currentSlide);
}, 5000);

// Throttled scroll handler for better performance
let ticking = false;

function updateNavigation() {
    const sections = document.querySelectorAll('section[id], article[id]');
    const navLinks = document.querySelectorAll('.nav-link, .side-nav-link');
    const topNav = document.querySelector('.top-nav');
    const sideNav = document.querySelector('.side-nav');
    const homeSection = document.querySelector('#home');
    
    if (homeSection) {
        const homeSectionBottom = homeSection.offsetTop + homeSection.offsetHeight;
        
        // Hide top nav after home section
        if (topNav) {
            if (window.pageYOffset > homeSectionBottom) {
                topNav.style.transform = 'translateY(-100%)';
            } else {
                topNav.style.transform = 'translateY(0)';
            }
        }
        
        // Show side nav after home section
        if (sideNav) {
            if (window.pageYOffset > homeSectionBottom) {
                sideNav.style.opacity = '1';
                sideNav.style.visibility = 'visible';
            } else {
                sideNav.style.opacity = '0';
                sideNav.style.visibility = 'hidden';
            }
        }
    }
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateNavigation);
        ticking = true;
    }
});

// Interactive glow effect for top navigation
const topNav = document.querySelector('.top-nav');
if (topNav) {
    topNav.addEventListener('mousemove', (e) => {
        const rect = topNav.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        topNav.style.setProperty('--x', x + '%');
        topNav.style.setProperty('--y', y + '%');
    });
}

// Section animation on scroll
const aboutSection = document.querySelector('.about-section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

if (aboutSection) {
    observer.observe(aboutSection);
}



// Dashboard horizontal scroll animation
const dashboardItems = document.querySelectorAll('.dashboard-item');
if (dashboardItems.length > 0) {
    import('https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm').then(({ animate, scroll }) => {
        // Animate dashboard horizontally during vertical scroll
        scroll(
            animate('.dashboard-group', {
                transform: ['none', `translateX(-${dashboardItems.length - 1}00vw)`],
            }),
            { target: document.querySelector('.dashboard-container') }
        );
        
        // Progress bar representing dashboard scroll
        scroll(animate('.dashboard-progress', { scaleX: [0, 1] }), {
            target: document.querySelector('.dashboard-container'),
        });
        
        // Hide dashboard progress bar after section
        scroll(animate('.dashboard-progress', { opacity: [1, 0] }), {
            target: document.querySelector('#photography'),
            offset: ['start end', 'start start']
        });
    });
}

// Photography section animations
const photographyItems = document.querySelectorAll('#photography .img-container');
if (photographyItems.length > 0) {
    import('https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm').then(({ animate, scroll }) => {
        // Animate gallery horizontally during vertical scroll
        scroll(
            animate('.img-group', {
                transform: ['none', `translateX(-${photographyItems.length - 1}00vw)`],
            }),
            { target: document.querySelector('.img-group-container') }
        );
        
        // Progress bar representing gallery scroll
        scroll(animate('.photography-progress', { scaleX: [0, 1] }), {
            target: document.querySelector('.img-group-container'),
        });
        
        // Hide photography progress bar after section
        scroll(animate('.photography-progress', { opacity: [1, 0] }), {
            target: document.querySelector('.testimonials'),
            offset: ['start end', 'start start']
        });
    });
}