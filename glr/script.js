// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        document.body.style.overflow = '';
    }, 1500);
});

// Prevent scroll during loading
document.body.style.overflow = 'hidden';

// ============================================
// PARTICLES
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#d4a0a0', '#e8c4c4', '#f5d5d5', '#c9a96e', '#722f37'];
    const particleCount = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 8 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            opacity: ${Math.random() * 0.5 + 0.2};
        `;

        container.appendChild(particle);
    }
}

createParticles();

// ============================================
// NAVBAR
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(item);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// Observe letter section
const letterSection = document.querySelector('.letter-paper');
if (letterSection) {
    letterSection.classList.add('fade-in');
    observer.observe(letterSection);
}

// ============================================
// GALLERY FILTER
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        galleryItems.forEach((item, index) => {
            const category = item.dataset.category;

            if (filter === 'all' || category === filter) {
                item.classList.remove('hidden');
                item.style.transitionDelay = `${index * 0.08}s`;
                // Re-trigger animation
                item.classList.remove('visible');
                requestAnimationFrame(() => {
                    item.classList.add('visible');
                });
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ============================================
// MODAL
// ============================================
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalDate = document.getElementById('modalDate');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

let currentModalIndex = 0;
let visibleItems = [];

function openModal(index) {
    visibleItems = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
    currentModalIndex = index;
    updateModal();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateModal() {
    const item = visibleItems[currentModalIndex];
    if (!item) return;

    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption');

    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalTitle.textContent = caption.querySelector('h4').textContent;
    modalDescription.textContent = caption.querySelector('p').textContent;
    modalDate.textContent = caption.querySelector('.caption-date').textContent;
}

function nextSlide() {
    currentModalIndex = (currentModalIndex + 1) % visibleItems.length;
    updateModal();
}

function prevSlide() {
    currentModalIndex = (currentModalIndex - 1 + visibleItems.length) % visibleItems.length;
    updateModal();
}

// Event listeners for gallery items
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        const allVisible = [...document.querySelectorAll('.gallery-item:not(.hidden)')];
        const visibleIndex = allVisible.indexOf(item);
        openModal(visibleIndex);
    });
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
modalNext.addEventListener('click', nextSlide);
modalPrev.addEventListener('click', prevSlide);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});

// Touch swipe for modal
let touchStartX = 0;
let touchEndX = 0;

modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
    }
}, { passive: true });

// ============================================
// CAROUSEL
// ============================================
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselDots = document.getElementById('carouselDots');

const slides = carouselTrack.querySelectorAll('.carousel-slide');
let currentSlide = 0;
let slidesPerView = getSlidesPerView();

function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function getTotalPages() {
    return Math.ceil(slides.length / slidesPerView);
}

// Create dots
function createDots() {
    carouselDots.innerHTML = '';
    const totalPages = getTotalPages();
    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        carouselDots.appendChild(dot);
    }
}

function goToSlide(page) {
    const maxPage = getTotalPages() - 1;
    currentSlide = Math.max(0, Math.min(page, maxPage));

    const slideWidth = slides[0].offsetWidth + 24; // gap
    carouselTrack.scrollLeft = currentSlide * slidesPerView * slideWidth;

    updateDots();
}

function updateDots() {
    document.querySelectorAll('.carousel-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

carouselNext.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
});

carouselPrev.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
});

// Auto-play
let autoplayInterval;

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        const maxPage = getTotalPages() - 1;
        if (currentSlide >= maxPage) {
            goToSlide(0);
        } else {
            goToSlide(currentSlide + 1);
        }
    }, 5000);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

carouselTrack.addEventListener('mouseenter', stopAutoplay);
carouselTrack.addEventListener('mouseleave', startAutoplay);
carouselTrack.addEventListener('touchstart', stopAutoplay, { passive: true });
carouselTrack.addEventListener('touchend', () => setTimeout(startAutoplay, 3000), { passive: true });

createDots();
startAutoplay();

// Recalculate on resize
window.addEventListener('resize', () => {
    slidesPerView = getSlidesPerView();
    createDots();
    goToSlide(0);
});

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroHeight = document.querySelector('.hero').offsetHeight;

    if (scrolled < heroHeight) {
        const parallax = scrolled * 0.4;
        const opacity = 1 - (scrolled / heroHeight) * 1.2;

        heroContent.style.transform = `translateY(${parallax}px)`;
        heroContent.style.opacity = Math.max(0, opacity);
    }
});

// ============================================
// SMOOTH REVEAL ON PAGE LOAD
// ============================================
document.querySelectorAll('.section-header').forEach(header => {
    header.classList.add('fade-in');
    observer.observe(header);
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log(
    '%c♥ Наши Воспоминания ♥',
    'color: #722f37; font-size: 20px; font-family: Georgia; font-style: italic;'
);
console.log(
    '%cСоздано с любовью',
    'color: #d4a0a0; font-size: 12px;'
);

// ============================================
// ОБРАБОТКА ВИДЕО В ГАЛЕРЕЕ
// ============================================

// Автоплей видео при наведении
document.querySelectorAll('.gallery-item.video-item').forEach(item => {
    const video = item.querySelector('video');
    const overlay = item.querySelector('.gallery-overlay');
    
    item.addEventListener('mouseenter', () => {
        video.muted = false; // Раскомментировать звук при желании
        video.play().catch(e => console.log('Autoplay prevented:', e));
        overlay.style.opacity = '0'; // Скрыть иконку play
    });
    
    item.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0; // Сбросить на начало
        overlay.style.opacity = ''; // Вернуть иконку
    });
});

// Открытие видео в модальном окне
document.querySelectorAll('.gallery-item.video-item').forEach((item, index) => {
    item.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const videoSrc = item.dataset.videoSrc;
        const caption = item.querySelector('.gallery-caption');
        
        // Создаем видео элемент для модалки
        const modalVideo = document.createElement('video');
        modalVideo.src = videoSrc;
        modalVideo.controls = true;
        modalVideo.autoplay = true;
        modalVideo.style.width = '100%';
        
        // Очищаем модалку и добавляем видео
        const modalImageWrapper = document.querySelector('.modal-image-wrapper');
        modalImageWrapper.innerHTML = '';
        modalImageWrapper.appendChild(modalVideo);
        
        // Обновляем текст
        document.getElementById('modalTitle').textContent = caption.querySelector('h4').textContent;
        document.getElementById('modalDescription').textContent = caption.querySelector('p').textContent;
        document.getElementById('modalDate').textContent = caption.querySelector('.caption-date').textContent;
        
        // Показываем модалку
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Добавляем класс для стилизации
        modal.classList.add('video-modal');
    });
});

// Очистка видео при закрытии модалки
const originalCloseModal = closeModal;
closeModal = function() {
    modal.classList.remove('video-modal');
    const modalImageWrapper = document.querySelector('.modal-image-wrapper');
    const video = modalImageWrapper.querySelector('video');
    if (video) {
        video.pause();
        video.src = '';
    }
    originalCloseModal();
};

