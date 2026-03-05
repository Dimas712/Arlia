const texts = [
    "Selamat ulang tahun buat kamu yang tetap awet muda🎉",
    "Semoga hari ini penuh dengan kejutan, bukan cuma dari tukang parkir pas bayar 😅",
    "Selalu menjadi anak yang shalehah ya...",
    "Sehat selalu, panjang umur, rejeki lancar",
    "Dan sukses selalu dimana pun berada",
    "Kata orang, umur itu cuma angka.",
    "Jadi jangan stres, asal kamu tetap bisa makan mie ayam! 🍜",
    "Btw, kamu tahu bedanya kamu sama mie ayam?",
    "Jangan lupa senyum ya, karena itu bikin orang sekitar bingung—kok bisa kamu sehappy ini? 🤣",
    "Maaf ya kalau telat ngucapin hehe, tapi yang penting kan niatnya! 🙈",
    "Sekali lagi, happy birthday!",
    "#Anomali💌"
];

const startBtn = document.getElementById('start-btn');
const loader = document.getElementById('loader');
const mainContent = document.getElementById('main-content');
const animatedText = document.getElementById('animated-text');
const decorations = document.getElementById('decorations');
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');

let currentTextIndex = 0;

startBtn.addEventListener('click', () => {
    loader.style.opacity = '0';

    // Play music when start button is clicked
    bgMusic.play().then(() => {
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🔊';
    }).catch(error => {
        console.log("Autoplay blocked or failed:", error);
    });

    setTimeout(() => {
        loader.classList.add('hidden');
        mainContent.classList.remove('hidden');
        startAnimation();
        startDecorations();
    }, 1000);
});

// Music Toggle Logic
musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🔊';
    } else {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🔇';
    }
});

function startAnimation() {
    displayNextText();
}

function displayNextText() {
    if (currentTextIndex < texts.length) {
        animatedText.textContent = texts[currentTextIndex];
        animatedText.classList.add('fade-in');

        setTimeout(() => {
            animatedText.classList.remove('fade-in');
            setTimeout(() => {
                currentTextIndex++;
                displayNextText();
            }, 2000); // Wait for fade out
        }, 5000); // Show text for 3 seconds
    }
}

function startDecorations() {
    setInterval(createDecoration, 500);
}

function createDecoration() {
    const isHeart = Math.random() > 0.5;
    const div = document.createElement('div');
    div.className = isHeart ? 'heart' : 'star';

    // Random position and size
    const left = Math.random() * 100;
    const size = Math.random() * 20 + 10;
    const duration = Math.random() * 3 + 4;

    div.innerHTML = isHeart ? '❤️' : '✨';
    div.style.left = left + 'vw';
    div.style.fontSize = size + 'px';
    div.style.animationDuration = duration + 's';
    div.style.color = isHeart ? '#ff8a80' : '#fff9c4';

    decorations.appendChild(div);

    // Remove after animation finishes
    setTimeout(() => {
        div.remove();
    }, duration * 1000);
}
