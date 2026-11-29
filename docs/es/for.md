---
title: "For"
sidebar_label: "For"
---

## For / Next (Instrucción)

### Formato

**for** [variable](./variables.md) = [expresión_inicial](./numericexpressions.md) **to** [expresión_final](./numericexpressions.md) \[ **step** [expresión_paso](./numericexpressions.md) \]\
(tab)[instrucción(es)](./programsyntax.md)\
**next** [variable](./variables.md)

### Descripción

Las instrucciones FOR y NEXT se usan juntas para ejecutar una instrucción o un grupo de instrucciones un número determinado de veces. La primera vez que se llega a FOR, la variable toma el valor de [expresión_inicial](./numericexpressions.md).\
Después de cada NEXT, la variable aumenta en 1 (por defecto), o en [expresión_paso](./numericexpressions.md) si se usa el STEP opcional, hasta que la variable es mayor que [expresión_final](./numericexpressions.md) con pasos positivos, o menor que [expresión_final](./numericexpressions.md) con pasos negativos.

### Ejemplo

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

muestra

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                                                         |
|---------|---------------------------------------------------------|
| 2.0.0.0 | La variable de la instrucción Next pasa a ser opcional  |
