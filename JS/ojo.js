// 1. Agarramos los elementos de HTML que vamos a usar
const inputPassword = document.getElementById('password') || document.getElementById('password-reg');
const botonMostrar = document.getElementById('mostrar') || document.getElementById('password-reg');

// 2. Le decimos al botón que "escuche" cada vez que le hacemos clic
botonMostrar.addEventListener('click', function() {
    
    // 3. Si el tipo de input es "password" (está oculto con puntitos)
    if (inputPassword.type === 'password') {
        // Lo cambiamos a "text" para que se vea la contraseña
        inputPassword.type = 'text';
        // Opcional: cambiamos el icono para que se entienda que ahora está visible
        botonMostrar.textContent = '👁'; 
    } else {
        // Si no (es decir, ya estaba visible), lo volvemos a ocultar
        inputPassword.type = 'password';
        // Volvemos al icono original
        botonMostrar.textContent = '👁';
    }
    
});

// Código para el ojito de "Repetir Contraseña"
const inputConfirm = document.getElementById('password-confirm');
const botonMostrarConfirm = document.getElementById('mostrar-confirm');

if (botonMostrarConfirm && inputConfirm) {
    botonMostrarConfirm.addEventListener('click', function() {
        if (inputConfirm.type === 'password') {
            inputConfirm.type = 'text';
            botonMostrarConfirm.textContent = '👁'; 
        } else {
            inputConfirm.type = 'password';
            botonMostrarConfirm.textContent = '👁';
        }
    });
}