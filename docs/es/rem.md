---
title: "Rem"
sidebar_label: "Rem"
---

## Rem (Instrucción)

### Formato

**rem** *comentario*\
**\#** *comentario*

### Descripción

Comentario de línea. Una línea que empieza por REM (o por su forma abreviada \#) se ignora.

También puede escribirse un comentario dentro de las llaves { } de una [lista](./lists.md) o de una [lista de map](./maplist.md) que ocupe varias líneas, para anotar las filas de una tabla a medida que se escriben.

### Ejemplo

    grid = {          # los seis primeros números enteros
       # la fila de arriba
       {1,2,3},
       # y la fila de abajo
       {4,5,6}
    }

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                                                                  |
|---------|------------------------------------------------------------------|
| 2.1.2   | Un comentario puede escribirse dentro de las llaves de una lista |
