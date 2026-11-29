---
title: "Arrays"
sidebar_label: "Arrays"
---

## Arrays

Los arrays se crean con la instrucción [DIM](./dim.md) y se redimensionan con [REDIM](./redim.md). Pueden contener datos numéricos o cadenas. Para acceder a un elemento concreto de un array se usan corchetes con la posición entera del elemento, empezando por cero. Los arrays también pueden dimensionarse y usarse con dos dimensiones.\
La [longitud de un array](./arraylength.md) puede obtenerse añadiendo \[?\] \[?,\] o \[,?\] al final de la variable del array.

Por defecto, los arrays se indexan con un entero entre 0 y longitud_del_array-1. Si quieres, puedes cambiar el índice para que vaya de 1 a longitud_del_array con la instrucción [ArrayBase](./arraybase.md).

### Asignar valores a un array

Hay cinco maneras de asignar valores a un array:

1\. Usar la instrucción [Dim](./dim.md) para reservar espacio para el array en la memoria del ordenador y luego asignar cada elemento por separado.

    dim a(10)
    for t = 0 to a[?]-1
        a[t] = t
    next t

2\. Usar una [lista](./lists.md) para crear y asignar un array.

    a = {{0,1,2},{3,4,5},{6,7,8}}

o

    b[] = {1,2,3,4}

Una lista puede repartirse en varias líneas, una fila por línea, y puede llevar un [comentario](./rem.md) dentro de las llaves.

    a = {{0,1,2},   # la fila de arriba
         {3,4,5},
         {6,7,8}}

3\. Usar la instrucción [Dim](./dim.md) para copiar un array existente en otro array.

    a = {1,2,3,4}
    dim b = a[]

4\. Usar las funciones [Explode](./explode.md) o [Explodex](./explodex.md) para dividir una cadena en un array.

    a = explode("how now brown cow"," ")

5\. Usar el operador de asignación [fill](./fill.md) (con o sin [dim](./dim.md)).

    dim c fill "stuff"
    dim e[] fill 0
    b fill ""
    a[] fill -1

### Aritmética de matrices

Un array de dos dimensiones puede verse como una matriz de filas por columnas, y las instrucciones [Mat](./mat.md) suman, restan, multiplican, trasponen e invierten arrays enteros con una sola instrucción.

### Pasar arrays de datos a funciones e instrucciones integradas

Cuando pasas un array de datos, por ejemplo a la instrucción [sound](./sound.md), puedes poner un par de corchetes vacíos \[\] después del nombre de la variable. Se añadió para evitar la confusión entre una variable normal y una variable que contiene un array de valores.

### Historial

|            |                                                                  |
|------------|------------------------------------------------------------------|
| 1.99.99.55 | se añadió la lógica de dim para copiar un array en otro          |
| 1.99.99.57 | se añadió el operador de asignación fill                         |
| 1.99.99.72 | se añadió la nota sobre el paso de arrays                        |
| 2.0.0.0    | Se añadió la posibilidad de cambiar la base de los arrays        |
| 2.1.2      | Las listas que asignan un array pueden ocupar varias líneas      |
