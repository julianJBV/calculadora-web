let pantalla = document.getElementById("pantalla");

// Añadir caracteres a la pantalla
function agregar(valor) {
    pantalla.value += valor;
}

// Limpiar la pantalla
function limpiar() {
    pantalla.value = "";
}

// Procesar y calcular la expresión
function calcular() {
    let expresion = pantalla.value;
    try {
        // Validar nivel de anidación de paréntesis (Máximo 3 niveles)
        if (!validarParentesis(expresion)) {
            throw new Error("Paréntesis inválidos o exceden los 3 niveles");
        }
        
        // Resolver la operación matemáticamente empleando la API nativa de JS Function
        let resultado = (new Function(`return ${expresion}`))();
        
        if (resultado === undefined || isNaN(resultado)) {
            pantalla.value = "Error";
        } else {
            pantalla.value = resultado;
        }
    } catch (error) {
        pantalla.value = "Error";
    }
}

// Estructura de control para validar las reglas de los paréntesis
function validarParentesis(cadena) {
    let nivelActual = 0;
    let maxNivel = 0;

    for (let i = 0; i < cadena.length; i++) {
        let caracter = cadena[i];
        
        if (caracter === '(') {
            nivelActual++;
            if (nivelActual > maxNivel) {
                maxNivel = nivelActual;
            }
        } else if (caracter === ')') {
            nivelActual--;
        }

        // Si en algún momento cierran un paréntesis sin abrirlo
        if (nivelActual < 0) return false; 
    }

    // El conteo final debe cerrarse en 0 y cumplir el límite de 3 niveles exigido
    return nivelActual === 0 && maxNivel <= 3;
}
