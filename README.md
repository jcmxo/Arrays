# Operaciones de Conjuntos sobre Arrays de Enteros

Un proyecto en JavaScript que implementa operaciones de conjuntos sobre arrays de enteros usando sintaxis moderna de ES6.

## 📋 Operaciones Implementadas

- **unionAll(a, b)** → Devuelve un array con todos los elementos de a y b (incluyendo duplicados)
- **intersection(a, b)** → Devuelve un array con los elementos comunes entre a y b
- **differenceAminusB(a, b)** → Devuelve los elementos que están en a pero no en b
- **differenceBminusA(a, b)** → Devuelve los elementos que están en b pero no en a
 - **everySatisfy(array, predicate)** → Devuelve `true` si todos los elementos cumplen una condición

## 🚀 Instalación

1. Clona o descarga este proyecto
2. Instala las dependencias:
```bash
npm install
```

## 📖 Uso

### Ejecutar el programa principal
Para ver ejemplos de todas las operaciones con arrays de prueba:
```bash
npm start
```

### Ejecutar las pruebas unitarias
Para correr todas las pruebas:
```bash
npm test
```

Para ejecutar las pruebas en modo watch (se re-ejecutan automáticamente cuando cambias archivos):
```bash
npm run test:watch
```

## 📁 Estructura del Proyecto

```
├── src/
│   ├── arrays.js      # Implementación de las funciones de operaciones
│   └── main.js        # Programa principal con ejemplos
├── tests/
│   └── arrays.test.js # Pruebas unitarias con Jest
├── package.json       # Configuración del proyecto y dependencias
└── README.md         # Este archivo
```

## 🧪 Ejemplos de Uso

```javascript
const { unionAll, intersection, differenceAminusB, differenceBminusA, everySatisfy } = require('./src/arrays');

const array1 = [1, 2, 3, 4, 5];
const array2 = [4, 5, 6, 7, 8];

// Unión (incluye duplicados)
console.log(unionAll(array1, array2)); // [1, 2, 3, 4, 5, 4, 5, 6, 7, 8]

// Intersección
console.log(intersection(array1, array2)); // [4, 5]

// Diferencia A - B
console.log(differenceAminusB(array1, array2)); // [1, 2, 3]

// Diferencia B - A
console.log(differenceBminusA(array1, array2)); // [6, 7, 8]

// Comprobar si todos los elementos cumplen una condición
console.log(everySatisfy([2, 4, 6, 8], n => n % 2 === 0)); // true
console.log(everySatisfy([2, 3, 6, 8], n => n % 2 === 0)); // false
console.log(everySatisfy([], () => false)); // true (verdad vacía)
```

## ✅ Casos de Prueba Incluidos

Las pruebas unitarias cubren:
- ✅ Arrays básicos con intersección
- ✅ Arrays sin elementos comunes
- ✅ Arrays vacíos
- ✅ Arrays con un solo elemento
- ✅ Arrays con duplicados
- ✅ Arrays idénticos
- ✅ Arrays con números negativos
- ✅ Arrays con ceros
- ✅ Casos edge adicionales

## 🛠️ Tecnologías Utilizadas

- **JavaScript ES6+** - Arrow functions, const/let, spread operator
- **Jest** - Framework de testing
- **Node.js** - Runtime de JavaScript

## 📝 Características

- ✨ Sintaxis moderna de ES6
- 🧪 Cobertura completa de pruebas
- 📊 Casos de prueba exhaustivos
- 🎯 Funciones optimizadas usando Set para mejor rendimiento
- 📖 Documentación clara y ejemplos

## 🎯 Rendimiento

Las funciones están optimizadas para mejor rendimiento:
- **Intersección y diferencias**: Usan `Set` para búsquedas O(1)
- **Unión**: Usa spread operator para concatenación eficiente
- **Filtrado**: Usa métodos nativos de Array para mejor rendimiento

¡Disfruta trabajando con operaciones de conjuntos en JavaScript! 🚀
