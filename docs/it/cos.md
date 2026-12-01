---
title: "Cos"
sidebar_label: "Cos"
---

## Cos (Funzione)

### Formato

**cos** ( [espressione_numerica](./numericexpressions.md) )

restituisce [espressione_decimale](./floatexpressions.md)

### Descrizione

Calcola il coseno di un angolo espresso in radianti.

### Nota

La funzione cos non produce un risultato esatto.

### Esempio

    clg
    color black
    # disegna una linea attraverso la finestra grafica
    line 0,150,300,150
    # da dove partiamo
    lastx = 0
    lasty = cos(0) * 50 + 150
    # ora avanza lungo la linea e disegna
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = cos(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

disegna\
![Curva del coseno](@site/static/img/wiki/en/cos.jpg)

### Vedi anche

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
