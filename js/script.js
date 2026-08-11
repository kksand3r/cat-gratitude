const canvas = document.getElementById('hearts-canvas');
const ctx    = canvas.getContext('2d');

function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const COLORS = [
    'rgba(255,182,193,', 
    'rgba(255,228,225,', 
    'rgba(255,240,245,', 
    'rgba(255,218,185,', 
    'rgba(255,250,205,', 
];

const hearts = [];

function spawnHeart() {
    hearts.push({
        x:        Math.random() * canvas.width,
        y:        -30,
        size:     7 + Math.random() * 16,
        speed:    0.4 + Math.random() * 1.0,
        drift:    (Math.random() - 0.5) * 0.5,
        alpha:    0.15 + Math.random() * 0.35,
        rot:      (Math.random() - 0.5) * 0.5,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        color:    COLORS[Math.floor(Math.random() * COLORS.length)],
        filled:   Math.random() > 0.45,
    });
}

function drawHeart(h) {
    const { x, y, size, alpha, rot, color, filled } = h;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;

    const s = size / 10;
    ctx.beginPath();
    ctx.moveTo(0, 3 * s);
    ctx.bezierCurveTo(0,      1 * s,  -2.5*s, -2*s, -5*s, -2*s);
    ctx.bezierCurveTo(-7.5*s, -2*s,   -7.5*s,  1.5*s, -7.5*s, 1.5*s);
    ctx.bezierCurveTo(-7.5*s,  4.5*s, -4*s,    7*s,    0,     10*s);
    ctx.bezierCurveTo( 4*s,    7*s,    7.5*s,  4.5*s,  7.5*s, 1.5*s);
    ctx.bezierCurveTo( 7.5*s,  1.5*s,  7.5*s, -2*s,    5*s,  -2*s);
    ctx.bezierCurveTo( 2.5*s, -2*s,    0,      1*s,    0,     3*s);
    ctx.closePath();

    if (filled) {
        ctx.fillStyle = color + alpha + ')';
        ctx.fill();
    } else {
        ctx.strokeStyle = color + (alpha * 1.4) + ')';
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 1;
        ctx.stroke();
    }
    ctx.restore();
}

let frame = 0;
function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    if (frame % 70 === 0) spawnHeart();

    for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.y   += h.speed;
        h.x   += h.drift;
        h.rot += h.rotSpeed;
        drawHeart(h);
        if (h.y > canvas.height + 40) hearts.splice(i, 1);
    }

    requestAnimationFrame(tick);
}
tick();

const firefliesContainer = document.getElementById('fireflies-container');
const firefliesCount = 20;

if (firefliesContainer) {
    for (let i = 0; i < firefliesCount; i++) {
        const firefly = document.createElement('div');
        firefly.classList.add('firefly');
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 2; 
        const delay = Math.random() * 5;
        const floatDuration = Math.random() * 10 + 10;

        firefly.style.left = `${x}vw`;
        firefly.style.top = `${y}vh`;
        firefly.style.width = `${size}px`;
        firefly.style.height = `${size}px`;
        firefly.style.animationDelay = `${delay}s`;
        firefly.style.animationDuration = `${floatDuration}s, 3s`;
        
        firefliesContainer.appendChild(firefly);
    }
}


const btn = document.getElementById('start-btn');
const uiLayer = document.getElementById('ui-layer');
const catContainer = document.getElementById('cat-container');
const catImg = document.getElementById('cat-img');
const bubble = document.getElementById('bubble');
const restartBtn = document.getElementById('restart-btn');

const days = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'п’ятниця', 'субота'];
const today = days[new Date().getDay()];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function showPhrase(text, duration, leaveOnScreen = false) {
    bubble.innerHTML = ''; 
    bubble.classList.add('show-bubble');

    for (const char of text) {
        bubble.innerHTML += char;
        await sleep(80); 
    }

    await sleep(duration);
    
    if (!leaveOnScreen || leaveOnScreen) {
        bubble.classList.remove('show-bubble');
        await sleep(250); 
    }
}

btn.addEventListener('click', async () => {
    uiLayer.style.opacity = '0';
    uiLayer.style.visibility = 'hidden';

    await sleep(300);
    catContainer.classList.add('pos-right');

    await sleep(1400); 
    await showPhrase(`Сьогодні ${today}, а це означає...`, 2000);

    const rect = catContainer.getBoundingClientRect();
    catContainer.style.right = (window.innerWidth - rect.right) + 'px';
    
    await sleep(50); 
    catContainer.classList.remove('pos-right');
    catContainer.classList.add('pos-left');
    catContainer.style.right = 'auto'; 

    setTimeout(() => {
        catImg.style.opacity = '0';
        setTimeout(() => {
            catImg.src = 'img/cat_with_flowers.png';
            catImg.style.opacity = '1';
        }, 200);
    }, 500);

    await sleep(1500); 
    
    const phrases = [
        "що ти котик!",
        "дякую за донатик",
        "приєднуйся до розіграшу",
        "чекаю тебе на цій сторінці знову! 💖"
    ];

    for (let i = 0; i < phrases.length; i++) {
        const isLast = (i === phrases.length - 1);
        await showPhrase(phrases[i], 2000, isLast);
    }

    restartBtn.classList.add('show');
});

restartBtn.addEventListener('click', () => {
    restartBtn.classList.remove('show');
    bubble.classList.remove('show-bubble');
    
    catContainer.style.transition = 'none';
    catContainer.classList.remove('pos-left');
    catContainer.classList.remove('pos-right');
    catContainer.style.right = ''; 
    catImg.src = 'img/cat.png'; 
    
    void catContainer.offsetWidth; 
    catContainer.style.transition = '';
    
    uiLayer.style.visibility = 'visible';
    uiLayer.style.opacity = '1';
});