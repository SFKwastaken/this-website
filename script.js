document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const introBtn = document.getElementById('intro-btn');
    const introScreen = document.getElementById('intro-screen');
    const volumeWarning = document.getElementById('volume-warning');
    const happyVday = document.getElementById('happy-vday');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const heartContainer = document.getElementById('heart-container');
    const body = document.body;
    const sections = document.querySelectorAll('.content-section');

    // Intro Sequence
    introBtn.addEventListener('click', () => {
        // 1. Hide Intro Screen
        introScreen.style.display = 'none';

        // 2. Show Volume Warning
        volumeWarning.style.display = 'flex';
        setTimeout(() => {
            volumeWarning.classList.add('visible');
        }, 100);

        setTimeout(() => {
            // 3. Hide Volume Warning, Show Happy VDay
            volumeWarning.classList.remove('visible');
            setTimeout(() => { volumeWarning.style.display = 'none'; }, 1000);

            happyVday.style.display = 'flex';
            setTimeout(() => { happyVday.classList.add('visible'); }, 100);

            // 4. Play Music
            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Audio play failed:", e));

            setTimeout(() => {
                // 5. Hide Happy VDay, Show Main Content
                happyVday.classList.remove('visible');
                setTimeout(() => { happyVday.style.display = 'none'; }, 1000);

                mainContent.style.display = 'block';
                // Trigger reflow/animation
                setTimeout(() => {
                    sections[0].classList.add('visible');
                }, 100);
            }, 4000); // Wait 4 seconds for Happy Vday message
        }, 3500); // Be on volume warning for 3.5 seconds
    });

    // Floating Hearts Animation & Logic
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's';

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
    setInterval(createHeart, window.innerWidth < 768 ? 800 : 300);

    // Scroll Background Color Logic
    const observerOptions = {
        threshold: 0.1 // Logic: Trigger earlier on small screens where sections are taller
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class for animation
                entry.target.classList.add('visible');

                // Change background color
                const color = entry.target.getAttribute('data-color');
                if (color) {
                    body.style.background = color;
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
});
