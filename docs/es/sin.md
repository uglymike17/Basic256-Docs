---
title: "Sin"
sidebar_label: "Sin"
---

## Sin (Función)

### Formato

**sin** ( [expresión_numérica](./numericexpressions.md) )

devuelve [expresión_flotante](./floatexpressions.md)

### Descripción

Calcula el seno de la [expresión](./expressions.md). La *expresión* debe estar en radianes.

### Nota

La función sin no da un resultado exacto.

### Ejemplo

    clg
    color black
    # dibujar una línea que cruce la ventana de gráficos
    line 0,150,300,150
    # dónde empezamos
    lastx = 0
    lasty = sin(0) * 50 + 150
    # ahora recorrer la línea paso a paso y dibujar
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = sin(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

Dibuja
![Curva del seno](@site/static/img/wiki/en/sin.jpg)

### Véase también

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
