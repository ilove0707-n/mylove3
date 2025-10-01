// Elementleri seç
const welcomeScreen = document.getElementById('welcomeScreen');
const enterBtn = document.getElementById('enterBtn');
const loveScene = document.getElementById('loveScene');
const heartBox = document.getElementById('heartBox');
const loveLetter = document.getElementById('loveLetter');
const instruction = document.getElementById('instruction');
const musicBtn = document.getElementById('musicBtn');
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Canvas boyutunu ayarla
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let isBoxOpened = false;
let isMusicPlaying = false;

// ============ HOŞGELDİN EKRANI ============
enterBtn.addEventListener('click', function() {
    // Giriş animasyonu
    welcomeScreen.classList.add('fade-out');
    
    setTimeout(() => {
        loveScene.classList.add('active');
        welcomeScreen.style.display = 'none';
    }, 1000);
});

// ============ KALP KUTUSU ANİMASYONU ============
heartBox.addEventListener('click', function() {
    if (!isBoxOpened) {
        // Kutuyu aç
        heartBox.classList.add('opened');
        loveLetter.classList.add('show');
        instruction.classList.add('hide');
        isBoxOpened = true;
        
        // Konfeti efekti
        createConfetti();
    }
});

// Kutu hover efekti
heartBox.addEventListener('mouseenter', function() {
    if (!isBoxOpened) {
        this.style.transform = 'scale(1.08) rotateY(10deg)';
    }
});

heartBox.addEventListener('mouseleave', function() {
    if (!isBoxOpened) {
        this.style.transform = 'scale(1)';
    }
});

// ============ PARTİKÜL SİSTEMİ ============
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = this.randomColor();
        this.life = 100;
    }
    
    randomColor() {
        const colors = ['#ff6b6b', '#ee5a6f', '#ff8787', '#ffa5a5', '#ffb3b3', '#ffd1d1'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 1;
        
        // Hafif yerçekimi efekti
        this.speedY += 0.05;
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

let particles = [];

function createFloatingHearts() {
    setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = canvas.height + 50;
        
        for (let i = 0; i < 3; i++) {
            particles.push(new Particle(x, y));
        }
    }, 1000);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    
    requestAnimationFrame(animateParticles);
}

// ============ KONFETİ EFEKTİ ============
function createConfetti() {
    const confettiCount = 100;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 10 + 5;
            const x = centerX + Math.cos(angle) * 50;
            const y = centerY + Math.sin(angle) * 50;
            
            const particle = new Particle(x, y);
            particle.speedX = Math.cos(angle) * velocity;
            particle.speedY = Math.sin(angle) * velocity;
            particle.size = Math.random() * 5 + 2;
            particle.life = 200;
            
            particles.push(particle);
        }, i * 10);
    }
}

// ============ YÜZEN KALPLER (EMOJI) ============
function createFloatingEmojiHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        const emojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝'];
        heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.opacity = '0.7';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '5';
        heart.style.transition = 'all 6s ease-out';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.bottom = '110vh';
            heart.style.transform = `translateX(${(Math.random() - 0.5) * 200}px) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            heart.remove();
        }, 6100);
    }, 2000);
}

// ============ PARLAMA EFEKTİ ============
function createSparkles() {
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.fontSize = (Math.random() * 20 + 10) + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '5';
        sparkle.style.animation = 'sparkleAnim 1.5s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }, 800);
}

// Sparkle animasyonu için CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.5) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// ============ MÜZİK KONTROLÜ ============
// Not: Gerçek bir müzik çalmak için bir ses dosyası eklenebilir
musicBtn.addEventListener('click', function() {
    isMusicPlaying = !isMusicPlaying;
    
    if (isMusicPlaying) {
        this.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        // Burada müzik çalınabilir: audio.play();
    } else {
        this.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a6f)';
        // Burada müzik durdurulabilir: audio.pause();
    }
});

// ============ RESPONSİVE CANVAS ============
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ============ KLAVYE KISA YOLLARI ============
document.addEventListener('keydown', function(e) {
    // Space tuşu ile giriş
    if (e.code === 'Space' && welcomeScreen.style.display !== 'none') {
        enterBtn.click();
    }
    
    // Enter tuşu ile kutu açma
    if (e.code === 'Enter' && loveScene.classList.contains('active') && !isBoxOpened) {
        heartBox.click();
    }
});

// ============ MOUSE TAKİP EFEKTİ ============
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Rastgele kalp oluştur
    if (Math.random() < 0.05) { // %5 şans
        createMouseHeart(mouseX, mouseY);
    }
});

function createMouseHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '♥';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.color = '#ff6b6b';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '5';
    heart.style.transition = 'all 1s ease-out';
    heart.style.opacity = '0.8';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.style.transform = `translateY(-100px) scale(0)`;
        heart.style.opacity = '0';
    }, 100);
    
    setTimeout(() => {
        heart.remove();
    }, 1100);
}

// ============ BAŞLATMA ============
window.addEventListener('load', function() {
    // Partikül animasyonunu başlat
    animateParticles();
    createFloatingHearts();
    
    // Diğer efektleri başlat
    setTimeout(() => {
        createFloatingEmojiHearts();
        createSparkles();
    }, 2000);
    
    // İlk yükleme mesajı
    console.log('%c❤️ Nur için yapıldı ❤️', 'color: #ff6b6b; font-size: 24px; font-weight: bold;');
});

// ============ EASTER EGG ============
// Mektuba çift tıklama ile özel mesaj
loveLetter.addEventListener('dblclick', function() {
    if (isBoxOpened) {
        alert('Sen benim için çok özelsin Nur! 💕');
        createConfetti();
    }
});

// Konami kodu easter egg (↑ ↑ ↓ ↓ ← → ← → B A)
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // Özel sürpriz efekt
        document.body.style.animation = 'rainbow 2s linear infinite';
        createConfetti();
        createConfetti();
        createConfetti();
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Rainbow animasyonu
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);
