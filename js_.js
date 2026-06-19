/**
 * ============================================
 * SCRIPT PRINCIPAL - REVOCARS
 * Interactividad y dinamismo del sitio web
 * ============================================
 */

// ============================================
// FUNCIÓN PRINCIPAL: MOSTRAR INFORMACIÓN
// ============================================
/**
 * Muestra información personalizada al hacer clic en una tarjeta
 * @param {string} categoria - Categoría de automóviles seleccionada
 */
function mostrarInfo(categoria) {
    // Objeto con información detallada de cada categoría
    const informacion = {
        'Eléctricos': {
            descripcion: 'Tecnología de vanguardia con cero emisiones. Perfectos para el futuro sustentable.',
            caracteristicas: [
                '⚡ Batería de larga duración',
                '🔌 Carga rápida en 30 minutos',
                '🌍 Cero emisiones de carbono',
                '🔇 Funcionamiento silencioso'
            ],
            precio: 'Desde $450,000 MXN'
        },
        'Híbridos': {
            descripcion: 'El balance perfecto entre eficiencia y desempeño. Lo mejor de dos mundos.',
            caracteristicas: [
                '⚙️ Motor híbrido inteligente',
                '💰 Ahorro de combustible 40%',
                '🚗 Rendimiento excepcional',
                '🔋 Batería regenerativa'
            ],
            precio: 'Desde $380,000 MXN'
        },
        'Sedanes y Compactos': {
            descripcion: 'Diseño elegante con máxima comodidad. Ideales para tu día a día.',
            caracteristicas: [
                '🪑 Interior de lujo',
                '📱 Sistema de infotainment avanzado',
                '🛡️ 6 airbags de serie',
                '⭐ Calificación de seguridad: 5 estrellas'
            ],
            precio: 'Desde $250,000 MXN'
        },
        'Camionetas SUV': {
            descripcion: 'Espacio, potencia y seguridad en un solo vehículo. Aventura garantizada.',
            caracteristicas: [
                '🏔️ Tracción 4x4 avanzada',
                '👨‍👩‍👧‍👦 Capacidad para 7 pasajeros',
                '💪 Motor V6 turbo',
                '🎯 Sistema de navegación 360°'
            ],
            precio: 'Desde $550,000 MXN'
        }
    };

    // Obtener información de la categoría seleccionada
    const cat = informacion[categoria] || informacion['Eléctricos'];

    // Construir mensaje dinámico
    const caracteristicasTexto = cat.caracteristicas.join('\n');
    const mensaje = `
╔════════════════════════════════════════╗
║        ${categoria.toUpperCase()}       
╚════════════════════════════════════════╝

📝 ${cat.descripcion}

✨ CARACTERÍSTICAS PRINCIPALES:
${caracteristicasTexto}

💲 ${cat.precio}

¿Deseas agendar una prueba de manejo exclusiva?`;

    // Mostrar alerta con estilo personalizado
    mostrarAlertaDinamica(mensaje, categoria);
}

// ============================================
// FUNCIÓN: ALERTA PERSONALIZADA
// ============================================
/**
 * Muestra una alerta personalizada con diseño mejorado
 * @param {string} mensaje - Texto del mensaje
 * @param {string} categoria - Categoría para aplicar estilos
 */
function mostrarAlertaDinamica(mensaje, categoria) {
    // Crear elemento modal
    const modal = document.createElement('div');
    modal.className = 'modal-personalizado';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;

    // Crear contenedor de contenido
    const contenido = document.createElement('div');
    contenido.style.cssText = `
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        color: #f4f6f9;
        padding: 40px;
        border-radius: 12px;
        max-width: 500px;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        animation: slideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        border-left: 5px solid #e94560;
    `;

    // Agregar contenido de texto
    contenido.innerHTML = `
        <div style="white-space: pre-wrap; font-family: 'Courier New', monospace; font-size: 0.95rem; line-height: 1.6; color: #d0d0d0;">
            ${mensaje}
        </div>
        <div style="margin-top: 25px; display: flex; gap: 15px;">
            <button id="btn-agendar" style="flex: 1; padding: 12px; background: linear-gradient(135deg, #e94560, #ff6b7a); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: all 0.3s; font-size: 1rem;">
                ✓ AGENDAR AHORA
            </button>
            <button id="btn-cerrar" style="flex: 1; padding: 12px; background-color: #555; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: all 0.3s; font-size: 1rem;">
                ✕ CERRAR
            </button>
        </div>
    `;

    modal.appendChild(contenido);
    document.body.appendChild(modal);

    // Event listeners para botones
    document.getElementById('btn-cerrar').addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease-in';
        setTimeout(() => modal.remove(), 300);
    });

    document.getElementById('btn-agendar').addEventListener('click', () => {
        mostrarFormularioAgenda(categoria);
        modal.style.animation = 'fadeOut 0.3s ease-in';
        setTimeout(() => modal.remove(), 300);
    });

    // Cerrar modal al hacer clic fuera del contenido
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease-in';
            setTimeout(() => modal.remove(), 300);
        }
    });

    // Animar entrada
    agregarAnimaciones();
}

