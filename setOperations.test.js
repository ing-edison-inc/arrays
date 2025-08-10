/**
 * Tests para las operaciones de conjuntos
 * Este archivo contiene tests unitarios para verificar el correcto funcionamiento
 * de todas las funciones de operaciones de conjuntos.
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
 * Función auxiliar para ejecutar tests
 * @param {string} testName - Nombre del test
 * @param {Function} testFunction - Función que ejecuta el test
 */
function runTest(testName, testFunction) {
    try {
        testFunction();
        console.log(`✅ ${testName} - PASÓ`);
    } catch (error) {
        console.log(`❌ ${testName} - FALLÓ: ${error.message}`);
    }
}

/**
 * Función auxiliar para verificar que dos arrays sean iguales
 * @param {number[]} actual - Array actual
 * @param {number[]} expected - Array esperado
 * @param {string} message - Mensaje de error
 */
function assertArraysEqual(actual, expected, message) {
    if (!arraysEqual(actual, expected)) {
        throw new Error(`${message}. Esperado: [${expected}], Actual: [${actual}]`);
    }
}

console.log('🧪 Iniciando tests de operaciones de conjuntos...\n');

// Tests para unionAll
runTest('unionAll - Arrays básicos', () => {
    const result = unionAll([1, 2, 3], [4, 5, 6]);
    assertArraysEqual(result, [1, 2, 3, 4, 5, 6], 'unionAll falló con arrays básicos');
});

runTest('unionAll - Arrays con duplicados', () => {
    const result = unionAll([1, 2, 2], [2, 3, 3]);
    assertArraysEqual(result, [1, 2, 2, 2, 3, 3], 'unionAll falló con duplicados');
});

runTest('unionAll - Arrays vacíos', () => {
    const result = unionAll([], [1, 2, 3]);
    assertArraysEqual(result, [1, 2, 3], 'unionAll falló con primer array vacío');
    
    const result2 = unionAll([1, 2, 3], []);
    assertArraysEqual(result2, [1, 2, 3], 'unionAll falló con segundo array vacío');
    
    const result3 = unionAll([], []);
    assertArraysEqual(result3, [], 'unionAll falló con ambos arrays vacíos');
});

// Tests para union (sin duplicados)
runTest('union - Arrays básicos', () => {
    const result = union([1, 2, 3], [4, 5, 6]);
    assertArraysEqual(sortArray(result), [1, 2, 3, 4, 5, 6], 'union falló con arrays básicos');
});

runTest('union - Arrays con duplicados', () => {
    const result = union([1, 2, 2], [2, 3, 3]);
    assertArraysEqual(sortArray(result), [1, 2, 3], 'union falló con duplicados');
});

// Tests para intersection
runTest('intersection - Arrays con elementos comunes', () => {
    const result = intersection([1, 2, 3, 4], [3, 4, 5, 6]);
    assertArraysEqual(sortArray(result), [3, 4], 'intersection falló con elementos comunes');
});

runTest('intersection - Arrays sin elementos comunes', () => {
    const result = intersection([1, 2, 3], [4, 5, 6]);
    assertArraysEqual(result, [], 'intersection falló con arrays sin elementos comunes');
});

runTest('intersection - Arrays con duplicados', () => {
    const result = intersection([1, 2, 2, 3], [2, 2, 3, 4]);
    assertArraysEqual(sortArray(result), [2, 2, 3], 'intersection falló con duplicados');
});

// Tests para differenceAB
runTest('differenceAB - Diferencia básica', () => {
    const result = differenceAB([1, 2, 3, 4], [3, 4, 5, 6]);
    assertArraysEqual(sortArray(result), [1, 2], 'differenceAB falló con diferencia básica');
});

runTest('differenceAB - Sin diferencia', () => {
    const result = differenceAB([1, 2, 3], [1, 2, 3]);
    assertArraysEqual(result, [], 'differenceAB falló cuando no hay diferencia');
});

runTest('differenceAB - Con duplicados', () => {
    const result = differenceAB([1, 2, 2, 3], [2, 3, 4]);
    assertArraysEqual(sortArray(result), [1], 'differenceAB falló con duplicados');
});

// Tests para differenceBA
runTest('differenceBA - Diferencia básica', () => {
    const result = differenceBA([1, 2, 3, 4], [3, 4, 5, 6]);
    assertArraysEqual(sortArray(result), [5, 6], 'differenceBA falló con diferencia básica');
});

runTest('differenceBA - Sin diferencia', () => {
    const result = differenceBA([1, 2, 3], [1, 2, 3]);
    assertArraysEqual(result, [], 'differenceBA falló cuando no hay diferencia');
});

