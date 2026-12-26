const rosa = document.getElementById("rosa");
const boton = document.getElementById("boton");
const cancion = document.getElementById("cancion");
const botonMusica = document.getElementById("boton-musica");
const iconoMusica = document.getElementById("icono-musica");
const textoMusica = document.getElementById("texto-musica");
const estadoMusica = document.getElementById("estado-musica");

let inicioPreparado = false;

function prepararCancion() {
    if (
        !inicioPreparado &&
        cancion.readyState >= 1 &&
        cancion.duration > 7
    ) {
        cancion.currentTime = 7;
        inicioPreparado = true;
    }
}

cancion.addEventListener("loadedmetadata", prepararCancion);

boton.addEventListener("click", () => {
    if (rosa) {
        rosa.currentTime = 0;
        rosa.play().catch(() => {});
    }
});

botonMusica.addEventListener("click", () => {
    if (cancion.paused) {
        if (cancion.ended) {
            cancion.currentTime = 7;
            inicioPreparado = true;
        } else {
            prepararCancion();
        }

        const reproduccion = cancion.play();

        if (reproduccion !== undefined) {
            reproduccion
                .then(() => {
                    estadoMusica.textContent = "Reproduciendo para ti ♡";
                })
                .catch((error) => {
                    console.error("Error al reproducir:", error);
                    estadoMusica.textContent =
                        "No se pudo reproducir. Toca nuevamente.";
                });
        }
    } else {
        cancion.pause();
    }
});

cancion.addEventListener("play", () => {
    iconoMusica.textContent = "Ⅱ";
    textoMusica.textContent = "Pausar canción";
    estadoMusica.textContent = "Reproduciendo para ti ♡";
});

cancion.addEventListener("pause", () => {
    iconoMusica.textContent = "▶";
    textoMusica.textContent = "Reproducir canción";
});

cancion.addEventListener("ended", () => {
    iconoMusica.textContent = "▶";
    textoMusica.textContent = "Reproducir canción";
    estadoMusica.textContent = "Una melodía dedicada a ti ♡";
});

cancion.addEventListener("error", () => {
    console.error("Error de audio:", cancion.error);
    estadoMusica.textContent = "No se pudo cargar la canción.";
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden && rosa) {
        rosa.play().catch(() => {});
    }
});
