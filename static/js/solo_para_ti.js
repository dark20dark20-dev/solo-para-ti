const rosa = document.getElementById("rosa");
const boton = document.getElementById("boton");
const cancion = document.getElementById("cancion");
const botonMusica = document.getElementById("boton-musica");
const iconoMusica = document.getElementById("icono-musica");
const textoMusica = document.getElementById("texto-musica");
const estadoMusica = document.getElementById("estado-musica");

boton.addEventListener("click", () => {
    rosa.currentTime = 0;
    rosa.play().catch(() => {});
});

botonMusica.addEventListener("click", async () => {
    if (cancion.paused) {
        try {
            if (cancion.currentTime === 0 || cancion.ended) {
                cancion.currentTime = 7;
            }

            await cancion.play();
            estadoMusica.textContent = "Reproduciendo para ti ♡";
        } catch (error) {
            estadoMusica.textContent =
                "No se pudo reproducir la canción.";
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
    estadoMusica.textContent =
        "Falta agregar la canción MP3 a la página.";
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        rosa.play().catch(() => {});
    }
});
