// 1. Declaramos la variable AFUERA para que todas las funciones la vean
let misCursos = JSON.parse(localStorage.getItem('misCursos')) || [];

document.addEventListener("DOMContentLoaded", () => {
    const contenedorMisCursos = document.getElementById("contenedor-mis-cursos");
    if (!contenedorMisCursos) return;

    if (misCursos.length === 0) {
        contenedorMisCursos.innerHTML = "<p>Aún no te inscribiste en ningún curso.</p>";
        return;
    }

    contenedorMisCursos.innerHTML = "";

    // 2. Usamos el 'index' para identificar cada curso
    misCursos.forEach((curso, index) => {
        const divCurso = document.createElement("div");
        divCurso.className = "tarjeta-mis-cursos";
        divCurso.innerHTML = `
            <h3>${curso.titulo}</h3>
            <p><strong>Sede:</strong> ${curso.sede}</p>
            <p><strong>Horario:</strong> ${curso.horario}</p>
            <button class="boton-cancelar" onclick="cancelarInscripcion(${index})">Cancelar Inscripción</button>
        `;
        contenedorMisCursos.appendChild(divCurso);
    });
});

// 3. Esta función ahora sí puede acceder a la variable 'misCursos' global
function cancelarInscripcion(index) {
    if (confirm("¿Estás seguro de que deseas cancelar tu inscripción a este curso?")) {
        misCursos.splice(index, 1);
        localStorage.setItem('misCursos', JSON.stringify(misCursos));
        location.reload();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const btnLogoutNav = document.getElementById("btn-logout-nav");

    if (btnLogoutNav) {
        btnLogoutNav.addEventListener("click", (e) => {
            e.preventDefault();
            if (confirm("¿Estás seguro que quieres cerrar sesión?")) {
                localStorage.removeItem('sesionActiva');
                window.location.href = '../index.html'; // Tu página pública
            }
        });
    }
});