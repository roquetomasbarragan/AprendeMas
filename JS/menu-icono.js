document.addEventListener('DOMContentLoaded', () => {
    const btnPerfil = document.getElementById('btn-perfil');
    const dropdown = document.getElementById('dropdown-perfil');
    const btnCerrarSesion = document.getElementById('link-cerrar-sesion');

    // Desplegar menú
    btnPerfil.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('mostrar');
    });

    // Cerrar sesión
    btnCerrarSesion.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('sesionActiva');
        window.location.href = '../index.html';
    });

    // Cerrar si haces clic afuera
    window.addEventListener('click', (e) => {
        if (!btnPerfil.contains(e.target)) {
            dropdown.classList.remove('mostrar');
        }
    });
});