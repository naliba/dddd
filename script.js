// ===== My Melody Apology Website - JavaScript =====

// Initialize floating hearts
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💕', '💖', '💗', '💓', '💝', '🩷', '♡', '♥'];

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        container.appendChild(heart);
    }
}

// Initialize sparkles
function createSparkles() {
    const container = document.getElementById('sparkles');
    const sparkleSymbols = ['✨', '⭐', '✧', '★', '✦'];

    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 2 + 1) + 's';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(sparkle);
    }
}

// ===== Choice Card System =====

// ใส่ GIF ให้ตัวเลือก
function setChoiceGif(choice) {
    const input = document.getElementById(choice + 'GifInput');
    const gifContainer = document.getElementById(choice + 'Gif');
    const url = input.value.trim();

    if (!url) {
        showPopup('กรุณาใส่ URL ของ GIF ด้วยนะคะ 🎀');
        return;
    }

    // บันทึกลง localStorage
    const savedChoiceGifs = JSON.parse(localStorage.getItem('choiceGifs') || '{}');
    savedChoiceGifs[choice] = url;
    localStorage.setItem('choiceGifs', JSON.stringify(savedChoiceGifs));

    // แสดง GIF
    gifContainer.innerHTML = `<img src="${url}" alt="${choice} GIF" onerror="this.parentElement.innerHTML='<span class=\\'placeholder-emoji\\'>❌</span>';">`;
    input.value = '';
}

// โหลด GIF ตัวเลือกจาก localStorage
function loadChoiceGifs() {
    const savedChoiceGifs = JSON.parse(localStorage.getItem('choiceGifs') || '{}');

    for (const [choice, url] of Object.entries(savedChoiceGifs)) {
        const gifContainer = document.getElementById(choice + 'Gif');
        if (gifContainer && url) {
            gifContainer.innerHTML = `<img src="${url}" alt="${choice} GIF" onerror="this.parentElement.innerHTML='<span class=\\'placeholder-emoji\\'>❌</span>';">`;
        }
    }
}

// เลือกตัวเลือก
function chooseOption(choice) {
    const display = document.getElementById('reactionDisplay');

    if (choice === 'yes') {
        showPopup(`
            💖 ขอบคุณนะคะที่ให้โอกาสซอฟนะ 💖
            <br><br>
            มาเริ่มต้นใหม่กันนะคะ<br>
            เค้าจะทำให้ดีที่สุดเลย
            <br><br>
            รักเธอที่สุดเลย! 💕🎀
        `);
        createHeartBurst();
        display.innerHTML = `
            <div style="animation: popIn 0.5s ease; color: #FF69B4;">
                💕✨ ขอบคุณที่ให้โอกาสเค้านะ! ✨💕
            </div>
        `;
    } else if (choice === 'maybe') {
        showPopup(`
            🤔 ได้เลยครับ 🤔
            <br><br>
            เธอทบทวนให้เต็มที่เลยนะเค้าเคารพการตัดสินใจครับ<br>
            เค้าจะรอคำตอบนะ...
            <br><br>
            รักเธอนะ 💛
        `);
        display.innerHTML = `
            <div style="animation: popIn 0.5s ease; color: #FFB347;">
                🤔💛 ค่อยๆ คิดนะครับ เค้ารอได้เสมอ 💛🤔
            </div>
        `;
    } else if (choice === 'no') {
        showPopup(`
            💔 เค้าเข้าใจแล้วครับ... 💔
            <br><br>
            ขอบคุณที่บอกเค้าตรงๆนะ<br>
            เค้าเข้าใจเธอทุกอย่างไม่ต้องรู้สึกผิดนะมีรอยยิ้มเยอะๆๆนะคนเก่งของเค้า
            <br><br>
            ขอโทษที่ทักมาอีกรอบนะไว้เจอกันใหม่ตอนที่เราโตกว่านี้นะ 🥺
        `);
        display.innerHTML = `
            <div style="animation: popIn 0.5s ease; color: #DDA0DD;">
                💔 เค้าเข้าใจแล้ว... ขอบคุณนะ 💔
            </div>
        `;
    }

    addPopInAnimation();
}

