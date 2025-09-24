// ========================================
// MANEJO DEL FORMULARIO
// ========================================

// Evento principal del formulario
document.getElementById('movieForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario
    const formData = {
        title: document.getElementById('title').value,
        genre: document.getElementById('genre').value,
        duration: document.getElementById('duration').value
    };
    
    // Aquí puedes agregar la lógica para guardar en base de datos
    console.log('Película guardada:', formData);
    
    // Mostrar mensaje de éxito
    showSuccessMessage();
    
    // Limpiar formulario después de un delay
    setTimeout(() => {
        clearForm();
    }, 1500);
});

// ========================================
// FUNCIONES PRINCIPALES
// ========================================

/**
 * Limpia todos los campos del formulario con animación
 */
function clearForm() {
    // Reset del formulario
    document.getElementById('movieForm').reset();
    
    // Agregar animación a los campos
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach((input, index) => {
        input.style.animation = 'fadeIn 0.3s ease-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 300);
    });
}

/**
 * Cierra la ventana o modal con animación
 */
function closeWindow() {
    const card = document.querySelector('.card');
    
    // Animar la tarjeta hacia abajo
    card.style.animation = 'slideUp 0.4s ease-in reverse';
    
    setTimeout(() => {
        // En una aplicación real, aquí cerrarías la ventana o navegarías hacia atrás
        // Por ejemplo: window.close() o history.back()
        
        // Para este demo, mostramos una alerta
        if (confirm('¿Estás seguro de que quieres cerrar?')) {
            // Recargar la página para simular el cierre
            location.reload();
        } else {
            // Restaurar la animación si el usuario cancela
            card.style.animation = '';
        }
    }, 400);
}

/**
 * Muestra el mensaje de éxito
 */
function showSuccessMessage() {
    const message = document.getElementById('successMessage');
    message.classList.add('show');
    
    // Ocultar el mensaje después de 3 segundos
    setTimeout(() => {
        message.classList.remove('show');
    }, 3000);
}

// ========================================
// EFECTOS VISUALES
// ========================================

/**
 * Agrega efecto ripple a todos los botones
 */
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Crear elemento ripple
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        // Estilos del ripple
        ripple.style.position = 'absolute';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        
        this.appendChild(ripple);
        
        // Remover el ripple después de la animación
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

/**
 * Animación de focus para inputs
 */
document.querySelectorAll('input, select').forEach(input => {
    // Efecto al hacer focus
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    // Efecto al quitar focus
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ========================================
// VALIDACIONES ADICIONALES
// ========================================

/**
 * Validación en tiempo real del campo de duración
 */
document.getElementById('duration').addEventListener('input', function(e) {
    const value = parseInt(e.target.value);
    
    // Limitar el valor mínimo a 1
    if (value < 1) {
        e.target.value = '';
    }
    
    // Limitar el valor máximo a 600 minutos (10 horas)
    if (value > 600) {
        e.target.value = 600;
        showTooltip(e.target, 'La duración máxima es 600 minutos');
    }
});

/**
 * Validación del campo de título
 */
document.getElementById('title').addEventListener('input', function(e) {
    const value = e.target.value;
    
    // Limitar longitud del título
    if (value.length > 100) {
        e.target.value = value.substring(0, 100);
        showTooltip(e.target, 'El título no puede exceder 100 caracteres');
    }
});

// ========================================
// FUNCIONES AUXILIARES
// ========================================

/**
 * Muestra un tooltip temporal en un elemento
 * @param {HTMLElement} element - Elemento donde mostrar el tooltip
 * @param {string} message - Mensaje a mostrar
 */
function showTooltip(element, message) {
    // Crear tooltip si no existe
    let tooltip = document.getElementById('tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'tooltip';
        tooltip.style.cssText = `
            position: absolute;
            background: #1f2937;
            color: white;
            padding: 8px 12px;
            border-radius: 8px;
            font-size: 12px;
            z-index: 1000;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        document.body.appendChild(tooltip);
    }
    
    // Posicionar y mostrar tooltip
    const rect = element.getBoundingClientRect();
    tooltip.textContent = message;
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.top - 35) + 'px';
    tooltip.style.opacity = '1';
    
    // Ocultar después de 2 segundos
    setTimeout(() => {
        tooltip.style.opacity = '0';
    }, 2000);
}

// ========================================
// INICIALIZACIÓN
// ========================================

/**
 * Función de inicialización cuando carga el DOM
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de Alta de Películas inicializado');
    
    // Focus automático en el primer campo
    document.getElementById('title').focus();
    
    // Agregar estilo CSS para el efecto ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// ========================================
// MANEJO DE ERRORES
// ========================================

/**
 * Manejo global de errores
 */
window.addEventListener('error', function(e) {
    console.error('Error capturado:', e.error);
    // Aquí puedes agregar lógica para enviar errores a un servicio de logging
});

// ========================================
// EXPORTAR FUNCIONES (si usas módulos)
// ========================================

// Si necesitas usar estas funciones en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        clearForm,
        closeWindow,
        showSuccessMessage,
        showTooltip
    };
}