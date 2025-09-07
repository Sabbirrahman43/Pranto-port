/* ===== MATRIX BINARY RAIN ===== */
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = '01';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0,0,0,0.1)'; // fade effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff00';
    ctx.font = fontSize + 'px Fira Code';

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height || Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);

/* ===== SKILL CIRCLE ANIMATION ===== */
const skillCircles = document.querySelectorAll('.skill-circle');

skillCircles.forEach(circle => {
    circle.addEventListener('mouseover', () => {
        circle.style.transform = 'scale(1.3)';
        circle.style.boxShadow = '0 0 30px #00ff00';
    });
    circle.addEventListener('mouseout', () => {
        circle.style.transform = 'scale(1)';
        circle.style.boxShadow = '0 0 10px #00ff00';
    });
});

/* ===== TYPING EFFECT FOR HOME SECTION ===== */
const homeText = document.querySelector('#home p');
const textContent = "Elite Ethical Hacker | Bug Bounty Hunter | Cloud Security Enthusiast";
let index = 0;

function typeText() {
    if (index < textContent.length) {
        homeText.innerHTML += textContent.charAt(index);
        index++;
        setTimeout(typeText, 60);
    }
}
homeText.innerHTML = '';
window.addEventListener('load', () => {
    setTimeout(typeText, 500);
});

/* ===== NAVIGATION SCROLL SMOOTH ===== */
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
