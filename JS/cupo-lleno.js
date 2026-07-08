// Cambia el boton "Inscribirme" por "Cupo lleno" en las tarjetas de curso
// que tengan el sello "sello-cupo lleno", tanto logueado como no logueado.
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".tarjeta-curso").forEach(tarjeta => {
        const sello = tarjeta.querySelector(".sello-cupo");
        const boton = tarjeta.querySelector(".boton-anotarse");

        if (!sello || !boton) return;
        if (!sello.classList.contains("lleno")) return;

        // Actualizar boton
        boton.textContent = "Cupo lleno";
        boton.disabled = true;
        boton.classList.add("btn-cupo-lleno");
        boton.style.cursor = "not-allowed";
        boton.style.opacity = "0.7";
        boton.style.pointerEvents = "none";

        // Si el boton esta envuelto en un <a>, evitar que se pueda navegar/abrir el modal
        const enlace = boton.closest("a");
        if (enlace) {
            enlace.style.pointerEvents = "none";
            enlace.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        }
    });
});
