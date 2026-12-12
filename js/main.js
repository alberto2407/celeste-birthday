import confetti from 'canvas-confetti';

document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('intro-text');
    const nextBtn = document.getElementById('btn-next');
    const introMessage = "Hoy es un día muy especial...\n\nQuería prepararte algo pero algo diferente por tu cumpleaños. \nSe que no nos conocemos mucho pero queria desearte feliz cumpelaños y quizas no haya un regalo fisico pero por medio de la tecnologia te hago un obsequio digital que espero te guste. \nAlgo pequeño para ti ✨";

    let i = 0;
    function typeWriter() {
        if (i < introMessage.length) {
            if (introMessage.charAt(i) === '\n') {
                textElement.innerHTML += '<br>';
                i++;
                setTimeout(typeWriter, 500);
            } else {
                textElement.innerHTML += introMessage.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        } else {
            nextBtn.classList.add('show');
        }
    }
    setTimeout(typeWriter, 500);

    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const lightGlow = document.getElementById('light-glow');
    const cakeWrapper = document.getElementById('cake-wrapper');
    const birthdayText = document.getElementById('birthday-text');
    const bgMusic = document.getElementById('bg-music');

    const confettiBtn = document.getElementById('confetti-btn');
    const btnToLetter = document.getElementById('btn-to-letter');
    const screen3 = document.getElementById('screen-3');
    const letterContainer = document.getElementById('letter-container');
    const letterContent = document.getElementById('letter-content');
    const letterButtons = document.getElementById('letter-buttons');
    const btnRestart = document.getElementById('btn-restart');
    const btnBackToCake = document.getElementById('btn-back-to-cake');

    // Variables para pantallas 4 y 5
    const screen4 = document.getElementById('screen-4');
    const cutCakeContainer = document.getElementById('cut-cake-container');
    const btnWholeCake = document.getElementById('btn-whole-cake');
    const sliceSvg = document.getElementById('slice-svg');
    const screen5 = document.getElementById('screen-5');
    const photoContainer = document.getElementById('photo-container');
    const btnRestartFinal = document.getElementById('btn-restart-final');
    const flashOverlay = document.getElementById('flash-overlay');

    nextBtn.addEventListener('click', () => {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(error => console.log("Audio bloqueado:", error));

        screen1.classList.remove('active');
        setTimeout(() => {
            screen2.classList.add('active');
            setTimeout(() => { lightGlow.classList.add('active'); }, 1500);
            setTimeout(() => { cakeWrapper.classList.add('active'); }, 3500);
            setTimeout(() => { birthdayText.classList.add('active'); }, 5500);
        }, 1000);
    });

    confettiBtn.addEventListener('click', () => {
        confetti({
            particleCount: 200, spread: 90, origin: { y: 0.6 },
            colors: ['#f472b6', '#be185d', '#fff', '#ffb347']
        });
        confettiBtn.textContent = '¡Felicidades! 🎈';
        confettiBtn.disabled = true;
        btnToLetter.style.display = 'block';
        setTimeout(() => { btnToLetter.classList.add('show'); }, 100);
        setTimeout(() => { confettiBtn.textContent = '¡Sorpresa!'; confettiBtn.disabled = false; }, 3000);
    });

    btnToLetter.addEventListener('click', () => {
        screen2.classList.remove('active');
        setTimeout(() => {
            screen3.classList.add('active');
            setTimeout(() => {
                letterContainer.classList.add('active');
                letterContent.style.display = 'block';
                letterButtons.style.display = 'flex';
                btnRestart.classList.add('show');
                btnBackToCake.classList.add('show');
            }, 500);
        }, 1000);
    });

    btnRestart.addEventListener('click', () => {
        bgMusic.pause(); bgMusic.currentTime = 0; window.location.reload();
    });

    btnBackToCake.addEventListener('click', () => {
        letterContent.classList.add('closing');
        setTimeout(() => {
            screen3.classList.remove('active');
            letterContainer.classList.remove('active');
            letterContent.style.display = 'none';
            letterContent.classList.remove('closing');
            letterButtons.style.display = 'none';
            btnBackToCake.classList.remove('show');
            btnRestart.classList.remove('show');
            setTimeout(() => {
                screen2.classList.add('active');
                confettiBtn.disabled = false;
                confettiBtn.textContent = '¡Sorpresa!';
                btnToLetter.style.display = 'none';
                btnToLetter.classList.remove('show');
            }, 500);
        }, 800);
    });

    // Lógica del pastel y el trozo
    cakeWrapper.style.cursor = 'pointer';
    cakeWrapper.title = "¡Haz clic para cortar un trozo!";
    cakeWrapper.addEventListener('click', () => {
        flashOverlay.classList.add('flash');
        setTimeout(() => { flashOverlay.classList.remove('flash'); }, 150);

        screen2.classList.remove('active');
        setTimeout(() => {
            screen4.classList.add('active');
            setTimeout(() => {
                cutCakeContainer.classList.add('active');
                btnWholeCake.classList.add('show');
            }, 100);
        }, 500);
    });

    function showFinalPhoto() {
        sliceSvg.style.transition = 'all 0.6s ease';
        sliceSvg.style.transform = 'scale(0) rotate(90deg)';
        sliceSvg.style.opacity = '0';

        setTimeout(() => {
            screen4.classList.remove('active');
            cutCakeContainer.classList.remove('active');
            btnWholeCake.classList.remove('show');
            setTimeout(() => {
                screen5.classList.add('active');
                setTimeout(() => {
                    photoContainer.classList.add('active');
                    btnRestartFinal.classList.add('show');
                    startHeartRain();
                }, 100);
            }, 500);
        }, 600);
    }

    sliceSvg.addEventListener('click', showFinalPhoto);
    btnWholeCake.addEventListener('click', showFinalPhoto);

    let heartInterval;
    function startHeartRain() {
        const heartsContainer = document.getElementById('hearts-container');
        heartInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '💖';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            heartsContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 5000);
        }, 300);
    }

    btnRestartFinal.addEventListener('click', () => {
        clearInterval(heartInterval);
        bgMusic.pause(); bgMusic.currentTime = 0;
        window.location.href = window.location.href;
    });

    // Pausar audio al salir
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            bgMusic.pause();
        } else {
            if (bgMusic.currentTime > 0) {
                bgMusic.play().catch(e => console.log("Audio bloqueado al regresar:", e));
            }
        }
    });

    // --- Vela Secreta ---
    const secretCandle = document.getElementById('secret-candle');
    if (secretCandle) {
        secretCandle.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita que el clic active el corte del pastel
            alert("Shhh... Me alegra mucho que hayas hecho clic aquí. Solo quería decirte que tienes una sonrisa muy bonita. Sigue soplando las velas. ✨");
        });
    }

    // --- 11. El Botón Secreto Final (La pregunta) ---
    const btnSecretFinal = document.getElementById('btn-secret-final');
    if (btnSecretFinal) {
        // Hacemos que el botón aparezca después de 6 segundos de estar en la foto
        setTimeout(() => {
            btnSecretFinal.style.display = 'block';
        }, 6000);

        btnSecretFinal.addEventListener('click', () => {
            btnSecretFinal.style.display = 'none'; // Ocultamos el botón

            // Creamos el mensaje secreto
            const secretMsg = document.createElement('p');
            secretMsg.innerHTML = "Gracias por llegar hasta aquí. Solo quería decirte que me caes muy bien y que me encantaría conocerte un poco más. Si algún día quieres hablar, aquí estoy";

            // Estilos del mensaje (color rosa y animación)
            secretMsg.style.color = "#f472b6";
            secretMsg.style.marginTop = "20px";
            secretMsg.style.fontStyle = "italic";
            secretMsg.style.fontSize = "1.1rem";
            secretMsg.style.animation = "slideUp 1s ease forwards";

            // Lo insertamos en la pantalla de la foto
            btnSecretFinal.parentNode.appendChild(secretMsg);
        });
    }
});