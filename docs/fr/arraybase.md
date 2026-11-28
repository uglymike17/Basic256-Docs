---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Instruction)

### Format

**arraybase** [0 ou 1](./integerexpressions.md)\
**array base** [0 ou 1](./integerexpressions.md)

### Description

Par défaut, les valeurs d’un tableau sont indexées par un entier allant de 0 à la longueur du tableau moins un. Ce comportement peut être modifié avec l’instruction arraybase. Vous pouvez indiquer soit zéro (pour l’indexation par défaut), soit 1 pour une indexation qui commence à 1 et va jusqu’à la longueur du tableau.

### Exemple

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Fonction)

### Format

**getarraybase**\
**getarraybase** ( )

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne la base de tableau actuellement en vigueur — 0 ou 1 — telle que fixée par l’instruction [ArrayBase](./arraybase.md). La valeur par défaut est 0.

C’est utile dans une [Function](./function.md), une [Subroutine](./subroutine.md) ou un [Module](./modules.md) qui doit indexer correctement les tableaux quelle que soit la base choisie par le programme appelant.

### Exemple

    b = getarraybase
    print "l’indexation commence à " + b

    arraybase 1
    print "l’indexation commence à " + getarraybase()

affichera

    l’indexation commence à 0
    l’indexation commence à 1

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historique

|         |                         |
|---------|-------------------------|
| 2.0.0.0 | Nouveau dans la version |
