const rosa = document.getElementById("rosa");
const boton = document.getElementById("boton");
const cancion = document.getElementById("cancion");
const botonMusica = document.getElementById("boton-musica");
const iconoMusica = document.getElementById("icono-musica");
const textoMusica = document.getElementById("texto-musica");
const estadoMusica = document.getElementById("estado-musica");

let inicioPreparado = false;

function prepararCancion() {
    if (!inicioPreparado && cancion.readyState >= 1) {
        if (cancion.duration > 7) {
            cancion.currentTime = 7;
            inicioPreparado = true;
        }
    }
}

cancion.addEventListener("loadedmetadata", prepararCancion);

boton.addEventListener("click", () => {
    rosa.currentTime = 0;
    rosa.play().catch(() => {});
});

botonMusica.addEventListener("click", async () => {
    if (cancion.paused) {
        try {
            if (cancion.ended) {
                cancion.currentTime = 7;
            } else {
                prepararCancion();
            }

            await cancion.play();
            estadoMusica.textContent = "Reproduciendo para ti ♡";
        } catch (error) {
            estadoMusica.textContent =
                "No se pudo reproducir. Intenta nuevamente.";
        }
    } else {
        cancion.pause();
    }
});

cancion.addEventListener("play", () => {
    iconoMusica.textContent = "Ⅱ";
    textoMusica.textContent = "Pausar canción";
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
    estadoMusica.textContent = "No se pudo cargar la canción.";
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        rosa.play().catch(() => {});
    }
});

cancion.load();
