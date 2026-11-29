---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Instrucción)

### Formato

**for each** [variable](./variables.md) **in** [array](./arrays.md)\
(tab)[instrucción(es)](./programsyntax.md)\
**next** [variable](./variables.md)

**for each** [clave](./variables.md) **in** [map](./maps.md)\
(tab)[instrucción(es)](./programsyntax.md)\
**next** [variable](./variables.md)

**for each** [clave](./variables.md) **-\>** [valor](./variables.md) **in** [map](./maps.md)\
(tab)[instrucción(es)](./programsyntax.md)\
**next** [variable](./variables.md)

### Descripción

Las instrucciones FOR EACH y NEXT sirven para recorrer los elementos de una lista, de un array o de un map. Cada elemento se devuelve en la variable.

Si el array es de dos dimensiones, se recorre por las columnas de la fila uno, luego de la fila dos…

### Ejemplo

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

muestra

    1
    2
    3
    4
    a
    b
    c

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Nuevo en esta versión  |
