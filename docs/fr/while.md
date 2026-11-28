---
title: "While"
sidebar_label: "While"
---

## While / End While (Instruction)

### Format

**while** [expression_booléenne](./booleanexpressions.md)\
(tab)[instruction(s)](./programsyntax.md)\
**end while**

### Description

Exécute les [instruction(s)](./programsyntax.md) de la boucle while jusqu’à ce que l’[expression_booléenne](./booleanexpressions.md) soit fausse. While / End While exécute les instructions zéro fois ou plus. Le test est effectué avant l’exécution du code de la boucle.

### Exemple

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

affichera

    1
    2
    3
    4
    5

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|        |                |
|--------|----------------|
| 0.9.4g | Nouveau dans la version |
