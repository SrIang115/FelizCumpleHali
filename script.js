document.addEventListener("DOMContentLoaded", () => {

    const letterContainer = document.getElementById("letter-container");
    const popcapModal = document.getElementById("popcap-modal");
    const closeBtn = document.getElementById("close-btn");

    const bgMusic = document.getElementById("bgMusic");
    const paperSound = document.getElementById("paperSound");
    const clickSound = document.getElementById("clickSound");
    const closeSound = document.getElementById("closeSound");

    const startScreen = document.getElementById("start-screen");
    const startBtn = document.getElementById("start-btn");

    const endingScreen = document.getElementById("ending-screen");

    let musicStarted = false;

    // ==========================
    // BOTÓN DE INICIO
    // ==========================

    if (startBtn && startScreen) {

        startBtn.addEventListener("click", () => {

            if (!musicStarted) {
                bgMusic.volume = 0.18;
                bgMusic.play();
                musicStarted = true;
            }

            startScreen.classList.add("hidden");

            setTimeout(() => {
                letterContainer.classList.add("caerCarta");
            }, 1200);

        });

    }

    // ==========================
    // ABRIR CARTA
    // ==========================

    if (letterContainer && popcapModal) {

        letterContainer.addEventListener("click", () => {

            clickSound.currentTime = 0;
            clickSound.play();

            paperSound.currentTime = 0;
            paperSound.play();

            popcapModal.classList.remove("hidden");

        });

    }

    // ==========================
    // CERRAR CARTA
    // ==========================

    if (closeBtn && popcapModal) {

        closeBtn.addEventListener("click", () => {

            closeSound.currentTime = 0;
            closeSound.play();

            popcapModal.classList.add("hidden");

            // Mostrar pantalla final
           endingScreen.classList.remove("hidden");

setTimeout(() => {

    endingScreen.style.opacity = "1";

}, 20);

            // Bajar poco a poco la música
            let fade = setInterval(() => {

                if (bgMusic.volume > 0.02) {

                    bgMusic.volume -= 0.02;

                } else {

                    bgMusic.pause();
                    clearInterval(fade);

                }

            }, 100);

            // Abrir video después de 3 segundos
            setTimeout(() => {

                window.location.href = "https://www.youtube.com/watch?v=5QNXO5MGBEA";

            }, 3000);

        });

    }

});