// Add pop-in animation style
function addPopInAnimation() {
    if (!document.getElementById('popInStyle')) {
        const style = document.createElement('style');
        style.id = 'popInStyle';
        style.textContent = `
            @keyframes popIn {
                0% { transform: scale(0); opacity: 0; }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create kiss particles
function createKissParticles() {
    const kisses = ['💋', '😘', '💕', '💖'];
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const kiss = document.createElement('div');
            kiss.textContent = kisses[Math.floor(Math.random() * kisses.length)];
            kiss.style.position = 'fixed';
            kiss.style.left = (Math.random() * 80 + 10) + '%';
            kiss.style.top = (Math.random() * 80 + 10) + '%';
            kiss.style.fontSize = '2rem';
            kiss.style.zIndex = '999';
            kiss.style.pointerEvents = 'none';
            kiss.style.animation = 'kissFloat 1.5s ease-out forwards';
            document.body.appendChild(kiss);

            setTimeout(() => kiss.remove(), 1500);
        }, i * 100);
    }

    if (!document.getElementById('kissFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'kissFloatStyle';
        style.textContent = `
            @keyframes kissFloat {
                0% { transform: scale(0) translateY(0); opacity: 1; }
                50% { transform: scale(1.5) translateY(-30px); opacity: 1; }
                100% { transform: scale(0.5) translateY(-80px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create heart burst effect
function createHeartBurst() {
    const hearts = ['💖', '💕', '💗', '💓', '💝', '🩷'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.zIndex = '999';
        heart.style.pointerEvents = 'none';

        const angle = (i / 20) * Math.PI * 2;
        const distance = Math.random() * 200 + 100;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;

        heart.style.animation = `heartBurst 1s ease-out forwards`;
        heart.style.setProperty('--endX', endX + 'px');
        heart.style.setProperty('--endY', endY + 'px');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }

    if (!document.getElementById('heartBurstStyle')) {
        const style = document.createElement('style');
        style.id = 'heartBurstStyle';
        style.textContent = `
            @keyframes heartBurst {
                0% { transform: translate(0, 0) scale(0); opacity: 1; }
                100% { 
                    transform: translate(var(--endX), var(--endY)) scale(1.5); 
                    opacity: 0; 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create heart rain
function createHeartRain() {
    const hearts = ['💖', '💕', '💗', '💓', '💝', '🩷', '❤️', '💘'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, i * 50);
    }
}

// ===== GIF Storage System =====

// บันทึก GIF ลง localStorage
function saveGifs() {
    const gallery = document.getElementById('gifGallery');
    const gifs = [];
    gallery.querySelectorAll('.gif-frame img').forEach(img => {
        gifs.push(img.src);
    });
    localStorage.setItem('savedGifs', JSON.stringify(gifs));
}

// โหลด GIF จาก localStorage
function loadGifs() {
    const savedGifs = localStorage.getItem('savedGifs');
    if (savedGifs) {
        const gifs = JSON.parse(savedGifs);
        gifs.forEach(url => {
            createGifElement(url, false);
        });
    }
}

// สร้าง GIF element
function createGifElement(url, save = true) {
    const gallery = document.getElementById('gifGallery');

    const item = document.createElement('div');
    item.className = 'gif-frame';
    item.style.position = 'relative';
    item.innerHTML = `
        <img src="${url}" alt="Custom GIF" class="gif-image" onerror="this.parentElement.remove(); saveGifs(); showPopup('ไม่สามารถโหลด GIF ได้ ลองใหม่นะคะ 💕');">
        <button class="remove-gif" onclick="removeGif(this)">×</button>
    `;

    gallery.appendChild(item);
    item.style.animation = 'popIn 0.3s ease';

    if (save) {
        saveGifs();
    }
}

// ลบ GIF และบันทึก
function removeGif(button) {
    button.parentElement.remove();
    saveGifs();
}

// Add custom GIF
function addCustomGif() {
    const input = document.getElementById('gifUrl');
    const url = input.value.trim();

    if (!url) {
        showPopup('กรุณาใส่ URL ของ GIF ด้วยนะคะ 🎀');
        return;
    }

    createGifElement(url, true);
    input.value = '';
}

// Show popup
function showPopup(message) {
    const overlay = document.getElementById('popupOverlay');
    const messageEl = document.getElementById('popupMessage');
    messageEl.innerHTML = message;
    overlay.classList.add('active');
}

// Close popup
function closePopup() {
    const overlay = document.getElementById('popupOverlay');
    overlay.classList.remove('active');
}

// Close popup when clicking outside
document.getElementById('popupOverlay').addEventListener('click', function (e) {
    if (e.target === this) {
        closePopup();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    createFloatingHearts();
    createSparkles();
    loadGifs(); // โหลด GIF ที่บันทึกไว้
    loadChoiceGifs(); // โหลด GIF ของตัวเลือก

    // Add entrance animations
    const card = document.querySelector('.apology-card');
    card.style.animation = 'slideUp 0.8s ease-out';

    if (!document.getElementById('slideUpStyle')) {
        const style = document.createElement('style');
        style.id = 'slideUpStyle';
        style.textContent = `
            @keyframes slideUp {
                0% { transform: translateY(50px); opacity: 0; }
                100% { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Auto-play music on first user interaction
    setupAutoPlayMusic();
});

// Keyboard shortcut for heart rain (Press 'h')
document.addEventListener('keydown', function (e) {
    if (e.key === 'h' || e.key === 'H') {
        createHeartRain();
    }
});

// Add cursor trail hearts
let lastMouseTime = 0;
document.addEventListener('mousemove', function (e) {
    const now = Date.now();
    if (now - lastMouseTime < 100) return; // Throttle
    lastMouseTime = now;

    if (Math.random() > 0.7) { // Only sometimes
        const trail = document.createElement('div');
        trail.textContent = ['💕', '✨', '🩷'][Math.floor(Math.random() * 3)];
        trail.style.position = 'fixed';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.fontSize = '15px';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '999';
        trail.style.animation = 'trailFade 1s ease-out forwards';
        document.body.appendChild(trail);

        setTimeout(() => trail.remove(), 1000);
    }

    if (!document.getElementById('trailStyle')) {
        const style = document.createElement('style');
        style.id = 'trailStyle';
        style.textContent = `
            @keyframes trailFade {
                0% { transform: scale(1); opacity: 1; }
                100% { transform: scale(0) translateY(-20px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
});

// ===== Music Control System =====
let isMusicPlaying = false;

function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');

    if (isMusicPlaying) {
        music.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'คลิกเพื่อเปิดเพลง';
        musicControl.classList.remove('playing');
        isMusicPlaying = false;
    } else {
        music.play().then(() => {
            musicIcon.textContent = '🔊';
            musicText.textContent = 'กำลังเล่นเพลง...';
            musicControl.classList.add('playing');
            isMusicPlaying = true;
        }).catch(error => {
            console.log('Cannot play music:', error);
            showPopup('ไม่สามารถเล่นเพลงได้ 🎵<br><br>กรุณาใส่ไฟล์ music.mp3 ในโฟลเดอร์เดียวกับ index.html');
        });
    }
}

// Set volume
function setVolume(value) {
    const music = document.getElementById('bgMusic');
    music.volume = value;
}

// Setup auto-play music on first user interaction
function setupAutoPlayMusic() {
    // ไม่ต้อง setup แล้ว เพราะใช้ enterSite() แทน
}

// เข้าเว็บไซต์และเล่นเพลง
function enterSite() {
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const music = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');

    // ซ่อน welcome screen
    welcomeOverlay.classList.add('hidden');

    // เล่นเพลง
    music.play().then(() => {
        musicIcon.textContent = '🔊';
        musicText.textContent = 'กำลังเล่นเพลง...';
        musicControl.classList.add('playing');
        isMusicPlaying = true;
    }).catch(error => {
        console.log('Cannot play music:', error);
    });

    // ซ่อน overlay หลังจาก animation เสร็จ
    setTimeout(() => {
        welcomeOverlay.style.display = 'none';
    }, 500);
}

