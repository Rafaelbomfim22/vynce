// ===== SMOOTH SCROLL =====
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

// ===== CAROUSEL BUTTONS =====
const arrowButtons = document.querySelectorAll('.arrow');
const carousel = document.querySelector('.products-carousel');

if (arrowButtons.length > 0 && carousel) {
    arrowButtons[0].addEventListener('click', () => {
        carousel.scrollLeft -= 300;
    });
    
    arrowButtons[1].addEventListener('click', () => {
        carousel.scrollLeft += 300;
    });
}

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            alert(`Thank you for subscribing with: ${email}\nYou'll receive exclusive updates soon!`);
            this.reset();
        }
    });
}

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        header.style.borderBottomColor = '#ddd';
    } else {
        header.style.borderBottomColor = '#eee';
    }
});

console.log('%c✨ LUMINA Loaded Successfully!', 'color: #D9A5A5; font-size: 16px; font-weight: bold;');

