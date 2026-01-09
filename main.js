// main.js
// ==============================================
// Manipulación del DOM para la web del Hospital HAR Roquetas
// Alumna: María Victoria Romero Ruíz-Mateos – LMSGI – Curso 2025/26

window.addEventListener("DOMContentLoaded", function() {

    // =======================
    // Párrafo de bienvenida dinámico en azul
    // =======================
    const saludo = document.createElement("p");
    saludo.textContent = "¡Bienvenidos al Hospital de Alta Resolución Roquetas de Mar! Estamos para cuidar de tu salud con la mejor atención.";
    
    // Estilos del párrafo
    saludo.style.margin = "20px 100px";
    saludo.style.padding = "15px";
    saludo.style.backgroundColor = "#d9edf7"; // azul clarito
    saludo.style.borderRadius = "10px";
    saludo.style.textAlign = "center";
    saludo.style.fontSize = "18px";

    // Insertar después de la sección inicio
    const inicio = document.getElementById("inicio");
    inicio.parentNode.insertBefore(saludo, document.getElementById("servicios"));

    // =======================
    //  Cambiar título Horario y alternar colores
    // =======================
    const tituloHorario = document.querySelector("#horario h2");
    tituloHorario.textContent = "Horario de atención al público";

    const colorFondo = "#005f8f"; // azul
    const colorTexto = "#ffffff";  // blanco

    // Estilos iniciales para que se vean
    tituloHorario.style.setProperty("background-color", colorTexto, "important");
    tituloHorario.style.setProperty("color", colorFondo, "important");
    tituloHorario.style.padding = "10px";
    tituloHorario.style.borderRadius = "5px";
    tituloHorario.style.textAlign = "center";

    // Alternar colores cada 2 segundos para que no sea tan rápido si ponemos solo un segundo
    setInterval(() => {
        let bg = tituloHorario.style.backgroundColor;
        let color = tituloHorario.style.color;
        tituloHorario.style.setProperty("background-color", color, "important");
        tituloHorario.style.setProperty("color", bg, "important");
    }, 2000);

    // =======================
    // Eliminar último elemento de la lista de servicios al hacer click con el ratón
    // =======================
    const listaServicios = document.getElementById("lista-servicios");
    listaServicios.addEventListener("click", function() {
        if (listaServicios.lastElementChild) {
            listaServicios.removeChild(listaServicios.lastElementChild);
        }
    });

});
