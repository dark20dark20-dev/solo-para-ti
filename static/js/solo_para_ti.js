const rosa = document.getElementById("rosa");
const boton = document.getElementById("boton");

boton.addEventListener("click", () => {
    rosa.currentTime = 0;
    rosa.play();
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        rosa.play().catch(() => {});
    }
});
