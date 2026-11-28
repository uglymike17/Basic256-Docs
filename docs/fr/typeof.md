---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Fonction)

### Format

**typeof** ( expression )\
**typeof** ( variable )\
retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne un nombre qui représente le type de la valeur passée.

| Valeurs retournées |        |                       |
|--------------------|--------|-----------------------|
| Constante          | Valeur | Type                  |
| TYPE_UNASSIGNED    | 0      | Variable non affectée |
| TYPE_INT           | 1      | Entier                |
| TYPE_FLOAT         | 2      | Nombre décimal        |
| TYPE_STRING        | 3      | Chaîne                |
| TYPE_ARRAY         | 4      | Variable tableau      |
| TYPE_REF           | 5      | Référence de variable |
| TYPE_MAP           | 6      | Map                   |

### Exemple

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

affichera quelque chose comme

    0
    1
    2
    3
    4

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Historique

|           |                         |
|-----------|-------------------------|
| 1.99.99.8 | Nouveau dans la version |
| 2.0.0.0   | Ajout des maps          |
