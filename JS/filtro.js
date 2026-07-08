document.addEventListener("DOMContentLoaded", () => {
    // 1. SELECCIONAMOS TODOS LOS ELEMENTOS
    const inputTexto = document.getElementById('filtro-texto');
    const selectCategoria = document.getElementById('filtro-categoria');
    const selectDia = document.getElementById('filtro-dia');
    const selectZona = document.getElementById('filtro-zona');
    const selectOrden = document.getElementById('filtro-orden');
    const btnLimpiar = document.getElementById('limpiar-filtros');
    
    const contenedorGrilla = document.querySelector('.grilla-cursos');
    const seccionResultados = document.getElementById('resultados-busqueda'); 

    if (!contenedorGrilla) return;

    let tarjetas = Array.from(document.querySelectorAll('.tarjeta-curso'));
    const ordenOriginal = [...tarjetas];

    // 2. DICCIONARIOS DE DATOS
    const barriosPorZona = {
        'norte': ['villa urquiza'],
        'sur': ['barracas', 'nueva pompeya'],
        'centro': ['caballito', 'flores', 'once', 'almagro', 'constitucion', 'boedo', 'parque patricios'],
        'oeste': ['liniers', 'mataderos']
    };

    const diasAbreviados = {
        'lunes': 'lun',
        'martes': 'mar',
        'miercoles': 'mie',
        'jueves': 'jue',
        'viernes': 'vie',
        'sabados': 'sab'
    };

    // 3. LA FUNCIÓN PRINCIPAL
    function filtrarYOrdenarTarjetas() {
        if (!inputTexto) return;

        let textoBuscado = inputTexto.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const categoriaBuscada = selectCategoria.value;
        const diaBuscado = selectDia.value;
        const zonaBuscada = selectZona.value;
        const ordenBuscado = selectOrden.value;

        // --- PASO A: FILTRADO ---
        tarjetas.forEach(tarjeta => {
            let titulo = tarjeta.querySelector('h3').textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            let catTarjeta = tarjeta.querySelector('.etiqueta-categoria').textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(" ", "-");
            
            const spansMeta = tarjeta.querySelectorAll('.meta-curso span');
            let barrioTarjeta = spansMeta[0].textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); 
            let horarioTarjeta = spansMeta[1].textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); 

            let mostrarTexto = textoBuscado.length < 3 || titulo.includes(textoBuscado);
            let mostrarCategoria = categoriaBuscada === 'todas' || catTarjeta === categoriaBuscada;
            
            let mostrarDia = true;
            if (diaBuscado !== 'todos') {
                mostrarDia = horarioTarjeta.includes(diasAbreviados[diaBuscado]);
            }

            let mostrarZona = true;
            if (zonaBuscada !== 'todas') {
                mostrarZona = barriosPorZona[zonaBuscada].some(barrio => barrioTarjeta.includes(barrio));
            }

            if (mostrarTexto && mostrarCategoria && mostrarDia && mostrarZona) {
                tarjeta.style.display = 'block';
            } else {
                tarjeta.style.display = 'none';
            }
        });

        // --- PASO B: ORDENAMIENTO ---
        let tarjetasVisibles = tarjetas.filter(t => t.style.display === 'block');
        let tarjetasOcultas = tarjetas.filter(t => t.style.display === 'none');

        if (ordenBuscado === 'alfabetico') {
            tarjetasVisibles.sort((a, b) => {
                let tituloA = a.querySelector('h3').textContent.toLowerCase();
                let tituloB = b.querySelector('h3').textContent.toLowerCase();
                return tituloA.localeCompare(tituloB);
            });
        } else if (ordenBuscado === 'popular') {
            const pesoPopularidad = (tarjeta) => {
                let sello = tarjeta.querySelector('.sello-cupo').textContent.toLowerCase();
                if (sello.includes('lleno')) return 1;
                if (sello.includes('ultimos')) return 2;
                return 3;
            };
            tarjetasVisibles.sort((a, b) => pesoPopularidad(a) - pesoPopularidad(b));
        } else {
            tarjetasVisibles.sort((a, b) => ordenOriginal.indexOf(a) - ordenOriginal.indexOf(b));
        }

        contenedorGrilla.innerHTML = '';
        tarjetasVisibles.forEach(t => contenedorGrilla.appendChild(t));
        tarjetasOcultas.forEach(t => contenedorGrilla.appendChild(t)); 
    }

    // 4. ESCUCHADORES DE EVENTOS
    const controles = [inputTexto, selectCategoria, selectDia, selectZona, selectOrden];
    controles.forEach(control => {
        if(control) {
            // Evaluamos si es el input de texto o los menús desplegables
            control.addEventListener(control === inputTexto ? 'input' : 'change', () => {
                
                // EL CAMBIO CLAVE: Al tocar CUALQUIER filtro, mostramos la grilla y la dejamos visible
                if (seccionResultados) seccionResultados.style.display = 'block';
                
                filtrarYOrdenarTarjetas();
            });
        }
    });

    // Acción del botón limpiar
    if(btnLimpiar) {
        btnLimpiar.addEventListener('click', () => {
            inputTexto.value = '';
            selectCategoria.value = 'todas';
            selectDia.value = 'todos';
            selectZona.value = 'todas';
            selectOrden.value = 'relevancia';
            
            // Solo escondemos la grilla de los index cuando aprietan "Limpiar"
            if (seccionResultados) seccionResultados.style.display = 'none';
            
            filtrarYOrdenarTarjetas();
        });
    }

    // Ejecutamos una vez al cargar
    filtrarYOrdenarTarjetas();
});