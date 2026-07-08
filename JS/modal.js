document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modal-curso");
    if (!modal) return;

    const btnCerrar = document.querySelector(".cerrar-modal");
    const botonesInscribir = document.querySelectorAll(".abrir-modal-curso");

    const modalTitulo = document.getElementById("modal-titulo");
    const modalCategoria = document.getElementById("modal-categoria");
    const modalSede = document.getElementById("modal-sede");
    const modalHorario = document.getElementById("modal-horario");
    const modalDuracion = document.getElementById("modal-duracion");
    const modalDescripcion = document.getElementById("modal-descripcion");
    const btnConfirmar = document.getElementById("btn-confirmar-inscripcion");

    let cursoSeleccionadoTemporal = null;

    // ==========================================
    // "BASE DE DATOS" DE DESCRIPCIONES LARGAS
    // ==========================================
    const textosExtendidos = {
        "Diseño Web Inicial": "Este curso es tu puerta de entrada al mundo de la tecnología. Vas a aprender a estructurar sitios desde cero con HTML (el esqueleto de la web) y a darles vida, color y diseño con CSS. Veremos cómo maquetar componentes, adaptar las páginas a celulares y manejar buenas prácticas de desarrollo para que puedas armar tu propio portfolio.",
        
        "Acompañante Terapéutico": "Formación integral para el abordaje y acompañamiento de personas en situaciones de vulnerabilidad, tratamiento o procesos de rehabilitación. Aprenderás herramientas prácticas de contención emocional, ética profesional y estrategias de integración social, preparándote para ejercer un rol profesional fundamental de apoyo en el equipo de salud.",
        
        "Inglés para Principiantes": "Empezá a comunicarte desde el primer día de clases. Nos enfocaremos en perder el miedo a hablar, dominar la gramática práctica, el uso correcto de preposiciones de lugar y tiempo, y la conjugación de verbos en presente simple. Ideal para mejorar tu perfil laboral.",
        
        "Taller de Redacción": "Mejorá tu capacidad de comunicación escrita. En este taller aprenderás a estructurar textos, redactar informes claros, aplicar reglas de ortografía y puntuación, y analizar diferentes tipos de lectura para mejorar tu capacidad argumentativa y expresiva.",
        
        "Electricidad Básica": "Aprendé los principios fundamentales de la electricidad domiciliaria. Veremos desde el uso seguro de herramientas y materiales, hasta el armado de tableros, identificación de circuitos y reparaciones frecuentes en el hogar bajo estrictas normas de seguridad eléctrica.",
        
        "Reparación de Celulares": "Curso orientado a la salida laboral rápida. Aprenderás a diagnosticar fallas comunes en dispositivos móviles, realizar cambios de módulos de pantalla, baterías y conectores de carga, además de software básico para resolver problemas de configuración.",
        
        "Costura y Confección": "Desde el conocimiento de la máquina de coser hasta la creación de prendas propias. Aprenderás a tomar medidas, realizar patrones o moldes básicos, cortar telas y confeccionar arreglos de indumentaria con técnicas profesionales.",
        
        "Panadería y Pastelería": "Descubrí el arte de la panificación desde tu propia cocina. Abordaremos técnicas de amasado, levado y horneado, además de los secretos de la pastelería clásica: cremas, masas y decoraciones para emprendimientos gastronómicos.",
        
        "Peluquería Inicial": "Un curso práctico para aprender los fundamentos de la estética capilar. Veremos técnicas básicas de corte, colorimetría, tratamientos de hidratación y cuidado del cabello, con el objetivo de que puedas iniciar tu propio servicio de peluquería en tu barrio.",
        
        "Marketing para Emprendedores": "No basta con tener un buen producto, hay que saber venderlo. Aprenderás a crear tu identidad de marca, cómo posicionar tus servicios en redes sociales, gestionar publicidad digital básica y atender clientes de manera efectiva usando tu celular.",
        
        "Carpintería Básica": "Introducción al trabajo con madera. Aprenderás a utilizar herramientas manuales de forma segura, técnicas de medición, cortes precisos y ensambles. El curso incluye el proyecto de construcción de un mueble pequeño para tu hogar.",
        
        "Plomería y Sanitarios": "Aprendé a mantener y reparar las instalaciones de agua y desagües en viviendas. Veremos cómo detectar fugas, realizar cambios de grifería, reparar cañerías y mantener en funcionamiento los sistemas sanitarios básicos. Un oficio técnico de alta demanda."
    };

    // 1. Abrir modal y llenarlo
    botonesInscribir.forEach(enlace => {
        enlace.addEventListener("click", (e) => {
            e.preventDefault(); 

            const tarjeta = e.target.closest(".tarjeta-curso");
            const titulo = tarjeta.querySelector("h3").textContent;
            const categoria = tarjeta.querySelector(".etiqueta-categoria").textContent;
            const descripcionCorta = tarjeta.querySelector(".descripcion-curso").textContent;
            
            const spansMeta = tarjeta.querySelectorAll(".meta-curso span");
            const sede = spansMeta[0].textContent;
            const horario = spansMeta[1].textContent;
            const textoDuracion = tarjeta.querySelector(".detalles-curso li").textContent;
            const duracion = textoDuracion.replace("Duración:", "").trim();

            // MÁGIA: Buscamos si existe un texto largo para este curso. Si no existe, usamos el corto.
            const descripcionFinal = textosExtendidos[titulo] || descripcionCorta;

            // Rellenamos el modal
            modalTitulo.textContent = titulo;
            modalCategoria.textContent = categoria;
            modalDescripcion.textContent = descripcionFinal;
            modalSede.textContent = sede;
            modalHorario.textContent = horario;
            modalDuracion.textContent = duracion;

            cursoSeleccionadoTemporal = {
                titulo: titulo,
                categoria: categoria,
                sede: sede,
                horario: horario,
                duracion: duracion
            };

            modal.style.display = "block";
        });
    });

    // 2. Cerrar el modal (con la X o clickeando afuera)
    btnCerrar.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    // 3. Acción al confirmar
   btnConfirmar.addEventListener("click", () => {
        // 1. Obtener la lista de cursos guardados (o crear un array vacío si no hay nada)
        let misCursos = JSON.parse(localStorage.getItem('misCursos')) || [];
        
        // 2. Verificar si ya está inscripto para no duplicar
        const yaInscripto = misCursos.some(c => c.titulo === cursoSeleccionadoTemporal.titulo);
        
        if (!yaInscripto) {
            misCursos.push(cursoSeleccionadoTemporal);
            localStorage.setItem('misCursos', JSON.stringify(misCursos));
            alert("¡Inscripción confirmada! Ya podés verlo en tu perfil.");
        } else {
            alert("Ya estás inscripto en este curso.");
        }
        
        modal.style.display = "none";
    });
});