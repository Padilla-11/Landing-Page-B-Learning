// ============================================
// CANVAS DE PARTÍCULAS GLOBALES
// ============================================
const particlesCanvas = document.getElementById('particles-canvas');
const pCtx = particlesCanvas.getContext('2d');
let particlesArray = [];

function resizeParticlesCanvas() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * particlesCanvas.width;
        this.y = Math.random() * particlesCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.color = `rgba(255, 193, 7, ${Math.random() * 0.3 + 0.1})`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > particlesCanvas.width) this.x = 0;
        else if (this.x < 0) this.x = particlesCanvas.width;
        
        if (this.y > particlesCanvas.height) this.y = 0;
        else if (this.y < 0) this.y = particlesCanvas.height;
    }

    draw() {
        pCtx.fillStyle = this.color;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (particlesCanvas.width * particlesCanvas.height) / 15000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                pCtx.strokeStyle = `rgba(255, 193, 7, ${0.2 - distance / 500})`;
                pCtx.lineWidth = 0.5;
                pCtx.beginPath();
                pCtx.moveTo(particlesArray[i].x, particlesArray[i].y);
                pCtx.lineTo(particlesArray[j].x, particlesArray[j].y);
                pCtx.stroke();
            }
        }
    }
    
    requestAnimationFrame(animateParticles);
}

// ============================================
// CANVAS DEL HERO - CÍRCULOS ANIMADOS
// ============================================
const heroCanvas = document.getElementById('hero-canvas');
const hCtx = heroCanvas.getContext('2d');
let heroCircles = [];

function resizeHeroCanvas() {
    heroCanvas.width = heroCanvas.offsetWidth;
    heroCanvas.height = heroCanvas.offsetHeight;
}

class HeroCircle {
    constructor() {
        this.x = Math.random() * heroCanvas.width;
        this.y = Math.random() * heroCanvas.height;
        this.radius = Math.random() * 80 + 40;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.1 + 0.05;
        this.color = Math.random() > 0.5 ? 'rgba(255, 193, 7,' : 'rgba(255, 179, 0,';
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x + this.radius > heroCanvas.width || this.x - this.radius < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y + this.radius > heroCanvas.height || this.y - this.radius < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        hCtx.fillStyle = this.color + this.opacity + ')';
        hCtx.beginPath();
        hCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        hCtx.fill();
    }
}

function initHeroCircles() {
    heroCircles = [];
    for (let i = 0; i < 8; i++) {
        heroCircles.push(new HeroCircle());
    }
}

function animateHero() {
    hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
    
    heroCircles.forEach(circle => {
        circle.update();
        circle.draw();
    });
    
    requestAnimationFrame(animateHero);
}

// ============================================
// CANVAS DE INFO - ONDAS
// ============================================
const infoCanvas = document.getElementById('info-canvas');
const iCtx = infoCanvas.getContext('2d');
let waveOffset = 0;

function resizeInfoCanvas() {
    infoCanvas.width = infoCanvas.offsetWidth;
    infoCanvas.height = infoCanvas.offsetHeight;
}

function animateInfoWaves() {
    iCtx.clearRect(0, 0, infoCanvas.width, infoCanvas.height);
    
    for (let i = 0; i < 3; i++) {
        iCtx.beginPath();
        iCtx.strokeStyle = `rgba(255, 193, 7, ${0.15 - i * 0.03})`;
        iCtx.lineWidth = 3;
        
        for (let x = 0; x < infoCanvas.width; x++) {
            const y = Math.sin((x + waveOffset + i * 100) * 0.01) * 50 + infoCanvas.height / 2 + i * 100;
            if (x === 0) {
                iCtx.moveTo(x, y);
            } else {
                iCtx.lineTo(x, y);
            }
        }
        
        iCtx.stroke();
    }
    
    waveOffset += 2;
    requestAnimationFrame(animateInfoWaves);
}

// ============================================
// CANVAS DE CONTACTO - ESTRELLAS
// ============================================
const contactCanvas = document.getElementById('contact-canvas');
const cCtx = contactCanvas.getContext('2d');
let stars = [];

function resizeContactCanvas() {
    contactCanvas.width = contactCanvas.offsetWidth;
    contactCanvas.height = contactCanvas.offsetHeight;
}

class Star {
    constructor() {
        this.x = Math.random() * contactCanvas.width;
        this.y = Math.random() * contactCanvas.height;
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random();
        this.growing = Math.random() > 0.5;
    }

    update() {
        if (this.growing) {
            this.opacity += 0.01;
            if (this.opacity >= 1) this.growing = false;
        } else {
            this.opacity -= 0.01;
            if (this.opacity <= 0) this.growing = true;
        }
    }

    draw() {
        cCtx.fillStyle = `rgba(255, 193, 7, ${this.opacity})`;
        cCtx.beginPath();
        cCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        cCtx.fill();
        
        // Efecto de brillo
        cCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.5})`;
        cCtx.beginPath();
        cCtx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        cCtx.fill();
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < 50; i++) {
        stars.push(new Star());
    }
}

function animateStars() {
    cCtx.clearRect(0, 0, contactCanvas.width, contactCanvas.height);
    
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    
    requestAnimationFrame(animateStars);
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

// ============================================
// CONTADOR ANIMADO
// ============================================
function animateCountUp() {
    const counters = document.querySelectorAll('.count-up');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && counter.textContent === '0') {
                    updateCounter();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ============================================
// BOTÓN SCROLL TO TOP
// ============================================
const scrollTopBtn = document.getElementById('scroll-top');

function toggleScrollTopBtn() {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// CURSOR PERSONALIZADO (OPCIONAL)
// ============================================
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

const cursorFollower = document.createElement('div');
cursorFollower.className = 'cursor-follower';
document.body.appendChild(cursorFollower);

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.3;
    cursorY += (mouseY - cursorY) * 0.3;
    
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateCursor);
}

// Agregar efecto hover a elementos interactivos
const interactiveElements = document.querySelectorAll('a, button, .feature-card, .info-card, .gallery-item');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorFollower.classList.add('hover');
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorFollower.classList.remove('hover');
    });
});

// ============================================
// PARALLAX EFFECT
// ============================================
function parallaxEffect() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-shape');
    
    parallaxElements.forEach((el, index) => {
        const speed = (index + 1) * 0.3;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// ============================================
// INICIALIZACIÓN
// ============================================
window.addEventListener('load', () => {
    // Inicializar canvas
    resizeParticlesCanvas();
    initParticles();
    animateParticles();
    
    if (heroCanvas) {
        resizeHeroCanvas();
        initHeroCircles();
        animateHero();
    }
    
    if (infoCanvas) {
        resizeInfoCanvas();
        animateInfoWaves();
    }
    
    if (contactCanvas) {
        resizeContactCanvas();
        initStars();
        animateStars();
    }
    
    // Inicializar otras animaciones
    animateCountUp();
    revealOnScroll();
    animateCursor();
    
    // Scroll events
    window.addEventListener('scroll', () => {
        revealOnScroll();
        toggleScrollTopBtn();
        parallaxEffect();
    });
    
    // Resize events
    window.addEventListener('resize', () => {
        resizeParticlesCanvas();
        initParticles();
        
        if (heroCanvas) {
            resizeHeroCanvas();
            initHeroCircles();
        }
        
        if (infoCanvas) {
            resizeInfoCanvas();
        }
        
        if (contactCanvas) {
            resizeContactCanvas();
            initStars();
        }
    });
});

// ============================================
// SMOOTH SCROLL PARA ENLACES INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ANIMACIÓN DE ENTRADA DE ELEMENTOS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});