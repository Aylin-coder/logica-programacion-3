// Función para validar que sea un número válido
function esNumeroValido(valor) {
    const numero = Number(valor);
    return !isNaN(numero) && valor !== null && valor.trim() !== '' && Number.isInteger(numero) && numero >= 0;
}

// Función para calcular el factorial
function calcularFactorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// Función principal
function ejecutarPrograma() {
    console.log("FACTORIAL\n");
    
    let numero = prompt("Ingresa un número entero positivo:");
    
    // Validar entrada
    while (!esNumeroValido(numero)) {
        alert("Debes ingresar un número entero positivo.");
        numero = prompt("Ingresa un número entero positivo:");
    }
    
    // Convertir a número
    numero = Number(numero);
    
    // Calcular factorial
    const factorial = calcularFactorial(numero);
    
    // Mostrar resultado en consola
    console.log(`Número ingresado: ${numero}`);
    console.log(`Factorial de ${numero}! = ${factorial}`);
}

ejecutarPrograma();