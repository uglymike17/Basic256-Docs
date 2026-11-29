---
title: "Pause"
sidebar_label: "Pause"
---

## Pause (Instrucción)

### Formato

**pause** [expresión_numérica](./numericexpressions.md)\
**pause** ([expresión_numérica](./numericexpressions.md))

### Descripción

Detiene la ejecución durante el número de segundos indicado. Los segundos pueden ser un valor decimal, así que es posible una precisión inferior al segundo.

La espera se mide hasta un instante fijo, así que **pause** nunca termina antes de tiempo y tiene una precisión de alrededor de un milisegundo. Dormir no es exacto en ningún ordenador —una máquina ocupada siempre puede devolver el control al programa un poco tarde—, pero el retraso no se acumula a lo largo de una serie de pausas, porque cada una se cuenta desde que empezó y no desde que terminó la anterior.

Una pausa de cero o menos no hace nada. Se espera cualquier duración de hasta un día.

Pulsar el botón Stop termina al momento un programa que está dentro de un **pause**, en lugar de esperar a que acabe la pausa.

Para marcar el ritmo de un bucle de dibujo, usa [FrameRate](./framerate.md) en lugar de **pause**. **pause** espera *durante* un tiempo, así que un bucle que termina con **pause** 1/60 tarda el dibujo de un fotograma *más* una sexagésima de segundo y, por tanto, siempre va a menos de sesenta fotogramas por segundo. [FrameRate](./framerate.md) espera *hasta* que toca el siguiente fotograma, lo que tiene en cuenta el tiempo de dibujo.

### Ejemplo

    print "Starting the wait"
    pause 0.5
    print "Half a second later"

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [FrameRate](./framerate.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Msec](./msec.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                                                                       |
|---------|-----------------------------------------------------------------------|
| 2.2     | Espera hasta un instante fijo, así que ya no se queda corta, y Stop la interrumpe. |
