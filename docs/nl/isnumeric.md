---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Functie)

### Formaat

**isnumeric** ( [uitdrukking](./expressions.md) )

geeft [booleaanse_uitdrukking](./booleanexpressions.md) terug

### Beschrijving

De functie IsNumeric geeft waar (true) terug als de uitdrukking een geheel getal of een decimaal getal is, of een string die rechtstreeks in een getal omgezet kan worden. Anders geeft ze onwaar (false) terug.

Deze numerieke strings zijn geldig: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” en “6.7888E-8”.

Een string met spaties rond het getal, met een scheidingsteken voor duizendtallen of met een ander teken erin is niet numeriek: “ 42”, “1,500” en “12abc” geven allemaal onwaar. Ook de lege string is niet numeriek.

### Voorbeeld

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

toont

    1
    0
    1

### Zie ook

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Geschiedenis

|            |                                                                                                               |
|------------|---------------------------------------------------------------------------------------------------------------|
| 1.99.99.20 | Nieuw in deze versie                                                                                          |
| 2.3.2      | Een string met een ander teken op de plaats van de decimale punt, zoals “1,5” of “1x5”, is niet meer numeriek |
