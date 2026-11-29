---
title: "Case"
sidebar_label: "Case"
---

## Begin Case / Case / End Case (Instrucción)

### Formato

**begin case**\
(tab)**case** [expresión_booleana](./booleanexpressions.md)\
(tab)(tab)[instrucción(es)](./programsyntax.md)\
(tab)**case** [expresión_booleana](./booleanexpressions.md)\
(tab)(tab)[instrucción(es)](./programsyntax.md)\
(tab)**else**\
(tab)(tab)[instrucción(es)](./programsyntax.md)\
**end case**

### Descripción

La estructura **case** permite al programador comprobar varias condiciones. Solo se ejecuta la primera condición verdadera y todas las demás se saltan. Si hay un **else** opcional como última condición, se ejecuta cuando no se cumple ninguna de las otras.

### Ejemplo

    for t = 1 to 10
       begin case
          case t < 3
             print t + " is less than 3"
          case t < 7
             print t + " is less than 7 but 3 or larger"
          else
             print t +  " is 7 or larger"
       end case
    next t

muestra:

    1 is less than 3
    2 is less than 3
    3 is less than 7 but 3 or larger
    4 is less than 7 but 3 or larger
    5 is less than 7 but 3 or larger
    6 is less than 7 but 3 or larger
    7 is 7 or larger
    8 is 7 or larger
    9 is 7 or larger
    10 is 7 or larger

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                        |
|---------|------------------------|
| 1.0.0.9 | Nuevo en esta versión  |
