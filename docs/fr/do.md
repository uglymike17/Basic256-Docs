---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Instruction)

### Format

**do**\
(tab)[instruction(s)](./programsyntax.md)\
**until** [expression_booléenne](./booleanexpressions.md)

### Description

Exécute les [instruction(s)](./programsyntax.md) de la boucle do jusqu’à ce que l’[expression_booléenne](./booleanexpressions.md) soit vraie. Do / Until exécute les instructions une ou plusieurs fois. Le test est effectué après chaque exécution du code de la boucle.

### Exemple

    t = 1
    do
      print t
      t = t + 1
    until t > 5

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
