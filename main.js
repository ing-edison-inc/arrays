/**
 * Programa Principal - Operaciones de Conjuntos
 * Este archivo demuestra todas las funcionalidades del programa de operaciones
 * de conjuntos con ejemplos prácticos y visualización de resultados.
 */

const {
    unionAll,
    union,
    intersection,
    differenceAB,
    differenceBA,
    arraysEqual,
    every,
    sortArray
} = require('./setOperations');

/**
 * Función para mostrar un array de forma legible
 * @param {number[]} array - Array a mostrar
 * @returns {string} String formateado del array
 */
function formatArray(array) {
    if (array.length === 0) return '[]';
    return `[${array.join(', ')}]`;
}

/**
 * Función para mostrar el resultado de una operación
 * @param {string} operationName - Nombre de la operación
 * @param {number[]} arrayA - Primer array
 * @param {number[]} arrayB - Segundo array
 * @param {number[]} result - Resultado de la operación
 */
function showOperation(operationName, arrayA, arrayB, result) {
    console.log(`\n🔹 ${operationName}:`);
    console.log(`   A = ${formatArray(arrayA)}`);
    console.log(`   B = ${formatArray(arrayB)}`);
    console.log(`   Resultado = ${formatArray(result)}`);
}

/**
 * Función para mostrar información sobre los arrays
 * @param {number[]} array - Array a analizar
 * @param {string} name - Nombre del array
 */
function showArrayInfo(array, name) {
    console.log(`\n📊 Información del Array ${name}:`);
    console.log(`   Contenido: ${formatArray(array)}`);
    console.log(`   Longitud: ${array.length}`);
    console.log(`   Elementos únicos: ${new Set(array).size}`);
    console.log(`   Ordenado: ${formatArray(sortArray(array))}`);
}

/**
 * Función para ejecutar ejemplos de operaciones
 */
