/**
 * Operaciones de Conjuntos para Arrays de Números Reales Enteros
 * Este módulo proporciona funciones para realizar operaciones básicas de conjuntos
 * como unión, intersección y diferencias entre arrays.
 */

/**
 * Realiza la unión de dos arrays (union all - incluye duplicados)
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {number[]} Array resultante de la unión
 */
function unionAll(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Validar que todos los elementos sean números reales enteros
    const validateArray = (arr) => {
        return arr.every(num => Number.isInteger(num) && Number.isFinite(num));
    };
    
    if (!validateArray(arrayA) || !validateArray(arrayB)) {
        throw new Error('Todos los elementos deben ser números reales enteros');
    }
    
    return [...arrayA, ...arrayB];
}

/**
 * Realiza la unión de dos arrays (sin duplicados)
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {number[]} Array resultante de la unión sin duplicados
 */
function union(arrayA, arrayB) {
    const unionAllResult = unionAll(arrayA, arrayB);
    return [...new Set(unionAllResult)];
}

/**
 * Realiza la intersección de dos arrays
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {number[]} Array resultante de la intersección
 */
function intersection(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Validar que todos los elementos sean números reales enteros
    const validateArray = (arr) => {
        return arr.every(num => Number.isInteger(num) && Number.isFinite(num));
    };
    
    if (!validateArray(arrayA) || !validateArray(arrayB)) {
        throw new Error('Todos los elementos deben ser números reales enteros');
    }
    
    const setB = new Set(arrayB);
    return arrayA.filter(num => setB.has(num));
}

/**
 * Calcula la diferencia A - B (elementos que están en A pero no en B)
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {number[]} Array resultante de la diferencia A - B
 */
function differenceAB(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        throw new Error('Los parámetros deben ser arrays');
    }
    
    // Validar que todos los elementos sean números reales enteros
    const validateArray = (arr) => {
        return arr.every(num => Number.isInteger(num) && Number.isFinite(num));
    };
    
    if (!validateArray(arrayA) || !validateArray(arrayB)) {
        throw new Error('Todos los elementos deben ser números reales enteros');
    }
    
    const setB = new Set(arrayB);
    return arrayA.filter(num => !setB.has(num));
}

/**
 * Calcula la diferencia B - A (elementos que están en B pero no en A)
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {number[]} Array resultante de la diferencia B - A
 */
function differenceBA(arrayA, arrayB) {
    return differenceAB(arrayB, arrayA);
}

/**
 * Verifica si dos arrays son iguales (mismos elementos en el mismo orden)
 * @param {number[]} arrayA - Primer array de números
 * @param {number[]} arrayB - Segundo array de números
 * @returns {boolean} true si los arrays son iguales, false en caso contrario
 */
function arraysEqual(arrayA, arrayB) {
    if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
        return false;
    }
    
    if (arrayA.length !== arrayB.length) {
        return false;
    }
    
    return arrayA.every((num, index) => num === arrayB[index]);
}

/**
 * Verifica si todos los elementos de un array cumplen una condición específica
 * @param {number[]} array - Array de números a verificar
 * @param {Function} predicate - Función que define la condición a cumplir
 * @returns {boolean} true si todos los elementos cumplen la condición, false en caso contrario
 */
function every(array, predicate) {
    if (!Array.isArray(array)) {
        throw new Error('El primer parámetro debe ser un array');
    }
    
    if (typeof predicate !== 'function') {
        throw new Error('El segundo parámetro debe ser una función');
    }
    
    // Validar que todos los elementos sean números reales enteros
    const validateArray = (arr) => {
        return arr.every(num => Number.isInteger(num) && Number.isFinite(num));
    };
    
    if (!validateArray(array)) {
        throw new Error('Todos los elementos deben ser números reales enteros');
    }
    
    return array.every(predicate);
}

/**
 * Ordena un array de números de menor a mayor
 * @param {number[]} array - Array de números a ordenar
 * @returns {number[]} Array ordenado
 */
function sortArray(array) {
    if (!Array.isArray(array)) {
        throw new Error('El parámetro debe ser un array');
    }
    
    return [...array].sort((a, b) => a - b);
}
// Exportar todas las funciones
module.exports = {
    unionAll,
    union,
    intersection,
    differenceAB,
    differenceBA,
    arraysEqual,
    every,
    sortArray
};