// ============================================
// FUNCIÓN: FORMULARIO DE AGENDAMIENTO
// ============================================
/**
 * Muestra un formulario para agendar prueba de manejo
 * @param {string} categoria - Categoría seleccionada
 */
function mostrarFormularioAgenda(categoria) {
    const modal = document.createElement('div');
    modal.className = 'modal-agenda';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;

    const formulario = document.createElement('div');
    formulario.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 12px;
        max-width: 450px;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        animation: slideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    `;

    formulario.innerHTML = `
        <h2 style="color: #1a1a2e; margin-bottom: 25px; text-align: center; font-size: 1.8rem;">
            Agenda tu Prueba de Manejo
        </h2>
        <p style="color: #666; text-align: center; margin-bottom: 25px;">
            Categoría: <strong>${categoria}</strong>
        </p>
        
        <form id="forma-agenda" style="display: flex; flex-direction: column; gap: 15px;">
            <input type="text" placeholder="Tu nombre completo" required style="padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;">
            <input type="email" placeholder="Tu correo electrónico" required style="padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;">
            <input type="tel" placeholder="Tu teléfono" required style="padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;">
            <input type="date" required style="padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;">
            <textarea placeholder="Comentarios adicionales" rows="3" style="padding: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem; resize: none;"></textarea>
            
            <button type="submit" style="padding: 12px; background: linear-gradient(135deg, #e94560, #ff6b7a); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 1rem; transition: all 0.3s; margin-top: 10px;">
                Confirmar Agendamiento
            </button>
            <button type="button" onclick="this.closest('.modal-agenda').parentElement.remove();" style="padding: 12px; background-color: #ccc; color: #333; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 1rem;">
                Cancelar
            </button>
        </form>
    `;

    modal.appendChild(formulario);
    document.body.appendChild(modal);

    // Manejar envío del formulario
    document.getElementById('forma-agenda').addEventListener('submit', (e) => {
        e.preventDefault();
        mostrarConfirmacion(categoria);
        modal.remove();
    });

    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    agregarAnimaciones();
}

// ============================================
// FUNCIÓN: CONFIRMACIÓN DE AGENDAMIENTO
// ============================================
/**
 * Muestra confirmación de agendamiento exitoso
 * @param {string} categoria - Categoría agendada
 */
function mostrarConfirmacion(categoria) {
    const modal = document.createElement('div');
    modal.className = 'modal-confirmacion';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;

    const contenido = document.createElement('div');
    contenido.style.cssText = `
        background: white;
        padding: 50px 40px;
        border-radius: 12px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        animation: slideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    `;

    contenido.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 20px;">✅</div>
        <h2 style="color: #1a1a2e; margin-bottom: 15px;">¡Agendamiento Confirmado!</h2>
        <p style="color: #666; margin-bottom: 20px;">
            Tu prueba de manejo para <strong>${categoria}</strong> ha sido registrada exitosamente.
        </p>
        <p style="color: #888; font-size: 0.9rem; margin-bottom: 25px;">
            Te contactaremos pronto para confirmar la fecha y hora.
        </p>
        <button onclick="this.closest('.modal-confirmacion').parentElement.remove();" style="padding: 12px 30px; background: linear-gradient(135deg, #28a745, #20c997); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 1rem; transition: all 0.3s;">
            Aceptar
        </button>
    `;

    modal.appendChild(contenido);
    document.body.appendChild(modal);

    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Cerrar automáticamente después de 5 segundos
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
        }
    }, 5000);

    agregarAnimaciones();
}

// ============================================
// FUNCIÓN: AGREGAR ANIMACIONES CSS
// ============================================
/**
 * Inyecta estilos de animación necesarios en el documento
 */
function agregarAnimaciones() {
    if (!document.getElementById('estilos-animaciones')) {
        const style = document.createElement('style');
        style.id = 'estilos-animaciones';
        style.innerHTML = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// INTERACTIVIDAD CON EL BOTÓN CTA
// ============================================
/**
 * Agregada interactividad al botón "Explorar Catálogo"
 */
document.addEventListener('DOMContentLoaded', () => {
    const btnCta = document.querySelector('.cta-btn');
    if (btnCta) {
        btnCta.addEventListener('click', () => {
            // Desplazarse suavemente a la sección de categorías
            const categoriasSection = document.getElementById('categorias');
            if (categoriasSection) {
                categoriasSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Efecto de carga inicial
    console.log('%c🏎️ REVOCARS - Sistema de Interactividad Activo', 'color: #e94560; font-size: 16px; font-weight: bold;');
});

// ============================================
// ACCESIBILIDAD: TECLA ENTER EN TARJETAS
// ============================================
/**
 * Permite seleccionar tarjetas con la tecla Enter (Accesibilidad)
 */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tarjeta-auto').forEach(tarjeta => {
        tarjeta.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                tarjeta.click();
            }
        });
    });
});
