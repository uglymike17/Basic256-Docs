---
title: "Case"
sidebar_label: "Case"
---

## Begin Case / Case / End Case (Instruction)

### Format

**begin case**\
(tab)**case** [expression_booléenne](./booleanexpressions.md)\
(tab)(tab)[instruction(s)](./programsyntax.md)\
(tab)**case** [expression_booléenne](./booleanexpressions.md)\
(tab)(tab)[instruction(s)](./programsyntax.md)\
(tab)**else**\
(tab)(tab)[instruction(s)](./programsyntax.md)\
**end case**

### Description

La structure **case** permet au programmeur de tester plusieurs conditions. Seule la première condition vraie est exécutée et toutes les autres sont ignorées. Si un **else** facultatif est placé en dernière condition, il est exécuté quand aucune autre condition n’est remplie.

### Exemple

    for t = 1 to 10
       begin case
          case t < 3
             print t + " est inférieur à 3"
          case t < 7
             print t + " est inférieur à 7 mais vaut au moins 3"
          else
             print t +  " vaut au moins 7"
       end case
    next t

affiche :

    1 est inférieur à 3
    2 est inférieur à 3
    3 est inférieur à 7 mais vaut au moins 3
    4 est inférieur à 7 mais vaut au moins 3
    5 est inférieur à 7 mais vaut au moins 3
    6 est inférieur à 7 mais vaut au moins 3
    7 vaut au moins 7
    8 vaut au moins 7
    9 vaut au moins 7
    10 vaut au moins 7

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|         |                |
|---------|----------------|
| 1.0.0.9 | Nouveau dans la version |
