// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const scrollReveal = () => {
    const triggerBottom = window.innerHeight * 0.9;
    
    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if(elTop < triggerBottom) {
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', scrollReveal);
scrollReveal(); // Initial check

// Header Scrolled State
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hero Scroll Animation
const heroBg = document.querySelector('.hero-bg');
const heroContent = document.querySelector('.hero-content');

const animateHero = () => {
    const scrollPos = window.scrollY;
    const viewportHeight = window.innerHeight;
    
    if (scrollPos <= viewportHeight) {
        const progress = scrollPos / viewportHeight;
        
        // Cinematic Zoom effect
        const scale = 1 + (progress * 0.2); // Zoom in slightly for depth
        const yPos = progress * 150; // Parallax movement
        
        if (heroBg) {
            heroBg.style.transform = `scale(${scale}) translateY(${yPos}px)`;
        }
        
        // Fade and drift content
        if (heroContent) {
            const opacity = 1 - (progress * 1.5);
            const contentY = progress * 100;
            heroContent.style.opacity = Math.max(0, opacity);
            heroContent.style.transform = `translateY(${contentY}px)`;
        }
    }
    
    requestAnimationFrame(animateHero);
};

// Initialize if elements exist
if (heroBg || heroContent) {
    requestAnimationFrame(animateHero);
}
