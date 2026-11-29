---
title: "Round"
sidebar_label: "Round"
---

## Round (Función)

### Formato

**round** ( [expresión_numérica](./numericexpressions.md) )\
**round** ( [expresión_numérica](./numericexpressions.md), [expresión_entera](./numericexpressions.md) )\

devuelve [expresión_numérica](./numericexpressions.md)

### Descripción

Esta función redondea un número de coma flotante. El segundo argumento opcional (un entero) indica a cuántos decimales se redondea.

### Ejemplo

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

### Véase también

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Nuevo en esta versión  |
