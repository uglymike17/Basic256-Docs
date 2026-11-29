---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Operador)

### Formato

[vectorA](./arrays.md) **dot** [vectorB](./arrays.md)

devuelve [expresión_flotante](./floatexpressions.md) o [expresión_entera](./integerexpressions.md) según el tipo de los elementos.

### Descripción

Devuelve el producto escalar de dos vectores: los dos [arrays](./arrays.md) multiplicados elemento a elemento y sumados. Vale cero exactamente cuando los dos vectores son perpendiculares.

Los dos vectores deben tener el mismo número de elementos, pero no hace falta que tengan la misma forma: una fila, una columna o lo que devuelva [Mat Trn](./mat.md) cuentan todos como vectores, porque los elementos se leen en el orden en que están guardados.

Si todos los elementos de los dos vectores son números enteros, la respuesta es un número entero; una fracción en cualquier lugar hace que la respuesta sea una fracción.

**dot** tiene más prioridad que una comparación y menos que **[cross](./cross.md)**, así que `a dot b cross c` es `a dot (b cross c)` y `a dot b = 0` es `(a dot b) = 0`.

### Ejemplo

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # el coseno del ángulo entre dos vectores
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

mostrará

    32
    25
    0

### Errores

| Error | Causa |
|----|----|
| 136 | Un operando no es un array. |
| 137 | Los dos vectores tienen distinto número de elementos. |
| 139 | A un elemento del vector nunca se le ha dado un valor. |

### Véase también

[Arrays](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Operadores vectoriales](./vectoroperators.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
