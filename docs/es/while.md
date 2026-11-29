---
title: "While"
sidebar_label: "While"
---

## While / End While (Instrucción)

### Formato

**while** [expresión_booleana](./booleanexpressions.md)\
(tab)[instrucción(es)](./programsyntax.md)\
**end while**

### Descripción

Ejecuta las [instrucciones](./programsyntax.md) que hay dentro del bucle while hasta que la [expresión_booleana](./booleanexpressions.md) sea falsa. While / End While ejecuta las instrucciones cero o más veces. La comprobación se hace antes de ejecutar el código del bucle.

### Ejemplo

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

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
