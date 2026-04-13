const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const categoryButtons = document.querySelectorAll('.category-btn');
const menuCards = document.querySelectorAll('.menu-card');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        menuCards.forEach(card => {
            if (category === 'all') {
                // Show all items, but respect the full-menu toggle state
                if (card.classList.contains('full-menu') && !menuExpanded) {
                    card.classList.add('hidden');
                } else {
                    card.classList.remove('hidden');
                }
            } else {
                if (card.getAttribute('data-category') === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// Toggle full menu functionality
const toggleMenuBtn = document.getElementById('toggle-menu');
let menuExpanded = false;

toggleMenuBtn.addEventListener('click', () => {
    const fullMenuItems = document.querySelectorAll('.full-menu');
    
    if (menuExpanded) {
        // Hide full menu
        fullMenuItems.forEach(item => item.classList.add('hidden'));
        toggleMenuBtn.textContent = 'Lihat Menu Lengkap';
        menuExpanded = false;
    } else {
        // Show full menu
        fullMenuItems.forEach(item => item.classList.remove('hidden'));
        toggleMenuBtn.textContent = 'Sembunyikan Menu';
        menuExpanded = true;
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const elementsToAnimate = document.querySelectorAll('.menu-card, .gallery-item, .location-detail');
elementsToAnimate.forEach(el => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '1';
    }
});
