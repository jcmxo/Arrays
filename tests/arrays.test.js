const { unionAll, intersection, differenceAminusB, differenceBminusA, everySatisfy } = require('../src/arrays');

describe('Operaciones de conjuntos sobre arrays de enteros', () => {
    
    describe('unionAll', () => {
        test('debe devolver todos los elementos de ambos arrays incluyendo duplicados', () => {
            const a = [1, 2, 3];
            const b = [4, 5, 6];
            const result = unionAll(a, b);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('debe mantener duplicados dentro de cada array', () => {
            const a = [1, 1, 2];
            const b = [2, 3, 3];
            const result = unionAll(a, b);
            expect(result).toEqual([1, 1, 2, 2, 3, 3]);
        });

        test('debe manejar arrays vacíos', () => {
            expect(unionAll([], [1, 2, 3])).toEqual([1, 2, 3]);
            expect(unionAll([1, 2, 3], [])).toEqual([1, 2, 3]);
            expect(unionAll([], [])).toEqual([]);
        });

        test('debe manejar arrays con un solo elemento', () => {
            expect(unionAll([42], [10])).toEqual([42, 10]);
            expect(unionAll([1, 2, 3], [42])).toEqual([1, 2, 3, 42]);
        });
    });

    describe('intersection', () => {
        test('debe devolver elementos comunes entre dos arrays', () => {
            const a = [1, 2, 3, 4];
            const b = [3, 4, 5, 6];
            const result = intersection(a, b);
            expect(result).toEqual([3, 4]);
        });

        test('debe manejar arrays sin elementos comunes', () => {
            const a = [1, 2, 3];
            const b = [4, 5, 6];
            const result = intersection(a, b);
            expect(result).toEqual([]);
        });

        test('debe manejar arrays vacíos', () => {
            expect(intersection([], [1, 2, 3])).toEqual([]);
            expect(intersection([1, 2, 3], [])).toEqual([]);
            expect(intersection([], [])).toEqual([]);
        });

        test('debe manejar duplicados correctamente', () => {
            const a = [1, 1, 2, 3];
            const b = [2, 2, 3, 4];
            const result = intersection(a, b);
            expect(result).toEqual([2, 2, 3]);
        });

        test('debe manejar arrays idénticos', () => {
            const a = [1, 2, 3];
            const result = intersection(a, a);
            expect(result).toEqual([1, 2, 3]);
        });
    });

    describe('differenceAminusB', () => {
        test('debe devolver elementos que están en A pero no en B', () => {
            const a = [1, 2, 3, 4];
            const b = [3, 4, 5, 6];
            const result = differenceAminusB(a, b);
            expect(result).toEqual([1, 2]);
        });

        test('debe manejar arrays sin elementos comunes', () => {
            const a = [1, 2, 3];
            const b = [4, 5, 6];
            const result = differenceAminusB(a, b);
            expect(result).toEqual([1, 2, 3]);
        });

        test('debe manejar arrays vacíos', () => {
            expect(differenceAminusB([], [1, 2, 3])).toEqual([]);
            expect(differenceAminusB([1, 2, 3], [])).toEqual([1, 2, 3]);
            expect(differenceAminusB([], [])).toEqual([]);
        });

        test('debe manejar duplicados correctamente', () => {
            const a = [1, 1, 2, 3, 3];
            const b = [2, 4];
            const result = differenceAminusB(a, b);
            expect(result).toEqual([1, 1, 3, 3]);
        });

        test('debe manejar arrays idénticos', () => {
            const a = [1, 2, 3];
            const result = differenceAminusB(a, a);
            expect(result).toEqual([]);
        });
    });

    describe('differenceBminusA', () => {
        test('debe devolver elementos que están en B pero no en A', () => {
            const a = [1, 2, 3, 4];
            const b = [3, 4, 5, 6];
            const result = differenceBminusA(a, b);
            expect(result).toEqual([5, 6]);
        });

        test('debe manejar arrays sin elementos comunes', () => {
            const a = [1, 2, 3];
            const b = [4, 5, 6];
            const result = differenceBminusA(a, b);
            expect(result).toEqual([4, 5, 6]);
        });

        test('debe manejar arrays vacíos', () => {
            expect(differenceBminusA([], [1, 2, 3])).toEqual([1, 2, 3]);
            expect(differenceBminusA([1, 2, 3], [])).toEqual([]);
            expect(differenceBminusA([], [])).toEqual([]);
        });

        test('debe manejar duplicados correctamente', () => {
            const a = [1, 3];
            const b = [1, 1, 2, 3, 3];
            const result = differenceBminusA(a, b);
            expect(result).toEqual([1, 2, 3]);
        });

        test('debe manejar arrays idénticos', () => {
            const a = [1, 2, 3];
            const result = differenceBminusA(a, a);
            expect(result).toEqual([]);
        });
    });

    describe('Casos edge adicionales', () => {
        test('debe manejar arrays con números negativos', () => {
            const a = [-1, 0, 1];
            const b = [-2, 0, 2];
            
            expect(unionAll(a, b)).toEqual([-1, 0, 1, -2, 0, 2]);
            expect(intersection(a, b)).toEqual([0]);
            expect(differenceAminusB(a, b)).toEqual([-1, 1]);
            expect(differenceBminusA(a, b)).toEqual([-2, 2]);
        });

        test('debe manejar arrays con ceros', () => {
            const a = [0, 1, 2];
            const b = [0, 3, 4];
            
            expect(unionAll(a, b)).toEqual([0, 1, 2, 0, 3, 4]);
            expect(intersection(a, b)).toEqual([0]);
            expect(differenceAminusB(a, b)).toEqual([1, 2]);
            expect(differenceBminusA(a, b)).toEqual([3, 4]);
        });

        test('debe manejar arrays con un solo elemento repetido', () => {
            const a = [5, 5, 5];
            const b = [5, 6];
            
            expect(unionAll(a, b)).toEqual([5, 5, 5, 5, 6]);
            expect(intersection(a, b)).toEqual([5]);
            expect(differenceAminusB(a, b)).toEqual([5, 5]);
            expect(differenceBminusA(a, b)).toEqual([6]);
        });
    });

    describe('everySatisfy', () => {
        test('debe devolver true si todos los elementos cumplen la condición', () => {
            const arr = [2, 4, 6, 8];
            const result = everySatisfy(arr, n => n % 2 === 0);
            expect(result).toBe(true);
        });

        test('debe devolver false si algún elemento no cumple la condición', () => {
            const arr = [2, 3, 6, 8];
            const result = everySatisfy(arr, n => n % 2 === 0);
            expect(result).toBe(false);
        });

        test('debe devolver true para array vacío (verdad vacía)', () => {
            const arr = [];
            const result = everySatisfy(arr, () => false);
            expect(result).toBe(true);
        });

        test('pasa índice y array al predicado', () => {
            const arr = [10, 20, 30];
            const seen = [];
            const result = everySatisfy(arr, (value, index, a) => {
                seen.push([value, index, a === arr]);
                return value % 10 === 0;
            });
            expect(result).toBe(true);
            expect(seen).toEqual([
                [10, 0, true],
                [20, 1, true],
                [30, 2, true]
            ]);
        });
    });
});
