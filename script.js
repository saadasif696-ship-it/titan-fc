/* ============================================
   TITAN XI — JavaScript
   Particles · Typing · Counters · Cursor · Scroll Reveal
   ============================================ */

'use strict';

// ============================================
// PRELOADER
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('hidden');
    }
});

// ============================================
// CUSTOM CURSOR
// ============================================
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

if (cursorDot && cursorOutline) {
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Smooth follow for outline using requestAnimationFrame
    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Enlarge cursor on hoverable elements
    const hoverables = document.querySelectorAll('a, button, .btn, .player-card, .stat-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.width = '12px';
            cursorDot.style.height = '12px';
            cursorOutline.style.width = '48px';
            cursorOutline.style.height = '48px';
            cursorOutline.style.borderColor = 'rgba(225, 29, 47, 0.6)';
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.style.width = '8px';
            cursorDot.style.height = '8px';
            cursorOutline.style.width = '36px';
            cursorOutline.style.height = '36px';
            cursorOutline.style.borderColor = 'var(--red)';
        });
    });
}

// ============================================
// PARTICLE BACKGROUND (Canvas)
// ============================================
const canvas = document.getElementById('particleCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;
    let w, h;

    function resizeCanvas() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.speedY = (Math.random() - 0.5) * 0.6;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.5 ? '#e11d2f' : '#ffffff';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    const particleCount = Math.min(80, Math.floor((w * h) / 12000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Connection lines between nearby particles
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = 'rgba(225, 29, 47, 0.08)';
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
            p.update();
            p.draw();
        }
        drawConnections();
        animId = requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (animId) cancelAnimationFrame(animId);
    });
}

// ============================================
// TYPING EFFECT
// ============================================
const typingTarget = document.getElementById('typing-target');
if (typingTarget) {
    const text = 'We Are Titan XI';
    let index = 0;
    let isDeleting = false;
    let speed = 100;

    function typeEffect() {
        if (!isDeleting) {
            typingTarget.textContent = text.slice(0, index);
            index++;
            if (index > text.length) {
                isDeleting = true;
                speed = 50;
                setTimeout(typeEffect, 2000);
                return;
            }
        } else {
            typingTarget.textContent = text.slice(0, index);
            index--;
            if (index < 0) {
                isDeleting = false;
                speed = 100;
                setTimeout(typeEffect, 1000);
                return;
            }
        }
        setTimeout(typeEffect, speed);
    }
    typeEffect();
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = menuToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu on link click
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ============================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ============================================
// ACTIVE NAV LINK ON SCROLL (Intersection Observer)
// ============================================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

if (sections.length && navAnchors.length) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navAnchors.forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === '#' + id) {
                        a.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(s => navObserver.observe(s));
}

// ============================================
// SCROLL REVEAL (Intersection Observer)
// ============================================
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
}

// ============================================
// ANIMATED COUNTERS (Stats)
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');

if (statNumbers.length) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                if (isNaN(target)) return;

                let current = 0;
                const increment = Math.ceil(target / 60);
                const duration = 1500;
                const stepTime = Math.floor(duration / 60);

                function updateCounter() {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target;
                        counterObserver.unobserve(el);
                        return;
                    }
                    el.textContent = current;
                    requestAnimationFrame(() => {
                        setTimeout(updateCounter, stepTime);
                    });
                }
                updateCounter();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
}

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
const hero = document.querySelector('.hero');
if (hero) {
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                if (scrollY < window.innerHeight) {
                    const heroContent = hero.querySelector('.hero-content');
                    if (heroContent) {
                        heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
                        heroContent.style.opacity = 1 - (scrollY / window.innerHeight) * 0.4;
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// PAGE TRANSITION (smooth fade between pages)
// ============================================
const transitionOverlay = document.getElementById('pageTransition');

function triggerPageTransition(url) {
    if (transitionOverlay) {
        transitionOverlay.classList.add('active');
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    } else {
        window.location.href = url;
    }
}

document.querySelectorAll('[data-transition]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href) {
            triggerPageTransition(href);
        }
    });
});

// On page load, fade in by removing the active class after a tiny delay
if (transitionOverlay) {
    window.addEventListener('pageshow', () => {
        transitionOverlay.classList.remove('active');
    });
    // Ensure it's removed on load
    transitionOverlay.classList.remove('active');
}

// ============================================
// FLOATING LABELS — handle filled state on inputs
// ============================================
document.querySelectorAll('.input-field input, .input-field textarea').forEach(input => {
    // Check initial state
    if (input.value.trim() !== '') {
        input.classList.add('filled');
    }

    input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
            input.classList.add('filled');
        } else {
            input.classList.remove('filled');
        }
    });

    // Also check on blur to cover browser autofill
    input.addEventListener('blur', () => {
        if (input.value.trim() !== '') {
            input.classList.add('filled');
        } else {
            input.classList.remove('filled');
        }
    });
});

// ============================================
// JOIN FORM VALIDATION & SUBMISSION
// ============================================
const joinForm = document.getElementById('joinForm');
const successPopup = document.getElementById('successPopup');
const closePopupBtn = document.getElementById('closePopup');

if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const dob = document.getElementById('dob');
        const positionDesc = document.getElementById('positionDesc');

        // Simple validation
        if (!email.value.trim() || !email.validity.valid) isValid = false;
        if (!phone.value.trim()) isValid = false;
        if (!dob.value.trim()) isValid = false;
        if (!positionDesc.value.trim()) isValid = false;

        if (!isValid) {
            // Highlight empty/invalid fields
            [email, phone, dob, positionDesc].forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = 'var(--red)';
                    setTimeout(() => {
                        field.style.borderColor = '';
                    }, 1500);
                }
            });
            return;
        }

        // Show loading state
        const submitBtn = joinForm.querySelector('.btn-submit');
        submitBtn.classList.add('loading');

        // Simulate submission delay then show success
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            if (successPopup) {
                successPopup.classList.add('active');
            }
        }, 1200);
    });
}

// Close success popup
if (closePopupBtn && successPopup) {
    closePopupBtn.addEventListener('click', () => {
        successPopup.classList.remove('active');
        // Reset form
        if (joinForm) joinForm.reset();
        // Reset filled labels
        document.querySelectorAll('.input-field input, .input-field textarea').forEach(input => {
            input.classList.remove('filled');
        });
    });

    // Also close on backdrop click
    successPopup.addEventListener('click', (e) => {
        if (e.target === successPopup) {
            successPopup.classList.remove('active');
        }
    });
}

// ============================================
// CONSOLE BRANDING
// ============================================
console.log('%c⚽ TITAN XI ', 'background: #e11d2f; color: #fff; font-size: 1.4rem; padding: 10px 16px; border-radius: 4px; font-weight: 900; letter-spacing: 2px;');
console.log('%cRed. Black. Glory.', 'color: #e11d2f; font-size: 1rem; font-weight: 600;');
