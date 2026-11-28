---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Fonction)

### Format

**assigned**([Variable](./variables.md))\
**assigned**([Variable_Tableau\[i](./arrayelements.md)\])\
**assigned**([Variable_Tableau\[ligne, col](./arrayelements.md)\])\
**assigned**([Variable_Map\[clé](./mapelements.md)\])

retourne une [expression_booléenne](./booleanexpressions.md)

### Description

Retourne vrai si la variable, l’élément de tableau ou l’élément de map a reçu une valeur, et faux sinon, ou si [Unassign](./unassign.md) l’a effacé. Elle n’arrête jamais le programme : c’est donc le moyen de vérifier une variable avant de la lire. Pour une map, elle indique si la clé est présente dans la map, comme le fait [*clé* in *map*](./mapelements.md). Un élément d’un tableau créé avec [Dim](./dim.md) est affecté, car DIM le remplit avec 0.

### Exemple

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Anne"] = 12
    print assigned(ages["Anne"])
    print assigned(ages["Paul"])

affiche

    1
    0
    1
    0
    1
    0

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historique

|         |                                                                                                                    |
|---------|--------------------------------------------------------------------------------------------------------------------|
| 2.0.0.0 | Nouveau dans la version                                                                                            |
| 2.3.2   | Une clé absente de la map retourne faux au lieu de provoquer l’erreur 126, "Map key has not been assigned a value" |
