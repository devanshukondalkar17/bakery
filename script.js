// ──── Navbar scroll ────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ──── Intersection Observer — bouncy pop-in ────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.pop-in').forEach(el => observer.observe(el));
    }, 100);
});

// ──── Add-to-cart button feedback ────
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const original = this.textContent;
        this.textContent = '✓';
        this.style.background = '#F28B82';
        this.style.transform = 'scale(1.3) rotate(0deg)';

        setTimeout(() => {
            this.textContent = original;
            this.style.background = '';
            this.style.transform = '';
        }, 1200);
    });
});

// ──── Smooth scroll ────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ──── Daily specials highlight based on day ────
document.addEventListener('DOMContentLoaded', () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];

    document.querySelectorAll('.special-card').forEach(card => {
        const dayLabel = card.querySelector('.day').textContent;
        if (dayLabel === today || (today === 'Saturday' && dayLabel === 'Weekend') || (today === 'Sunday' && dayLabel === 'Weekend')) {
            card.style.borderColor = '#F28B82';
            card.style.background = '#FFF0EE';
            const dayEl = card.querySelector('.day');
            dayEl.textContent += ' ← Today!';
        }
    });
});
