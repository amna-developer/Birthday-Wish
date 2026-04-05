// Switch steps with animation
function nextStep(step) {
    document.querySelectorAll('.glass-card').forEach(card => card.classList.remove('active'));
    setTimeout(() => {
        document.getElementById(`step${step}`).classList.add('active');
    }, 100);
}

// Background Star Decoration
function createStars() {
    const container = document.getElementById('stars');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.position = 'absolute';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.width = '2px';
        star.style.height = '2px';
        star.style.background = 'white';
        star.style.opacity = Math.random();
        star.style.borderRadius = '50%';
        container.appendChild(star);
    }
}

// The "No" Button escape logic
const noBtn = document.getElementById('noBtn');

const moveNoBtn = () => {
    // Get screen dimensions minus button size
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

// Desktop Hover
noBtn.addEventListener('mouseenter', moveNoBtn);

// Mobile Touch (Instant move)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoBtn();
});

createStars();