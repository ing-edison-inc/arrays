# Operaciones de Conjuntos en JavaScript 🧮

[![Node.js](https://img.shields.io/badge/Node.js-14.0.0+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Este proyecto implementa un conjunto completo de operaciones de conjuntos para arrays de números reales enteros en JavaScript, incluyendo unión, intersección, diferencias y funciones auxiliares. Diseñado con un enfoque educativo y práctico, proporciona una base sólida para entender las operaciones matemáticas de conjuntos en programación.

## 🚀 Características Principales

- **Union All**: Combina dos arrays incluyendo duplicados
- **Union**: Combina dos arrays eliminando duplicados  
- **Intersección**: Encuentra elementos comunes entre dos arrays
- **Diferencia A-B**: Elementos que están en A pero no en B
- **Diferencia B-A**: Elementos que están en B pero no en A
- **Every**: Verifica si todos los elementos cumplen una condición específica
- **Validación Robusta**: Verifica que todos los elementos sean números reales enteros
- **Tests Unitarios Completos**: Cobertura completa de funcionalidades
- **Ejemplos Prácticos**: Demostración de todas las operaciones
- **Tests de Rendimiento**: Análisis de performance con diferentes tamaños de arrays
- **Manejo de Errores**: Mensajes descriptivos y validaciones exhaustivas

## 📁 Estructura del Proyecto

```
arrays/
├── 📄 setOperations.js      # Funciones principales de operaciones
├── 🧪 setOperations.test.js # Tests unitarios completos
├── 🎯 main.js              # Programa principal con ejemplos y benchmarks
├── 📦 package.json         # Configuración del proyecto y scripts
├── 📚 README.md            # Documentación completa del proyecto
└── 🚫 .gitignore           # Archivos a ignorar en Git
```

## 🛠️ Requisitos del Sistema

### Requisitos Mínimos
- **Node.js**: Versión 14.0.0 o superior
- **NPM**: Incluido con Node.js (versión 6.0.0+)
- **Sistema Operativo**: Windows, macOS, o Linux

### Requisitos Recomendados
- **Node.js**: Versión 18.0.0 o superior (para mejor rendimiento)
- **RAM**: Mínimo 512MB disponible
- **Espacio en Disco**: Mínimo 10MB

## 📦 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tuusuario/set-operations.git
cd set-operations
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Verificar la Instalación
```bash
node --version
npm --version
```

## 🎯 Uso del Programa

### Ejecutar el Programa Principal
```bash
npm start
# o
node main.js
```

### Ejecutar los Tests Unitarios
```bash
npm test
# o
node setOperations.test.js
```

### Modo Desarrollo (con auto-recarga)
```bash
npm run dev
```

### Ejecutar Tests de Rendimiento
```bash
node main.js --performance
```

## 🔧 API de Funciones - Documentación Completa

### Operaciones Principales

#### `unionAll(arrayA, arrayB)`
Combina dos arrays incluyendo todos los elementos (con duplicados).

**Parámetros:**
- `arrayA` (Array): Primer array de números enteros
- `arrayB` (Array): Segundo array de números enteros

**Retorna:** Array con todos los elementos de ambos arrays

**Ejemplo:**
```javascript
const { unionAll } = require('./setOperations');

const result = unionAll([1, 2, 3], [3, 4, 5]);
console.log(result); // [1, 2, 3, 3, 4, 5]

// Con duplicados en ambos arrays
const result2 = unionAll([1, 1, 2], [2, 2, 3]);
console.log(result2); // [1, 1, 2, 2, 2, 3]
```

#### `union(arrayA, arrayB)`
Combina dos arrays eliminando duplicados.

**Parámetros:**
- `arrayA` (Array): Primer array de números enteros
- `arrayB` (Array): Segundo array de números enteros

**Retorna:** Array con elementos únicos de ambos arrays

**Ejemplo:**
```javascript
const { union } = require('./setOperations');

const result = union([1, 2, 3], [3, 4, 5]);
console.log(result); // [1, 2, 3, 4, 5]

// Con duplicados en ambos arrays
const result2 = union([1, 1, 2], [2, 2, 3]);
console.log(result2); // [1, 2, 3]
```

#### `intersection(arrayA, arrayB)`
Encuentra elementos comunes entre dos arrays.

**Parámetros:**
- `arrayA` (Array): Primer array de números enteros
- `arrayB` (Array): Segundo array de números enteros

**Retorna:** Array con elementos que están en ambos arrays

**Ejemplo:**
```javascript
const { intersection } = require('./setOperations');

const result = intersection([1, 2, 3, 4], [3, 4, 5, 6]);
console.log(result); // [3, 4]

// Sin elementos comunes
const result2 = intersection([1, 2, 3], [4, 5, 6]);
console.log(result2); // []
```

#### `differenceAB(arrayA, arrayB)`
Elementos que están en A pero no en B.

**Parámetros:**
- `arrayA` (Array): Primer array de números enteros
- `arrayB` (Array): Segundo array de números enteros

**Retorna:** Array con elementos únicos de A que no están en B

**Ejemplo:**
```javascript
const { differenceAB } = require('./setOperations');

const result = differenceAB([1, 2, 3, 4], [3, 4, 5, 6]);
console.log(result); // [1, 2]

// Con duplicados
const result2 = differenceAB([1, 2, 2, 3], [2, 3, 4]);
console.log(result2); // [1] (los duplicados se eliminan)
```

#### `differenceBA(arrayA, arrayB)`
Elementos que están en B pero no en A.

**Parámetros:**
- `arrayA` (Array): Primer array de números enteros
- `arrayB` (Array): Segundo array de números enteros

**Retorna:** Array con elementos únicos de B que no están en A

**Ejemplo:**
```javascript
const { differenceBA } = require('./setOperations');

const result = differenceBA([1, 2, 3, 4], [3, 4, 5, 6]);
console.log(result); // [5, 6]

// Con duplicados
const result2 = differenceBA([1, 2, 3], [2, 2, 3, 4]);
console.log(result2); // [4] (los duplicados se eliminan)
```

### Funciones Auxiliares

#### `arraysEqual(arrayA, arrayB)`
Verifica si dos arrays son iguales (mismos elementos en el mismo orden).

**Parámetros:**
- `arrayA` (Array): Primer array
- `arrayB` (Array): Segundo array

**Retorna:** Boolean indicando si los arrays son iguales

**Ejemplo:**
```javascript
const { arraysEqual } = require('./setOperations');

console.log(arraysEqual([1, 2, 3], [1, 2, 3])); // true
console.log(arraysEqual([1, 2, 3], [3, 2, 1])); // false
console.log(arraysEqual([1, 2], [1, 2, 3])); // false
```

#### `every(array, predicate)`
Verifica si todos los elementos de un array cumplen una condición específica.

**Parámetros:**
- `array` (Array): Array de números a verificar
- `predicate` (Function): Función que define la condición a cumplir

**Retorna:** Boolean indicando si todos los elementos cumplen la condición

**Ejemplo:**
```javascript
const { every } = require('./setOperations');

// Verificar si todos son pares
const result = every([2, 4, 6, 8], num => num % 2 === 0);
console.log(result); // true

// Verificar si todos son mayores que 10
const result2 = every([15, 20, 25], num => num > 10);
console.log(result2); // true

// Verificar si todos son negativos
const result3 = every([-5, -3, 0], num => num < 0);
console.log(result3); // false (el 0 no es negativo)

// Con array vacío (siempre retorna true)
const result4 = every([], num => num > 0);
console.log(result4); // true
```

#### `sortArray(array)`
Ordena un array de números de menor a mayor.

**Parámetros:**
- `array` (Array): Array de números a ordenar

**Retorna:** Array ordenado de menor a mayor

**Ejemplo:**
```javascript
const { sortArray } = require('./setOperations');

const result = sortArray([3, 1, 4, 1, 5, 9, 2, 6]);
console.log(result); // [1, 1, 2, 3, 4, 5, 6, 9]

// Con números negativos
const result2 = sortArray([-5, 3, -1, 0, 2]);
console.log(result2); // [-5, -1, 0, 2, 3]
```

## 📝 Ejemplos de Uso Avanzados

### Ejemplo 1: Análisis de Datos
```javascript
const { union, intersection, differenceAB, differenceBA } = require('./setOperations');

// Datos de dos encuestas
const encuestaA = [18, 25, 30, 35, 40, 45, 50, 55, 60];
const encuestaB = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65];

// Análisis de respuestas
const todasLasEdades = union(encuestaA, encuestaB);
const edadesComunes = intersection(encuestaA, encuestaB);
const soloEncuestaA = differenceAB(encuestaA, encuestaB);
const soloEncuestaB = differenceBA(encuestaA, encuestaB);

console.log('Todas las edades:', todasLasEdades);
console.log('Edades en ambas encuestas:', edadesComunes);
console.log('Solo en encuesta A:', soloEncuestaA);
console.log('Solo en encuesta B:', soloEncuestaB);
```

### Ejemplo 2: Validación de Listas
```javascript
const { union, intersection } = require('./setOperations');

// Listas de productos
const productosDisponibles = [1001, 1002, 1003, 1004, 1005];
const productosSolicitados = [1002, 1003, 1006, 1007];

// Verificar disponibilidad
const productosDisponiblesParaVenta = intersection(productosDisponibles, productosSolicitados);
const productosNoDisponibles = differenceAB(productosSolicitados, productosDisponibles);

console.log('Productos disponibles para venta:', productosDisponiblesParaVenta);
console.log('Productos no disponibles:', productosNoDisponibles);

if (productosNoDisponibles.length > 0) {
    console.log('⚠️ Algunos productos no están disponibles');
}
```

### Ejemplo 3: Operaciones con Arrays Vacíos
```javascript
const { union, intersection, differenceAB } = require('./setOperations');

const emptyArray = [];
const numbers = [1, 2, 3, 4, 5];

// Operaciones con arrays vacíos
console.log('Unión con array vacío:', union(emptyArray, numbers)); // [1, 2, 3, 4, 5]
console.log('Intersección con array vacío:', intersection(numbers, emptyArray)); // []
console.log('Diferencia con array vacío:', differenceAB(numbers, emptyArray)); // [1, 2, 3, 4, 5]
```

### Ejemplo 4: Números Negativos y Cero
```javascript
const { union, intersection } = require('./setOperations');

const negativeNumbers = [-5, -3, -1, 0, 1, 3, 5];
const positiveNumbers = [0, 2, 4, 6, 8];

// Operaciones con números negativos
const allNumbers = union(negativeNumbers, positiveNumbers);
const zeroAndPositive = intersection(negativeNumbers, positiveNumbers);

console.log('Todos los números:', allNumbers);
console.log('Números en ambos conjuntos:', zeroAndPositive); // [0]
```

### Ejemplo 5: Validación con Función Every
```javascript
const { every } = require('./setOperations');

// Validar calificaciones de estudiantes
const calificaciones = [85, 92, 78, 90, 88];

// Verificar si todos aprobaron (nota >= 70)
const todosAprobaron = every(calificaciones, nota => nota >= 70);
console.log('¿Todos aprobaron?', todosAprobaron); // true

// Verificar si todos tienen excelencia (nota >= 90)
const todosExcelencia = every(calificaciones, nota => nota >= 90);
console.log('¿Todos tienen excelencia?', todosExcelencia); // false

// Validar códigos de producto
const codigosProducto = [1001, 1002, 1003, 1004];
const codigosValidos = every(codigosProducto, codigo => codigo >= 1000 && codigo <= 9999);
console.log('¿Todos los códigos son válidos?', codigosValidos); // true
```

## ⚠️ Validaciones y Manejo de Errores

### Validaciones Implementadas

El programa incluye validaciones robustas en múltiples niveles:

#### 1. Validación de Tipos de Parámetros
```javascript
if (!Array.isArray(arrayA) || !Array.isArray(arrayB)) {
    throw new Error('Los parámetros deben ser arrays');
}
```

#### 2. Validación de Tipos de Elementos
```javascript
const validateArray = (arr) => {
    return arr.every(num => Number.isInteger(num) && Number.isFinite(num));
};
```

#### 3. Validación de Valores Especiales
- ✅ **Acepta**: Números enteros positivos, negativos y cero
- ❌ **Rechaza**: NaN, Infinity, -Infinity, números decimales, strings, objetos

### Mensajes de Error Descriptivos

```javascript
// Ejemplos de errores que puedes encontrar:
try {
    union("no es un array", [1, 2, 3]);
} catch (error) {
    console.log(error.message); // "Los parámetros deben ser arrays"
}

try {
    union([1, 2, 3.5], [4, 5, 6]);
} catch (error) {
    console.log(error.message); // "Todos los elementos deben ser números reales enteros"
}
```

## 🧪 Tests y Cobertura

### Estructura de Tests

El proyecto incluye tests unitarios completos organizados por funcionalidad:

#### Tests de Operaciones Básicas
- ✅ Union All con arrays normales
- ✅ Union con arrays normales
- ✅ Intersección con arrays normales
- ✅ Diferencia A-B con arrays normales
- ✅ Diferencia B-A con arrays normales

#### Tests de Casos Especiales
- ✅ Operaciones con arrays vacíos
- ✅ Operaciones con duplicados
- ✅ Operaciones con números negativos
- ✅ Operaciones con arrays de un solo elemento

#### Tests de Validación
- ✅ Validación de parámetros no arrays
- ✅ Validación de elementos no numéricos
- ✅ Validación de números decimales
- ✅ Validación de NaN e Infinity

#### Tests de Funciones Auxiliares
- ✅ Comparación de arrays
- ✅ Ordenamiento de arrays
- ✅ Validación con función every
- ✅ Arrays vacíos y casos límite

### Ejecutar Tests Específicos

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con más detalle
node setOperations.test.js --verbose

# Ejecutar tests de una función específica
node setOperations.test.js --filter="union"
```

## 📊 Análisis de Rendimiento

### Tests de Performance Incluidos

El programa incluye tests de rendimiento automáticos que miden:

- **Tiempo de ejecución** para diferentes tamaños de arrays
- **Uso de memoria** durante las operaciones
- **Escalabilidad** con arrays grandes

### Resultados de Performance

```bash
# Ejecutar tests de rendimiento
node main.js

# Salida típica:
# ⚡ Test de Performance - Union
# Array de 100 elementos: 0.123ms
# Array de 1,000 elementos: 1.456ms
# Array de 10,000 elementos: 15.789ms
```

### Optimizaciones Implementadas

- **Uso de Set**: Para operaciones de intersección y diferencia
- **Filtrado eficiente**: Con métodos nativos de Array
- **Validación temprana**: Para evitar procesamiento innecesario
- **Manejo de memoria**: Sin creación de arrays intermedios innecesarios

## 🔍 Casos de Uso Reales

### 1. Análisis de Datos y Estadísticas
- Comparar resultados de encuestas
- Analizar superposición de conjuntos de datos
- Identificar elementos únicos en datasets

### 2. Sistemas de Inventario
- Verificar disponibilidad de productos
- Identificar productos faltantes
- Gestionar listas de productos

### 3. Validación de Formularios
- Verificar campos obligatorios
- Comparar listas de permisos
- Validar configuraciones

### 4. Análisis de Redes Sociales
- Encontrar amigos en común
- Identificar usuarios únicos
- Analizar superposición de intereses

### 5. Procesamiento de Imágenes
- Comparar listas de píxeles
- Identificar colores únicos
- Analizar superposición de áreas

## 🚧 Limitaciones y Consideraciones

### Limitaciones Técnicas
- **Tipo de datos**: Solo números reales enteros
- **Estructura**: No soporta arrays anidados
- **Orden**: Las operaciones mantienen el orden original
- **Tamaño**: Para arrays muy grandes (>100,000 elementos), considerar optimizaciones

### Limitaciones Matemáticas
- **Conjuntos finitos**: Solo maneja conjuntos finitos
- **Números reales**: Limitado a enteros (no decimales)
- **Operaciones básicas**: No incluye operaciones avanzadas como complemento universal

### Consideraciones de Rendimiento
- **Arrays pequeños** (<1,000 elementos): Rendimiento óptimo
- **Arrays medianos** (1,000-100,000 elementos): Rendimiento aceptable
- **Arrays grandes** (>100,000 elementos): Considerar optimizaciones

## 🚀 Optimizaciones Futuras

### Mejoras Planificadas
- [ ] Soporte para números decimales
- [ ] Operaciones con arrays anidados
- [ ] Implementación de algoritmos más eficientes para arrays grandes
- [ ] Soporte para operaciones asíncronas
- [ ] Cache de resultados para operaciones repetitivas

### Optimizaciones de Rendimiento
- [ ] Implementación de algoritmos paralelos
- [ ] Uso de Web Workers para operaciones pesadas
- [ ] Lazy evaluation para operaciones complejas
- [ ] Compresión de datos para arrays grandes

## 🐛 Troubleshooting

### Problemas Comunes y Soluciones

#### Error: "Los parámetros deben ser arrays"
**Causa:** Se pasó un parámetro que no es un array
**Solución:** Verificar que ambos parámetros sean arrays

```javascript
// ❌ Incorrecto
union("string", [1, 2, 3]);

// ✅ Correcto
union([1, 2, 3], [4, 5, 6]);
```

#### Error: "Todos los elementos deben ser números reales enteros"
**Causa:** El array contiene elementos no numéricos o decimales
**Solución:** Verificar que todos los elementos sean números enteros

```javascript
// ❌ Incorrecto
union([1, 2, 3.5], [4, 5, 6]);

// ✅ Correcto
union([1, 2, 3], [4, 5, 6]);
```

#### Performance lento con arrays grandes
**Causa:** Arrays muy grandes pueden ser lentos de procesar
**Solución:** Considerar dividir en chunks o usar optimizaciones

```javascript
// Para arrays muy grandes, considerar procesamiento por chunks
const chunkSize = 10000;
const chunks = [];
for (let i = 0; i < largeArray.length; i += chunkSize) {
    chunks.push(largeArray.slice(i, i + chunkSize));
}
```

### Debugging

#### Habilitar Logs Detallados
```javascript
// Agregar logs para debugging
console.log('Array A:', arrayA);
console.log('Array B:', arrayB);
console.log('Resultado:', result);
```

#### Verificar Tipos de Datos
```javascript
// Verificar tipos antes de operaciones
console.log('Tipo de arrayA:', typeof arrayA, Array.isArray(arrayA));
console.log('Tipo de arrayB:', typeof arrayB, Array.isArray(arrayB));
```

## 🤝 Contribuciones

### Cómo Contribuir

Las contribuciones son bienvenidas y apreciadas. Por favor sigue estos pasos:

1. **Fork el proyecto** en GitHub
2. **Crea una rama** para tu feature: `git checkout -b feature/nueva-funcionalidad`
3. **Commit tus cambios**: `git commit -m 'Agregar nueva funcionalidad'`
4. **Push a la rama**: `git push origin feature/nueva-funcionalidad`
5. **Abre un Pull Request** con descripción detallada

### Guías de Contribución

- **Código**: Sigue las convenciones de JavaScript existentes
- **Tests**: Agrega tests para nuevas funcionalidades
- **Documentación**: Actualiza la documentación según sea necesario
- **Commits**: Usa mensajes de commit descriptivos

### Áreas de Mejora

- [ ] Nuevas operaciones de conjuntos
- [ ] Optimizaciones de rendimiento
- [ ] Mejoras en la validación
- [ ] Soporte para más tipos de datos
- [ ] Tests adicionales
- [ ] Documentación en otros idiomas

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Ver el archivo `LICENSE` para más detalles.

```
MIT License

Copyright (c) 2024 Tu Nombre

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👨‍💻 Autor y Contacto

Ing. Esp. EDISON SALINAS CAMACHO - [ing.edison.inc@gmail.com]

- **GitHub**: [@ing-edison-inc](https://github.coming.edison.inc)
- **LinkedIn**: [Ing.edison.inc](https://ing.edison.inggmail.com/in/ing.edison.inc)


## 🙏 Agradecimientos

- **Comunidad de JavaScript** por el ecosistema robusto
- **Contribuidores de Node.js** por la plataforma de ejecución
- **Matemáticos** que desarrollaron la teoría de conjuntos
- **Contribuidores del proyecto** por sus ideas y mejoras
- **Usuarios** por el feedback y reportes de bugs

## 📚 Recursos Adicionales

### Documentación Relacionada
- [MDN Web Docs - Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN Web Docs - Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [Teoría de Conjuntos](https://es.wikipedia.org/wiki/Teor%C3%ADa_de_conjuntos)

### Herramientas Relacionadas
- [Lodash](https://lodash.com/) - Biblioteca de utilidades para JavaScript
- [Ramda](https://ramdajs.com/) - Biblioteca funcional para JavaScript
- [Underscore.js](https://underscorejs.org/) - Utilidades para JavaScript

### Proyectos Similares
- [Set Operations](https://github.com/search?q=set+operations+javascript)
- [Array Utilities](https://github.com/search?q=array+utilities+javascript)
- [Mathematical Libraries](https://github.com/search?q=mathematical+libraries+javascript)

---

## 🎯 Estado del Proyecto

**Versión Actual**: 1.0.0  
**Última Actualización**: Diciembre 2024  
**Estado**: ✅ Estable y listo para producción  
**Mantenimiento**: Activo  

---

**Nota Importante**: Este proyecto es educativo y está diseñado para demostrar conceptos de programación y matemáticas. Para uso en producción, considerar optimizaciones adicionales, validaciones más robustas, y tests de integración más extensos.

**⭐ Si este proyecto te ha sido útil, por favor dale una estrella en GitHub!**