// Tests para arraysEqual
runTest('arraysEqual - Arrays idénticos', () => {
    const result = arraysEqual([1, 2, 3], [1, 2, 3]);
    if (!result) {
        throw new Error('arraysEqual falló con arrays idénticos');
    }
});

runTest('arraysEqual - Arrays diferentes', () => {
    const result = arraysEqual([1, 2, 3], [1, 2, 4]);
    if (result) {
        throw new Error('arraysEqual falló con arrays diferentes');
    }
});

runTest('arraysEqual - Arrays con diferente orden', () => {
    const result = arraysEqual([1, 2, 3], [3, 2, 1]);
    if (result) {
        throw new Error('arraysEqual falló con arrays de diferente orden');
    }
});

// Tests para sortArray
runTest('sortArray - Array desordenado', () => {
    const result = sortArray([3, 1, 4, 1, 5, 9, 2, 6]);
    assertArraysEqual(result, [1, 1, 2, 3, 4, 5, 6, 9], 'sortArray falló con array desordenado');
});

runTest('sortArray - Array ya ordenado', () => {
    const result = sortArray([1, 2, 3, 4, 5]);
    assertArraysEqual(result, [1, 2, 3, 4, 5], 'sortArray falló con array ya ordenado');
});

// Tests para every
runTest('every - Todos los elementos son positivos', () => {
    const result = every([1, 2, 3, 4, 5], num => num > 0);
    if (!result) {
        throw new Error('every falló con elementos positivos');
    }
});

runTest('every - Todos los elementos son pares', () => {
    const result = every([2, 4, 6, 8, 10], num => num % 2 === 0);
    if (!result) {
        throw new Error('every falló con elementos pares');
    }
});

runTest('every - No todos los elementos son pares', () => {
    const result = every([2, 4, 6, 7, 8], num => num % 2 === 0);
    if (result) {
        throw new Error('every falló - debería ser false con elementos impares');
    }
});

runTest('every - Todos los elementos son mayores que 10', () => {
    const result = every([15, 20, 25, 30], num => num > 10);
    if (!result) {
        throw new Error('every falló con elementos mayores que 10');
    }
});

runTest('every - Array vacío (siempre true)', () => {
    const result = every([], num => num > 0);
    if (!result) {
        throw new Error('every falló con array vacío - debería ser true');
    }
});

runTest('every - Con números negativos', () => {
    const result = every([-5, -3, -1], num => num < 0);
    if (!result) {
        throw new Error('every falló con números negativos');
    }
});

runTest('every - Validación de parámetros', () => {
    try {
        every('no es un array', num => num > 0);
        throw new Error('every debería haber fallado con parámetro no válido');
    } catch (error) {
        if (!error.message.includes('debe ser un array')) {
            throw new Error('Mensaje de error incorrecto para parámetro no válido');
        }
    }
    
    try {
        every([1, 2, 3], 'no es una función');
        throw new Error('every debería haber fallado con predicado no válido');
    } catch (error) {
        if (!error.message.includes('debe ser una función')) {
            throw new Error('Mensaje de error incorrecto para predicado no válido');
        }
    }
});

// Tests para validación de errores
runTest('Validación - Parámetros no válidos', () => {
    try {
        unionAll('no es un array', [1, 2, 3]);
        throw new Error('unionAll debería haber fallado con parámetro no válido');
    } catch (error) {
        if (!error.message.includes('deben ser arrays')) {
            throw new Error('Mensaje de error incorrecto para parámetro no válido');
        }
    }
});

runTest('Validación - Elementos no enteros', () => {
    try {
        unionAll([1, 2.5, 3], [4, 5, 6]);
        throw new Error('unionAll debería haber fallado con elementos no enteros');
    } catch (error) {
        if (!error.message.includes('números reales enteros')) {
            throw new Error('Mensaje de error incorrecto para elementos no enteros');
        }
    }
});

runTest('Validación - Elementos NaN o Infinity', () => {
    try {
        unionAll([1, 2, NaN], [4, 5, 6]);
        throw new Error('unionAll debería haber fallado con NaN');
    } catch (error) {
        if (!error.message.includes('números reales enteros')) {
            throw new Error('Mensaje de error incorrecto para NaN');
        }
    }
    
    try {
        unionAll([1, 2, 3], [4, Infinity, 6]);
        throw new Error('unionAll debería haber fallado con Infinity');
    } catch (error) {
        if (!error.message.includes('números reales enteros')) {
            throw new Error('Mensaje de error incorrecto para Infinity');
        }
    }
});

console.log('\n🎉 Tests completados!');
