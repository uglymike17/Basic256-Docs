---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Operador)

### Formato

[vectorA](./arrays.md) **cross** [vectorB](./arrays.md)

devuelve un [array](./arrays.md) cuando los dos vectores tienen tres elementos, y una [expresión_flotante](./floatexpressions.md) o una [expresión_entera](./integerexpressions.md) cuando los dos tienen dos.

### Descripción

Devuelve el producto vectorial de dos vectores guardados en [arrays](./arrays.md).

Cuando los dos vectores tienen **tres** elementos, la respuesta es el vector perpendicular a los dos, y toma la forma del vector de la izquierda: si entra una fila sale una fila, si entra una columna sale una columna.

Cuando los dos vectores tienen **dos** elementos, la respuesta es un solo número: el que sería el tercer elemento de la respuesta en tres dimensiones. Su signo indica en qué sentido giran los dos vectores, y así es como un programa en dos dimensiones calcula un momento de fuerza, un orden de recorrido o en qué lado de una línea queda un punto. Vale cero cuando los dos vectores son paralelos.

Los dos vectores deben tener el mismo número de elementos, y ese número debe ser dos o tres. Si todos los elementos de los dos son números enteros, la respuesta está formada por números enteros.

**cross** tiene más prioridad que **[dot](./dot.md)**, así que `a cross b dot c` es `(a cross b) dot c` y `a dot b cross c` es `a dot (b cross c)`.

### Ejemplo

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

mostrará

    -3,6,-3
    0
    -2
    0

El cero de la segunda línea se debe a que el producto vectorial es perpendicular a los vectores que lo forman, y el de la última a que los dos vectores son paralelos.

### Errores

| Error | Causa |
|----|----|
| 136 | Un operando no es un array. |
| 137 | Los dos vectores tienen distinto número de elementos. |
| 138 | Los vectores no tienen ni dos ni tres elementos. |
| 139 | A un elemento del vector nunca se le ha dado un valor. |

### Véase también

[Arrays](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Operadores vectoriales](./vectoroperators.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
