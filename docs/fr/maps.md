---
title: "Maps"
sidebar_label: "Maps"
---

## Maps

Les maps, aussi appelées dictionnaires en Python, se créent avec l’instruction [Map](./map.md). Elles peuvent contenir des données numériques ou des chaînes. On accède à un élément précis d’une map en mettant entre crochets la clé (une chaîne) associée à cet élément.

Vous pouvez utiliser l’opérateur [Array length](./arraylength.md) \[?\] ou la fonction [Length](./length.md).

En interne, les maps sont stockées dans l’ordre alphabétique. Vous pouvez facilement parcourir une map avec l’instruction [For Each](./foreach.md).

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "la moyenne de la classe est", total/length(grades)

affiche

    bob           90
    jimmy         76
    mary          96
    la moyenne de la classe est        87.3333333333

### Historique

|         |                |
|---------|----------------|
| 2.0.0.0 | Nouveau dans la version |
