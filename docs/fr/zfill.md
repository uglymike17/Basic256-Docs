---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Fonction)

### Format

**zfill** ( [expression_chaîne](./stringexpressions.md), [expression_longueur](./integerexpressions.md))

retourne une [expression_chaîne](./stringexpressions.md)

### Description

Retourne une chaîne justifiée à droite d’au moins [expression_longueur](./integerexpressions.md) caractères, complétée par des zéros à gauche. Un nombre est d’abord converti en chaîne, et une chaîne déjà assez longue est retournée telle quelle. Le signe moins est traité comme n’importe quel autre caractère : zfill(-5, 4) donne "00-5". Cette fonction équivaut à **rjust** ( [expression_chaîne](./stringexpressions.md), [expression_longueur](./integerexpressions.md), “0”).

### Exemple

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

affichera

    007
    00042
    12345

### Voir Aussi

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historique

|       |                         |
|-------|-------------------------|
| 2.0.0 | Nouveau dans la version |
