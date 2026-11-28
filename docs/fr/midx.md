---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Fonction)

### Format

**midx** ( [chaîne_meule_de_foin](./stringexpressions.md) , [expression_régulière](./regularexpressions.md) )\
**midx** ( [chaîne_meule_de_foin](./stringexpressions.md) , [expression_régulière](./regularexpressions.md) , [expression_début](./integerexpressions.md) )

retourne une [expression_chaîne](./stringexpressions.md)

### Description

Retourne la première sous-chaîne qui correspond à l’expression régulière. Si l’expression ne correspond à rien, la chaîne vide “” est retournée. Vous pouvez aussi indiquer, avec [expression_début](./integerexpressions.md), une position facultative à partir de laquelle la recherche commence.

### Remarque

Les positions dans une chaîne commencent à 1.

### Exemple

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

affichera

    Lo
    i

### Remarques

Par défaut, les expressions régulières sont « gourmandes » (greedy). Ce comportement peut être modifié avec l’instruction [RegexMinimal](./regexminimal.md).

### Voir Aussi

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historique

|            |                                     |
|------------|-------------------------------------|
| 1.1.2.7    | Nouveau dans la version             |
| 1.99.99.53 | Ajout d’une position de départ \< 0 |
