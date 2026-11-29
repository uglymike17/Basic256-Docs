---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Instrucción)

### Formato

**do**\
(tab)[instrucción(es)](./programsyntax.md)\
**until** [expresión_booleana](./booleanexpressions.md)

### Descripción

Ejecuta las [instrucciones](./programsyntax.md) que hay dentro del bucle do hasta que la [expresión_booleana](./booleanexpressions.md) sea verdadera. Do / Until ejecuta las instrucciones una o más veces. La comprobación se hace después de cada ejecución del código del bucle.

### Ejemplo

    t = 1
    do
      print t
      t = t + 1
    until t > 5

mostrará

    1
    2
    3
    4
    5

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.4g | Nuevo en esta versión  |
