---
title: "Framerate"
sidebar_label: "Framerate"
---

## FrameRate (Instrucción)

### Formato

**framerate** [expresión_numérica](./numericexpressions.md)\
**framerate** ( [expresión_numérica](./numericexpressions.md) )

### Descripción

Mantiene el bucle en el que está escrita a un número fijo de fotogramas por segundo.

**framerate** espera hasta que *toca* el siguiente fotograma, no durante un tiempo fijo. Lo que el bucle ya ha gastado en dibujar se descuenta de la espera en lugar de sumarse a ella, así que obtienes la velocidad que pides por pesada que sea la escena y por rápido que sea el ordenador. Un programa escrito en una máquina rápida mantiene su velocidad en una lenta, y solo va más despacio cuando un único fotograma tarda de verdad más de lo que le corresponde.

Escríbela una vez en el bucle, normalmente junto a [Refresh](./refresh.md):

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

El primer **framerate** de una ejecución no espera: pone el reloj en marcha. Todos los siguientes esperan su turno.

Si un fotograma se pasa de tiempo, es decir, si tarda más de uno dividido por la velocidad, **framerate** no intenta recuperar el tiempo con una ráfaga de fotogramas cortos después. Vuelve a contar desde el momento en que terminó el fotograma lento, así que un fotograma pesado cuesta un fotograma pesado y nada más.

**framerate 0** quita el límite y olvida la cuenta del tiempo, así que un **framerate** *n* posterior vuelve a empezar desde ese punto. Una velocidad de cero o menos siempre significa sin límite.

La velocidad no tiene por qué ser un número entero y puede cambiarse mientras el programa se ejecuta. Una velocidad más alta de la que el bucle puede alcanzar simplemente no tiene efecto: **framerate** fija un máximo, no puede hacer rápido un bucle lento.

Igual que [Pause](./pause.md), la espera termina enseguida si pulsas el botón Stop.

**framerate** no sirve solo para dibujar. Cualquier bucle que deba ir a un ritmo constante —leer un puerto, avanzar una simulación, actualizar lo que se muestra— puede usarla.

### ¿FrameRate o Pause?

[Pause](./pause.md) espera **durante** un tiempo. **framerate** espera **hasta** un momento. En un bucle, esa es toda la diferencia:

    pause 1/60          # el dibujo de un fotograma MÁS una sexagésima de segundo
    framerate 60        # una sexagésima de segundo CONTANDO el dibujo

Así, un bucle que termina con **pause** 1/60 siempre va a menos de sesenta por segundo, y más lento aún a medida que crece el dibujo. Usa [Pause](./pause.md) cuando quieras esperar un tiempo fijo, y **framerate** cuando quieras que un bucle vaya a un ritmo fijo.

### Ejemplo

    # sesenta fotogramas a treinta por segundo deberían tardar dos segundos,
    # aunque cada fotograma tenga trabajo
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # hace las veces del dibujo
       framerate 30
    next frame
    print "60 frames took " + ((msec - start) / 1000) + " seconds"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # el mismo bucle, marcado con pause
    next frame
    print "with pause 1/30 instead: " + ((msec - start) / 1000) + " seconds"

mostrará algo muy parecido a

    60 frames took 2.0 seconds
    with pause 1/30 instead: 2.384 seconds

Los cinco milisegundos de trabajo de cada fotograma se descuentan de la espera en el primer bucle y se suman a ella en el segundo.

### Véase también

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
