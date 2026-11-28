---
title: "Fill"
sidebar_label: "Fill"
---

## Fill (Instruction)

### Format

#### Créer un tableau à une dimension et le remplir avec une valeur

**dim** [variable](./variables.md) ( [taille_tableau](./integerexpressions.md) ) **fill** [expression](./expressions.md)\
**dim** [variable](./variables.md) \[ [taille_tableau](./integerexpressions.md) \] **fill** [expression](./expressions.md)

#### Créer un tableau à deux dimensions et le remplir avec une valeur

**dim** [variable](./variables.md) ( [nombre_lignes](./integerexpressions.md) , [nombre_colonnes](./integerexpressions.md)) **fill** [expression](./expressions.md)\
**dim** [variable](./variables.md) \[ [nombre_lignes](./integerexpressions.md) , [nombre_colonnes](./integerexpressions.md)\] **fill** [expression](./expressions.md)

#### Remplir un tableau existant avec une seule valeur

**dim** [variable](./variables.md) **fill** [expression](./expressions.md)\
**dim** [variable](./variables.md)\[\] **fill** [expression](./expressions.md)\
[variable](./variables.md) **fill** [expression](./expressions.md)\
[variable](./variables.md)\[\] **fill** [expression](./expressions.md)

### Description

Remplit avec une seule valeur un tableau qui vient d’être dimensionné ou qui l’a déjà été.

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historique

|            |                         |
|------------|-------------------------|
| 1.99.99.56 | Nouveau dans la version |
