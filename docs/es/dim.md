---
title: "Dim"
sidebar_label: "Dim"
---

## Dim (Instrucción)

### Formato

#### Crear un array de una dimensión

**dim** [variable](./variables.md) ( [tamaño_del_array](./integerexpressions.md) )\
**dim** [variable](./variables.md) ( [tamaño_del_array](./integerexpressions.md) ) **fill** [expresión](./expressions.md)\
**dim** [variable](./variables.md) \[ [tamaño_del_array](./integerexpressions.md) \]\
**dim** [variable](./variables.md) \[ [tamaño_del_array](./integerexpressions.md) \] **fill** [expresión](./expressions.md)

#### Crear un array de dos dimensiones

**dim** [variable](./variables.md) ( [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md))\
**dim** [variable](./variables.md) ( [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)) **fill** [expresión](./expressions.md)\
**dim** [variable](./variables.md) \[ [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)\]\
**dim** [variable](./variables.md) \[ [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)\] **fill** [expresión](./expressions.md)

#### Usar una lista para crear y rellenar un array

**dim** [variable](./variables.md) = [{ lista ... }](./lists.md)\
**dim** [variable](./variables.md)\[\] = [{ lista ... }](./lists.md)\
**dim** [variable](./variables.md) = [{ { lista ... }, { lista ... } ... }](./lists.md)\
**dim** [variable](./variables.md)\[\] = [{ { lista ... }, { lista ... } ... }](./lists.md)

#### Copiar un array en otro

**dim** [variable](./variables.md) = [variable](./variables.md)\[\]\
**dim** [variable](./variables.md)\[\] = [variable](./variables.md)\[\]

#### Rellenar un array existente con un solo valor

**dim** [variable](./variables.md) **fill** [expresión](./expressions.md)\
**dim** [variable](./variables.md)\[\] **fill** [expresión](./expressions.md)

### Descripción

Devuelve un array nuevo de una dimensión y de longitud *entero*, o un array de dos dimensiones al que se accede por *fila* y *columna*. Cada elemento recibe un valor inicial, de modo que puede leerse enseguida: una variable cuyo nombre termina en **$** se rellena con la cadena vacía, y cualquier otra variable con el número entero 0. Puedes añadir la opción fill para rellenar todos los elementos con un valor propio.\
El primer elemento de un array tiene el índice 0 (cero). Los índices van de 0 a longitud-1.

La instrucción **dim** también sirve para crear un array nuevo que es un duplicado de otro array. La forma “DIM var = var” lo hace dimensionando un array nuevo en memoria y copiando todos los datos del array original.

### Ejemplo

    dim z = {1, 2, 3, 4, 5}
    print z[0] + " " + z[4]

mostrará

    1 5

### Segundo ejemplo

    dim c(4)
    c[0] = "cow"
    c[1] = "brown"
    c[2] = "how"
    c[3] = "now"
    print c[2] + " " + c[3] + " ";
    print c[1] + " " + c[0] + "?"

mostrará

    how now brown cow?

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historial

|            |                                                              |
|------------|--------------------------------------------------------------|
| 1.99.99.55 | Se ordenó la documentación y se añadió la copia de arrays.   |
| 1.99.99.56 | Se añadió la cláusula fill                                   |
| 1.99.99.57 | Se añadieron más opciones de fill                            |
| 1.99.99.72 | se añadió el \[\] al asignar un array a partir de otro       |
| 2.1        | los elementos se rellenan con 0 (o "" en un nombre con $) en lugar de quedar sin asignar |
