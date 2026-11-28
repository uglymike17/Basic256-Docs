---
title: "Round"
sidebar_label: "Round"
---

## Round (Fonction)

### Format

**round** ( [expression_numérique](./numericexpressions.md) )\
**round** ( [expression_numérique](./numericexpressions.md), [expression_entière](./numericexpressions.md) )\

retourne une [expression_numérique](./numericexpressions.md)

### Description

Cette fonction arrondit un nombre à virgule flottante. Le second argument, facultatif (un entier), indique le nombre de décimales de l’arrondi.

### Exemple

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

### Voir Aussi

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historique

|         |                         |
|---------|-------------------------|
| 2.0.0.0 | Nouveau dans la version |
