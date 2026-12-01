---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Funzione)

### Formato

**isnumeric** ( [espressione](./expressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

La funzione IsNumeric restituisce vero se l'espressione è un intero, un numero decimale, o una stringa che può essere convertita direttamente in un numero. Altrimenti restituisce falso.

Le seguenti stringhe numeriche sono valide: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” e “6.7888E-8”.

Una stringa con spazi attorno al numero, con un separatore delle migliaia o con qualunque altro carattere non è numerica: “ 42”, “1,500” e “12abc” restituiscono tutte falso. Anche la stringa vuota non è numerica.

### Esempio

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

visualizzerà

    1
    0
    1

### Vedi anche

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Cronologia

|            |                |
|------------|----------------|
| 1.99.99.20 | Nuovo in questa versione |
| 2.3.2 | Una stringa con un altro carattere al posto del punto decimale, come “1,5” o “1x5”, non è più numerica |
