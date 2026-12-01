---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Funktion)

### Format

**isnumeric** ( [Ausdruck](./expressions.md) )

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Die Funktion IsNumeric gibt wahr zurück, wenn der Ausdruck eine ganze Zahl oder eine Gleitkommazahl ist oder eine Zeichenkette, die sich direkt in eine Zahl umwandeln lässt. Sonst gibt sie falsch zurück.

Folgende numerische Zeichenketten sind gültig: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” und “6.7888E-8”.

Eine Zeichenkette mit Leerzeichen um die Zahl, mit einem Tausendertrennzeichen oder mit irgendeinem anderen Zeichen darin ist nicht numerisch: “ 42”, “1,500” und “12abc” geben alle falsch zurück. Auch die leere Zeichenkette ist nicht numerisch.

### Beispiel

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

zeigt

    1
    0
    1

### Siehe auch

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Versionsgeschichte

|            |                       |
|------------|-----------------------|
| 1.99.99.20 | Neu in dieser Version |
| 2.3.2      | Eine Zeichenkette mit einem anderen Zeichen an der Stelle, wo der Dezimalpunkt stehen könnte, etwa “1,5” oder “1x5”, ist nicht mehr numerisch |
