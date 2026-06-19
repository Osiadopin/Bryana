// Función para simular una interacción dinámica con las tarjetas
function mostrarInfo(categoria) {
    // Creamos un mensaje personalizado según la tarjeta clickeada
    const mensaje = `¡Excelente elección! Pronto tendremos disponibles los mejores modelos de la categoría: ${categoria.toUpperCase()}. \n\n¿Deseas agendar una prueba de manejo?`;
    
    // Mostramos una alerta interactiva en el navegador
    alert(mensaje);
}