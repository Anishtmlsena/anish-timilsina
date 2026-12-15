// main.js - small bits of javascript used on all pages of the portfolio

// mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', function () {
        navLinks.classList.toggle('show');
    });
}

// back to top button - shows after scrolling down a bit
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', function () {
    if (document.documentElement.scrollTop > 300) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});

topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// typing effect on the home page
// (only runs if the element exists, otherwise it would throw an error on other pages)
const typingEl = document.getElementById('typing');

if (typingEl) {
    const words = ['Full Stack Developer', 'Frontend Enthusiast', 'Problem Solver', 'CS Student'];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const current = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingEl.textContent = current.substring(0, charIndex);

        let speed = deleting ? 60 : 120;

        if (!deleting && charIndex === current.length) {
            speed = 1500; // wait a bit before deleting
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length; // go back to start after last word
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}

// animate skill bars when they come on screen
// found IntersectionObserver on MDN, its better than checking scroll position manually
const bars = document.querySelectorAll('.bar-fill');

if (bars.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.dataset.width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    bars.forEach(bar => observer.observe(bar));
}

// put current year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