function runExamples() {
    console.log('🚀 PROGRAMA DE OPERACIONES DE CONJUNTOS');
    console.log('==========================================');
    
    // Arrays de ejemplo
    const arrayA = [1, 2, 3, 4, 5, 2, 3];
    const arrayB = [4, 5, 6, 7, 8, 5, 6];
    
    // Mostrar información de los arrays
    showArrayInfo(arrayA, 'A');
    showArrayInfo(arrayB, 'B');
    
    // Ejecutar todas las operaciones
    console.log('\n🔄 EJECUTANDO OPERACIONES:');
    console.log('============================');
    
    try {
        // Union All (con duplicados)
        const unionAllResult = unionAll(arrayA, arrayB);
        showOperation('Union All (con duplicados)', arrayA, arrayB, unionAllResult);
        
        // Union (sin duplicados)
        const unionResult = union(arrayA, arrayB);
        showOperation('Union (sin duplicados)', arrayA, arrayB, unionResult);
        
        // Intersección
        const intersectionResult = intersection(arrayA, arrayB);
        showOperation('Intersección', arrayA, arrayB, intersectionResult);
        
        // Diferencia A - B
        const differenceABResult = differenceAB(arrayA, arrayB);
        showOperation('Diferencia A - B', arrayA, arrayB, differenceABResult);
        
        // Diferencia B - A
        const differenceBAResult = differenceBA(arrayA, arrayB);
        showOperation('Diferencia B - A', arrayA, arrayB, differenceBAResult);
        
        // Verificar si los arrays son iguales
        console.log('\n🔍 COMPARACIONES:');
        console.log('==================');
        console.log(`¿Array A = Array B? ${arraysEqual(arrayA, arrayB)}`);
        console.log(`¿Array A = Array A? ${arraysEqual(arrayA, arrayA)}`);
        
        // Ejemplos adicionales
        console.log('\n🎯 EJEMPLOS ADICIONALES:');
        console.log('=========================');
        
        // Arrays vacíos
        const emptyArray = [];
        const singleArray = [42];
        
        console.log('\n📝 Operaciones con arrays especiales:');
        showOperation('Union All con array vacío', emptyArray, singleArray, unionAll(emptyArray, singleArray));
        showOperation('Intersección con array vacío', arrayA, emptyArray, intersection(arrayA, emptyArray));
        
        // Arrays con elementos negativos
        const negativeArray = [-5, -3, -1, 0, 1, 3, 5];
        const positiveArray = [0, 2, 4, 6, 8];
        
        console.log('\n📝 Operaciones con números negativos:');
        showOperation('Union con números negativos', negativeArray, positiveArray, union(negativeArray, positiveArray));
        showOperation('Intersección con números negativos', negativeArray, positiveArray, intersection(negativeArray, positiveArray));
        
        // Arrays grandes
        const largeArrayA = Array.from({length: 10}, (_, i) => i + 1);
        const largeArrayB = Array.from({length: 10}, (_, i) => i + 5);
        
        console.log('\n📝 Operaciones con arrays grandes:');
        showOperation('Union con arrays grandes', largeArrayA, largeArrayB, union(largeArrayA, largeArrayB));
        showOperation('Diferencia con arrays grandes', largeArrayA, largeArrayB, differenceAB(largeArrayA, largeArrayB));
        
        // Ejemplos de la función every
        console.log('\n🔍 EJEMPLOS DE LA FUNCIÓN EVERY:');
        console.log('==================================');
        
        const testArray1 = [2, 4, 6, 8, 10];
        const testArray2 = [1, 3, 5, 7, 9];
        const testArray3 = [15, 20, 25, 30];
        const testArray4 = [-5, -3, -1, 0];
        
        console.log(`\n📊 Array: ${formatArray(testArray1)}`);
        console.log(`   ¿Todos son pares? ${every(testArray1, num => num % 2 === 0)}`);
        console.log(`   ¿Todos son mayores que 5? ${every(testArray1, num => num > 5)}`);
        
        console.log(`\n📊 Array: ${formatArray(testArray2)}`);
        console.log(`   ¿Todos son impares? ${every(testArray2, num => num % 2 !== 0)}`);
        console.log(`   ¿Todos son menores que 10? ${every(testArray2, num => num < 10)}`);
        
        console.log(`\n📊 Array: ${formatArray(testArray3)}`);
        console.log(`   ¿Todos son mayores que 10? ${every(testArray3, num => num > 10)}`);
        console.log(`   ¿Todos son múltiplos de 5? ${every(testArray3, num => num % 5 === 0)}`);
        
        console.log(`\n📊 Array: ${formatArray(testArray4)}`);
        console.log(`   ¿Todos son menores o iguales a 0? ${every(testArray4, num => num <= 0)}`);
        console.log(`   ¿Todos son negativos? ${every(testArray4, num => num < 0)}`);
        
        // Ejemplo con array vacío
        const emptyArrayForEvery = [];
        console.log(`\n📊 Array vacío: ${formatArray(emptyArrayForEvery)}`);
        console.log(`   ¿Todos cumplen cualquier condición? ${every(emptyArrayForEvery, num => num > 0)} (siempre true)`);
        
    } catch (error) {
        console.error(`❌ Error durante la ejecución: ${error.message}`);
    }
}

/**
 * Función para ejecutar tests de rendimiento
 */
function runPerformanceTests() {
    console.log('\n⚡ TESTS DE RENDIMIENTO:');
    console.log('==========================');
    
    const sizes = [100, 1000, 10000];
    
    sizes.forEach(size => {
        const array1 = Array.from({length: size}, (_, i) => i);
        const array2 = Array.from({length: size}, (_, i) => i + Math.floor(size / 2));
        
        const startTime = process.hrtime.bigint();
        const result = union(array1, array2);
        const endTime = process.hrtime.bigint();
        
        const duration = Number(endTime - startTime) / 1000000; // Convertir a milisegundos
        
        console.log(`   Arrays de ${size} elementos: ${duration.toFixed(2)}ms`);
    });
}

/**
 * Función principal
 */
function main() {
    try {
        // Ejecutar ejemplos principales
        runExamples();
        
        // Ejecutar tests de rendimiento
        runPerformanceTests();
        
        console.log('\n🎉 Programa ejecutado exitosamente!');
        console.log('\n💡 Para ejecutar los tests unitarios, usa: node setOperations.test.js');
        
    } catch (error) {
        console.error(`❌ Error en el programa principal: ${error.message}`);
        process.exit(1);
    }
}

// Ejecutar el programa si se llama directamente
if (require.main === module) {
    main();
}

module.exports = {
    runExamples,
    runPerformanceTests,
    main
};
