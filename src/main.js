const { unionAll, intersection, differenceAminusB, differenceBminusA, everySatisfy } = require('./arrays');

/**
 * Función auxiliar para mostrar arrays de forma legible
 * @param {number[]} arr - Array a mostrar
 * @returns {string} Representación del array
 */
const displayArray = (arr) => {
    return `[${arr.join(', ')}]`;
};

/**
 * Función para ejecutar y mostrar una operación
 * @param {string} operation - Nombre de la operación
 * @param {Function} func - Función a ejecutar
 * @param {number[]} a - Primer array
 * @param {number[]} b - Segundo array
 */
const testOperation = (operation, func, a, b) => {
    console.log(`\n🔹 ${operation.toUpperCase()}`);
    console.log(`   Array A: ${displayArray(a)}`);
    console.log(`   Array B: ${displayArray(b)}`);
    console.log(`   Resultado: ${displayArray(func(a, b))}`);
};

// Arrays de ejemplo para las pruebas
const array1 = [1, 2, 3, 4, 5];
const array2 = [4, 5, 6, 7, 8];
const array3 = [1, 1, 2, 3];
const array4 = [2, 3, 4, 4];
const emptyArray = [];
const singleElement = [42];

console.log('🚀 OPERACIONES DE CONJUNTOS SOBRE ARRAYS DE ENTEROS');
console.log('==================================================');

// Casos básicos con arrays normales
testOperation('Union All (A ∪ B)', unionAll, array1, array2);
testOperation('Intersección (A ∩ B)', intersection, array1, array2);
testOperation('Diferencia A - B', differenceAminusB, array1, array2);
testOperation('Diferencia B - A', differenceBminusA, array1, array2);

console.log('\n📊 CASOS ESPECIALES');
console.log('===================');

// Casos con duplicados
testOperation('Union All con duplicados', unionAll, array3, array4);
testOperation('Intersección con duplicados', intersection, array3, array4);
testOperation('Diferencia A - B con duplicados', differenceAminusB, array3, array4);

// Casos con arrays vacíos
testOperation('Union All con array vacío', unionAll, array1, emptyArray);
testOperation('Intersección con array vacío', intersection, array1, emptyArray);
testOperation('Diferencia A - B con array vacío', differenceAminusB, array1, emptyArray);

// Casos con un solo elemento
testOperation('Union All con un elemento', unionAll, array1, singleElement);
testOperation('Intersección con un elemento', intersection, array1, singleElement);
testOperation('Diferencia A - B con un elemento', differenceAminusB, array1, singleElement);

// Casos con arrays completamente diferentes
const array5 = [10, 20, 30];
const array6 = [40, 50, 60];
testOperation('Union All - arrays diferentes', unionAll, array5, array6);
testOperation('Intersección - arrays diferentes', intersection, array5, array6);

// Casos con arrays idénticos
testOperation('Union All - arrays idénticos', unionAll, array1, array1);
testOperation('Intersección - arrays idénticos', intersection, array1, array1);
testOperation('Diferencia A - B - arrays idénticos', differenceAminusB, array1, array1);

console.log('\n✅ Todas las operaciones ejecutadas correctamente');
console.log('\n💡 Para ejecutar las pruebas unitarias, usa: npm test');

// Demostración de everySatisfy
console.log('\n🔎 COMPROBACIONES CON everySatisfy');
console.log('=================================');
console.log('Todos pares [2,4,6,8]:', everySatisfy([2, 4, 6, 8], n => n % 2 === 0));
console.log('Todos pares [2,3,6,8]:', everySatisfy([2, 3, 6, 8], n => n % 2 === 0));
console.log('Array vacío devuelve true:', everySatisfy([], () => false));
