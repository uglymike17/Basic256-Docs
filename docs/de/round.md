---
title: "Round"
sidebar_label: "Round"
---

## Round (Funktion)

### Format

**round** ( [numerischer_Ausdruck](./numericexpressions.md) )\
**round** ( [numerischer_Ausdruck](./numericexpressions.md), [Ganzzahl_Ausdruck](./numericexpressions.md) )\

gibt [numerischer_Ausdruck](./numericexpressions.md) zurück

### Beschreibung

Diese Funktion rundet eine Gleitkommazahl. Das optionale zweite Argument (eine ganze Zahl) gibt an, auf wie viele Nachkommastellen gerundet wird.

### Beispiel

    a = 3.1415926535
    print round(a)
    print round(a,1)
    print round(a,2)
    print round(a,3)
    print round(a,4)

    3.0
    3.1
    3.14
    3.142
    3.1416

### Siehe auch

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.0 | Neu in dieser Version |
