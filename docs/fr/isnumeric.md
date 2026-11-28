---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Fonction)

### Format

**isnumeric** ( [expression](./expressions.md) )

retourne une [expression_booléenne](./booleanexpressions.md)

### Description

La fonction IsNumeric retourne vrai si l’expression est un entier, un nombre à virgule flottante, ou une chaîne qui peut être convertie directement en nombre. Sinon, elle retourne faux.

Les chaînes numériques suivantes sont valides : “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” et “6.7888E-8”.

Une chaîne avec des espaces autour du nombre, avec un séparateur de milliers ou contenant n’importe quel autre caractère n’est pas numérique : “ 42”, “1,500” et “12abc” retournent tous faux. La chaîne vide n’est pas numérique non plus.

### Exemple

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

affichera

    1
    0
    1

### Voir Aussi

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historique

|            |                                                                                                            |
|------------|------------------------------------------------------------------------------------------------------------|
| 1.99.99.20 | Nouveau dans la version                                                                                    |
| 2.3.2      | Une chaîne avec un autre caractère à la place du point décimal, comme “1,5” ou “1x5”, n’est plus numérique |
