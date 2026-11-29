---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Instrucción)

### Formato

**arrayadd** [variable](./variables.md) , [expresión](./expressions.md)\
**arrayadd** [variable](./variables.md) , [expresión](./expressions.md) , [expresión](./expressions.md) ...\
**arrayadd** [variable](./variables.md) , [array](./arrays.md)

El array también puede escribirse como [variable](./variables.md)\[\].

### Descripción

Añade valores al final de un array y lo hace más grande. Todo lo que ya estaba en el array se queda donde estaba.

- **Dos o más valores** se añaden como una fila nueva al final de un array de dos dimensiones. Tiene que haber tantos valores como columnas tiene el array.
- **Un solo valor** añadido a un array de una dimensión lo alarga en un elemento, de modo que una lista puede crecer elemento a elemento.
- **Un array** puede darse en lugar de los valores. Un array de una dimensión se usa como una fila de valores, así que `arrayadd points, {x, y}` hace lo mismo que `arrayadd points, x, y`. Un array de dos dimensiones añade todas sus filas, una detrás de otra.

Si la variable todavía no contiene nada, ArrayAdd la convierte en un array con la forma de lo que se añade. Así se puede construir una tabla o una lista dentro de un bucle sin hacer antes un [Dim](./dim.md).

Un array de una dimensión se guarda como un array de dos dimensiones con una sola fila. Por eso, añadirle dos o más valores añade una segunda fila, y la lista tiene que tener exactamente esa longitud: `arrayadd a, 3, 4` convierte `{1, 2}` en un array de 2 por 2. Para alargar una lista en varios elementos, añádelos de uno en uno.

#### Errores

Una fila con un número de valores distinto del número de columnas del array provoca el error 14 (ERROR_ARRAYNITEMS), y el array queda como estaba. Añadir a un [Map](./map.md), o a una variable que contiene un único valor en lugar de un array, provoca el error 84 (ERROR_EXPECTEDARRAY). Los dos pueden capturarse con [Try](./try.md) u [OnError](./onerror.md).

### Ejemplo

    # una tabla de puntos, construida fila a fila
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # una lista, elemento a elemento
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "error " + lasterror
    end try

mostrará

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    error 14

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3.1   | Nuevo en esta versión  |
