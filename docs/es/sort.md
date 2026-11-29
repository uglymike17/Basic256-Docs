---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Instrucción)

### Formato

#### Ordenar un array de una dimensión

**sort** [variable](./variables.md)\
**sort** [variable](./variables.md) , *opciones*

#### Ordenar las filas de un array de dos dimensiones

**sort** [variable](./variables.md) , [columna](./integerexpressions.md)\
**sort** [variable](./variables.md) , [columna](./integerexpressions.md) , *opciones*

donde *opciones* es una o varias de **ascending**, **descending** e **ignorecase**, separadas por comas, en cualquier orden. El array también puede escribirse como [variable](./variables.md)\[\].

### Descripción

Ordena un array sobre sí mismo: el propio array queda ordenado y no se devuelve nada.

En un array de una dimensión se ordenan sus elementos. En un array de dos dimensiones se ordenan sus filas, usando como clave los valores de una columna: cada fila se mueve entera, así que un registro guardado en una fila no se separa. La columna se cuenta a partir de [ArrayBase](./arraybase.md), como cualquier otro índice. Si no se indica columna, se usa la primera.

Las opciones son:

| Opción | Significado |
|--------|---------|
| **ascending** | De menor a mayor. Es el valor por defecto, así que solo hace falta escribirla para que un programa se lea mejor. |
| **descending** | De mayor a menor. |
| **ignorecase** | Compara las cadenas sin tener en cuenta mayúsculas y minúsculas, así que "apple" va antes que "Banana". Sin ella, todas las mayúsculas van antes que todas las minúsculas. |

No pueden darse a la vez **ascending** y **descending**, y ninguna opción puede darse dos veces; cualquiera de las dos cosas es un error al compilar el programa.

#### Qué va antes que qué

- Los números se comparan por su valor, enteros y decimales juntos.
- Las cadenas se comparan letra a letra. Una cadena de dígitos como "10" sigue siendo una cadena y no se compara como el número 10.
- Todos los números van antes que todas las cadenas. Descending lo invierte, así que las cadenas van primero.
- Los elementos que no tienen valor, porque se borraron con [Unassign](./unassign.md), siempre van al final, en orden ascendente o descendente.

#### Ordenar por más de una columna

La ordenación es estable: las filas cuyas claves son iguales conservan el orden que tenían antes. Esto significa que una tabla puede ordenarse por dos columnas ordenándola dos veces, primero por la columna menos importante y después por la más importante. En el ejemplo de abajo, los jugadores se ordenan por nombre y después por puntuación, así que los que tienen la misma puntuación salen en orden de nombre.

#### Errores

Ordenar un [Map](./map.md), o una variable que contiene un único valor en lugar de un array, provoca el error 84 (ERROR_EXPECTEDARRAY). Una columna que no está en el array provoca el error 15 (ERROR_ARRAYINDEX). Los dos pueden capturarse con [Try](./try.md) u [OnError](./onerror.md).

### Ejemplo

    names = {"pear", "apple", "Fig", "banana"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # un array de dos dimensiones: cada fila es un jugador y su puntuación
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # la puntuación más alta primero; los empatados quedan en orden de nombre
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

mostrará

    Fig, apple, banana, pear
    apple, banana, Fig, pear
    pear, Fig, banana, apple
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3.0   | Nuevo en esta versión  |
