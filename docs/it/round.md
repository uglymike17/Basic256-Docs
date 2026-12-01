---
title: "Round"
sidebar_label: "Round"
---

## Round (Funzione)

### Formato

**round** ( [espressione_numerica](./numericexpressions.md) )\
**round** ( [espressione_numerica](./numericexpressions.md), [espressione_intera](./numericexpressions.md) )

restituisce [espressione_numerica](./numericexpressions.md)

### Descrizione

Questa funzione arrotonda un numero decimale. Il secondo argomento facoltativo (un intero) indica a quante cifre decimali arrotondare.

### Esempio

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

### Vedi anche

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.0 | Nuovo in questa versione |
