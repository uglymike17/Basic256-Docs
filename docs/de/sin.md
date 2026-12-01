---
title: "Sin"
sidebar_label: "Sin"
---

## Sin (Funktion)

### Format

**sin** ( [numerischer_Ausdruck](./numericexpressions.md) )

gibt [Gleitkomma_Ausdruck](./floatexpressions.md) zurück

### Beschreibung

Berechnet den Sinus des [Ausdrucks](./expressions.md). Der *Ausdruck* muss im Bogenmaß angegeben sein.

### Hinweis

Die Funktion sin liefert kein exaktes Ergebnis.

### Beispiel

    clg
    color black
    # eine Linie quer über die Grafikausgabe zeichnen
    line 0,150,300,150
    # wo fangen wir an
    lastx = 0
    lasty = sin(0) * 50 + 150
    # jetzt die Linie entlanggehen und zeichnen
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = sin(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

zeichnet\
![Sinuskurve](@site/static/img/wiki/en/sin.jpg)

### Siehe auch

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
