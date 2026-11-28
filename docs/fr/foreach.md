---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Instruction)

### Format

**for each** [variable](./variables.md) **in** [tableau](./arrays.md)\
(tab)[instruction(s)](./programsyntax.md)\
**next** [variable](./variables.md)

**for each** [clé](./variables.md) **in** [map](./maps.md)\
(tab)[instruction(s)](./programsyntax.md)\
**next** [variable](./variables.md)

**for each** [clé](./variables.md) **-\>** [valeur](./variables.md) **in** [map](./maps.md)\
(tab)[instruction(s)](./programsyntax.md)\
**next** [variable](./variables.md)

### Description

Les commandes FOR EACH et NEXT permettent de parcourir les éléments d’une liste, d’un tableau ou d’une map. Chaque élément est placé à son tour dans la variable.

Si le tableau a deux dimensions, il est parcouru colonne par colonne sur la première ligne, puis sur la deuxième ligne…

### Exemple

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

affiche

    1
    2
    3
    4
    a
    b
    c

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|         |                |
|---------|----------------|
| 2.0.0.0 | Nouveau dans la version |
