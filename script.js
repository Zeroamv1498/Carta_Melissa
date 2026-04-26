// ===== script.js =====

document.addEventListener('DOMContentLoaded', () => {

    // ===== Elementos =====
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    const musicLabel = document.getElementById('musicLabel');
    const bgMusic = document.getElementById('bgMusic');
    const petalsContainer = document.getElementById('petalsContainer');

    // ===== Estado de música =====
    let isPlaying = false;

    // ===== Pétalos de cerezo =====
    const petalEmojis = ['🌸', '💮', '🩷', '🌺', '💜', '✨', '🦋'];
    const totalPetals = 18;

    function createPetal() {
        const petal = document.createElement('span');
        petal.classList.add('petal');
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 95 + '%';
        petal.style.fontSize = (Math.random() * 1.4 + 0.9) + 'rem';
        petal.style.animationDuration = (Math.random() * 7 + 8) + 's';
        petal.style.animationDelay = Math.random() * 5 + 's';
        petal.style.opacity = Math.random() * 0.5 + 0.35;
        petalsContainer.appendChild(petal);

        // Eliminar pétalo después de la animación para no acumular
        const duration = parseFloat(petal.style.animationDuration) + parseFloat(petal.style.animationDelay);
        setTimeout(() => {
            if (petal.parentNode) {
                petal.remove();
            }
        }, duration * 1000 + 500);
    }

    // Crear pétalos iniciales
    for (let i = 0; i < totalPetals; i++) {
        setTimeout(() => createPetal(), i * 350);
    }

    // Reponer pétalos periódicamente
    setInterval(() => {
        if (petalsContainer.children.length < 20) {
            createPetal();
        }
    }, 2000);

    // ===== Control de música =====
    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            musicIcon.className = 'bi bi-music-note-beamed';
            musicBtn.classList.remove('playing');
            musicLabel.textContent = '♪ Reproducir';
            musicLabel.classList.add('visible');
            setTimeout(() => musicLabel.classList.remove('visible'), 1800);
            isPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicIcon.className = 'bi bi-pause-fill';
                musicBtn.classList.add('playing');
                musicLabel.textContent = '♫ Sonando...';
                musicLabel.classList.add('visible');
                setTimeout(() => musicLabel.classList.remove('visible'), 1800);
                isPlaying = true;
            }).catch(err => {
                console.warn('El navegador bloqueó la reproducción automática. Toca de nuevo.', err);
                musicLabel.textContent = '⚠ Toca otra vez';
                musicLabel.classList.add('visible');
                setTimeout(() => musicLabel.classList.remove('visible'), 2000);
            });
        }
    }

    musicBtn.addEventListener('click', toggleMusic);

    // Mostrar label al pasar el mouse (escritorio)
    musicBtn.addEventListener('mouseenter', () => {
        musicLabel.textContent = isPlaying ? '♫ Sonando...' : '♪ Reproducir';
        musicLabel.classList.add('visible');
    });

    musicBtn.addEventListener('mouseleave', () => {
        musicLabel.classList.remove('visible');
    });

    // En móvil, mostrar label brevemente al cargar
    setTimeout(() => {
        musicLabel.classList.add('visible');
        setTimeout(() => musicLabel.classList.remove('visible'), 2500);
    }, 1500);

    // ===== Carrusel: inicialización manual (sin data-bs-ride) =====
    const carousel = document.getElementById('carouselMelissa');
    if (carousel) {
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 3500,
            ride: 'carousel',
            pause: false
        });

        carousel.addEventListener('mouseenter', () => {
            bsCarousel.pause();
        });

        carousel.addEventListener('mouseleave', () => {
            bsCarousel.cycle();
        });

        // En móvil, mantener el ciclo (no pausar al tocar)
        carousel.addEventListener('touchstart', () => {
            bsCarousel.cycle();
        }, { passive: true });
    }

    // ===== Pequeño easter egg: doble click en el título =====
    const letterTitle = document.querySelector('.letter-title');
    if (letterTitle) {
        letterTitle.addEventListener('dblclick', () => {
            // Lluvia extra de pétalos
            for (let i = 0; i < 12; i++) {
                setTimeout(() => createPetal(), i * 120);
            }
            // Brillo temporal
            letterTitle.style.transition = 'text-shadow 0.3s ease';
            letterTitle.style.textShadow = '0 0 30px rgba(180, 120, 220, 0.8), 0 0 60px rgba(200, 150, 230, 0.5)';
            setTimeout(() => {
                letterTitle.style.textShadow = 'none';
            }, 1200);
        });
    }

    console.log('💜 Carta lista para Melissa. ¡Que disfrutes los cerezos! 🌸');
});