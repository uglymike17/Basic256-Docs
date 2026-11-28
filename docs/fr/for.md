---
title: "For"
sidebar_label: "For"
---

## For / Next (Instruction)

### Format

**for** [variable](./variables.md) = [expression_début](./numericexpressions.md) **to** [expression_fin](./numericexpressions.md) \[ **step** [expression_pas](./numericexpressions.md) \]\
(tab)[instruction(s)](./programsyntax.md)\
**next** [variable](./variables.md)

### Description

Les commandes FOR et NEXT s’utilisent ensemble pour exécuter une commande ou un groupe de commandes un nombre donné de fois. La première fois que la commande FOR est rencontrée, la variable reçoit la valeur de [expression_début](./numericexpressions.md).\
Après chaque commande NEXT, la variable est augmentée de 1 (par défaut), ou de [expression_pas](./numericexpressions.md) si l’option STEP est utilisée, jusqu’à ce que la variable soit supérieure à [expression_fin](./numericexpressions.md) pour un pas positif, ou inférieure à [expression_fin](./numericexpressions.md) pour un pas négatif.

### Exemple

    for i = 1 to 5
        print i
    next i

    print "après le for " + i

    for k = 5 to 1 step -1
        ? k
    next

affiche

    1
    2
    3
    4
    5
    après le for 6
    5
    4
    3
    2
    1

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|         |                |
|---------|----------------|
| 2.0.0.0 | La variable de l’instruction Next est désormais facultative |
