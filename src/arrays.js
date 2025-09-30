/**
 * Operaciones de conjuntos sobre arrays de enteros
 * Implementación usando sintaxis moderna de ES6
 */

/**
 * Devuelve un array con todos los elementos de a y b (incluyendo duplicados)
 * @param {number[]} a - Primer array de enteros
 * @param {number[]} b - Segundo array de enteros
 * @returns {number[]} Array con todos los elementos de ambos arrays
 */
const unionAll = (a, b) => {
    return [...a, ...b];
};

/**
 * Devuelve un array con los elementos comunes entre a y b
 * @param {number[]} a - Primer array de enteros
 * @param {number[]} b - Segundo array de enteros
 * @returns {number[]} Array con elementos que están en ambos arrays
 */
const intersection = (a, b) => {
    const setA = new Set(a);
    return b.filter(element => setA.has(element));
};

/**
 * Devuelve los elementos que están en a pero no en b
 * @param {number[]} a - Primer array de enteros
 * @param {number[]} b - Segundo array de enteros
 * @returns {number[]} Array con elementos únicos de a
 */
const differenceAminusB = (a, b) => {
    // Para manejar duplicados correctamente, necesitamos contar ocurrencias
    const countB = {};
    b.forEach(element => {
        countB[element] = (countB[element] || 0) + 1;
    });
    
    const result = [];
    const countA = {};
    
    a.forEach(element => {
        countA[element] = (countA[element] || 0) + 1;
    });
    
    // Mantener el orden original del array A
    const seenInA = new Set();
    a.forEach(element => {
        if (!seenInA.has(element)) {
            seenInA.add(element);
            const countInA = countA[element];
            const countInB = countB[element] || 0;
            const diff = countInA - countInB;
            
            for (let i = 0; i < diff; i++) {
                result.push(element);
            }
        }
    });
    
    return result;
};

/**
 * Devuelve los elementos que están en b pero no en a
 * @param {number[]} a - Primer array de enteros
 * @param {number[]} b - Segundo array de enteros
 * @returns {number[]} Array con elementos únicos de b
 */
const differenceBminusA = (a, b) => {
    // Para manejar duplicados correctamente, necesitamos contar ocurrencias
    const countA = {};
    a.forEach(element => {
        countA[element] = (countA[element] || 0) + 1;
    });
    
    const result = [];
    const countB = {};
    
    b.forEach(element => {
        countB[element] = (countB[element] || 0) + 1;
    });
    
    // Mantener el orden original del array B
    const seenInB = new Set();
    b.forEach(element => {
        if (!seenInB.has(element)) {
            seenInB.add(element);
            const countInB = countB[element];
            const countInA = countA[element] || 0;
            const diff = countInB - countInA;
            
            for (let i = 0; i < diff; i++) {
                result.push(element);
            }
        }
    });
    
    return result;
};

/**
 * Verifica si todos los elementos de un array cumplen una condición
 * @template T
 * @param {T[]} array - Array de elementos
 * @param {(item: T, index: number, array: T[]) => boolean} predicate - Función condición a verificar
 * @returns {boolean} true si todos los elementos cumplen la condición; false en caso contrario
 */
const everySatisfy = (array, predicate) => {
    // Vacío debe devolver true por verdad vacía
    for (let i = 0; i < array.length; i++) {
        if (!predicate(array[i], i, array)) {
            return false;
        }
    }
    return true;
};

module.exports = {
    unionAll,
    intersection,
    differenceAminusB,
    differenceBminusA,
    everySatisfy
};
