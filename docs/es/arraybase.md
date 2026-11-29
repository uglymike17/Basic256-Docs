---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Instrucción)

### Formato

**arraybase** [0 o 1](./integerexpressions.md)\
**array base** [0 o 1](./integerexpressions.md)

### Descripción

Por defecto, para acceder a los valores de un array se usa como índice un entero que va de 0 a la longitud del array menos uno. Este comportamiento puede cambiarse con la instrucción arraybase. Puedes indicar un cero (indexación por defecto) o un 1, para que los índices empiecen en 1 y lleguen hasta la longitud del array.

### Ejemplo

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Función)

### Formato

**getarraybase**\
**getarraybase** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve la base de array que está en vigor —0 o 1—, tal como la estableció la instrucción [ArrayBase](./arraybase.md). El valor por defecto es 0.

Es útil en una [Function](./function.md), una [Subroutine](./subroutine.md) o un [módulo](./modules.md) que deba indexar los arrays correctamente sea cual sea la base que haya elegido el programa que lo llama.

### Ejemplo

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

mostrará

    indexing starts at 0
    indexing starts at 1

### Véase también

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Nuevo en esta versión  |
