---
title: "Redim"
sidebar_label: "Redim"
---

## Redim (Instrucción)

### Formato

**redim** [variable_array](./arrays.md) ( *entero* )\
**redim** [variable_array](./arrays.md) ( *entero* ) **fill** [expresión](./expressions.md)\
**redim** [variable_array](./arrays.md) \[ *entero* \]\
**redim** [variable_array](./arrays.md) \[ *entero* \] **fill** [expresión](./expressions.md)
**redim** [variable_array](./arrays.md) ( [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md))\
**redim** [variable_array](./arrays.md) ( [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)) **fill** [expresión](./expressions.md)\
**redim** [variable_array](./arrays.md) \[ [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)\]\
**redim** [variable_array](./arrays.md) \[ [número_de_filas](./integerexpressions.md) , [número_de_columnas](./integerexpressions.md)\] **fill** [expresión](./expressions.md)\

### Descripción

Cambia el tamaño de un array creado antes, conservando los datos. Si el array se agranda, los elementos nuevos reciben un valor inicial para que puedan leerse enseguida: la cadena vacía si el nombre de la variable termina en **$**, y el número entero 0 para cualquier otra variable. Añade la cláusula fill para darles un valor inicial propio. En los dos casos, el relleno solo llega a los elementos nuevos, así que los valores que ya había en el array siempre se conservan. Si el array se reduce, se pierden los elementos recortados del final.

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historial

|            |                                                        |
|------------|--------------------------------------------------------|
| 0.9.5t     | Nuevo en esta versión                                  |
| 1.99.99.57 | Se añadió fill para los elementos sin asignar          |
| 2.1        | los elementos nuevos se rellenan con 0 (o "" en un nombre con $) en lugar de quedar sin asignar |
