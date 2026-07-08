// Script para manejar la autenticación al inscribirse en cursos
document.addEventListener("DOMContentLoaded", () => {
    const botonesInscribirse = document.querySelectorAll(".btn-inscribirse");
    const modal = document.getElementById("modalAutenticacion");
    const cerrarModal = document.querySelector(".modal-autenticacion-cerrar");

    // Verificar estado de cupos y desactivar botones si es necesario
    botonesInscribirse.forEach(boton => {
        const tarjeta = boton.closest(".tarjeta-curso");
        const sello = tarjeta.querySelector(".sello-cupo");
        
        if (sello && sello.classList.contains("lleno")) {
            // Desactivar botón
            boton.disabled = true;
            boton.classList.add("btn-cupo-lleno");
            boton.textContent = "Cupo lleno";
            boton.setAttribute("disabled", "disabled");
            boton.style.cursor = "not-allowed !important";
            boton.style.opacity = "0.7";
            boton.style.pointerEvents = "none";
            
            // Agregar tooltip o mensaje de estado
            agregarMensajeCupoLleno(tarjeta);
        }
    });

    // Abrir modal cuando se hace clic en un botón de inscribirse
    botonesInscribirse.forEach(boton => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();

            // Si el botón está desactivado, no hacer nada
            if (boton.disabled || boton.hasAttribute("disabled")) {
                return false;
            }

            // Verificar si hay sesión activa
            const sesionActiva = localStorage.getItem("sesionActiva");

            if (sesionActiva) {
                // Si hay sesión, permitir la inscripción
                const tarjeta = boton.closest(".tarjeta-curso");
                const nombroCurso = tarjeta.querySelector("h3").textContent;
                inscribirseEnCurso(nombroCurso);
            } else {
                // Si no hay sesión, mostrar el modal
                modal.classList.add("mostrar");
            }
        });

        // Bloquear clic adicional en botones desactivados con listener capture
        if (boton.disabled) {
            boton.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }, true);
        }
    });

    // Cerrar modal al hacer clic en la X
    cerrarModal.addEventListener("click", () => {
        modal.classList.remove("mostrar");
    });

    // Cerrar modal al hacer clic fuera del contenido
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("mostrar");
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("mostrar")) {
            modal.classList.remove("mostrar");
        }
    });
});

function agregarMensajeCupoLleno(tarjeta) {
    // Verificar si el mensaje ya existe
    if (tarjeta.querySelector(".mensaje-cupo-lleno")) {
        return;
    }

    const boton = tarjeta.querySelector(".btn-inscribirse");
    
    // Crear elemento de mensaje
    const mensaje = document.createElement("div");
    mensaje.className = "mensaje-cupo-lleno";
    mensaje.innerHTML = `
        <div class="icono-alerta">⚠️</div>
        <div class="texto-alerta">
            <strong>Cupo Completo</strong>
            <p>Este curso ha alcanzado su máxima capacidad. Intentalo en otro momento.</p>
        </div>
    `;
    
    // Insertar después del botón
    boton.insertAdjacentElement("afterend", mensaje);
}

function inscribirseEnCurso(nombreCurso) {
    // Aquí va la lógica para inscribirse en el curso
    // Por ahora, solo muestra un mensaje de confirmación
    alert(`¡Te inscribiste en ${nombreCurso}!`);
    
    // Opcional: Guardar la inscripción en localStorage
    let misCursos = JSON.parse(localStorage.getItem("misCursos")) || [];
    if (!misCursos.find(c => c.titulo === nombreCurso)) {
        misCursos.push({ titulo: nombreCurso });
        localStorage.setItem("misCursos", JSON.stringify(misCursos));
    }
}
