---
title: "Listes de map"
sidebar_label: "Listes de map"
---

## Listes de map - clés et valeurs

Une liste de map associe des clés de type chaîne à des valeurs. La clé et la valeur sont séparées par **‘-\>’** et les paires clé-valeur sont séparées par des virgules **‘,’**. N’oubliez pas que les maps sont automatiquement triées selon leurs clés : une liste de map est triée automatiquement à l’exécution.

Les listes de map s’utilisent dans de nombreuses instructions qui attendent une map, et permettent de créer une map sans l’instruction [map](./map.md).

Une liste de map peut s’étendre sur autant de lignes qu’il le faut, une paire par ligne, avec des [remarques](./rem.md) entre les accolades. Voir [Listes de tableau](./lists.md).

### Exemple

    inventaire = {"pomme"->.27,"banane"->.18,"orange"->.43, "pamplemousse"->1.02}
    print "fruit","prix"
    foreach f -> p in inventaire
        ? f,p
    next

### Historique

|         |                                                                                                 |
|---------|-------------------------------------------------------------------------------------------------|
| 2.0.0.0 | Ajout des listes de map                                                                         |
| 2.1.2   | Les listes de map peuvent s’écrire sur plusieurs lignes, avec des remarques entre les accolades |
