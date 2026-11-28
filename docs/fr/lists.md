---
title: "Listes de tableau"
sidebar_label: "Listes de tableau"
---

## Listes de tableau - valeurs à 1 et 2 dimensions

Une liste de tableau est soit un ensemble de valeurs à une dimension, séparées par des virgules et placées entre accolades { }, soit une liste de listes de tableau contenant des données à deux dimensions. Les listes de tableau s’utilisent dans de nombreuses instructions qui attendent un tableau, et permettent de créer des tableaux sans l’instruction dim.

Les fonctions [Explode](./explode.md) et [Explodex](./explodex.md) retournent elles aussi une liste, utilisable partout où les listes sont permises.

### Exemple

    words = {"le","petit","chat","gris"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Écrire une liste sur plusieurs lignes

Une liste peut s’étendre sur autant de lignes qu’il le faut pour rester lisible. Entre les accolades { }, la fin d’une ligne ne termine pas l’instruction : les lignes d’une liste à deux dimensions peuvent donc être écrites une par ligne. Les accolades elles-mêmes peuvent être seules sur leur ligne, et les lignes vides entre les rangées sont ignorées.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

Une [remarque](./rem.md) peut aussi être écrite entre les accolades, pour commenter les rangées au fil de leur écriture.

    grid = {              # les six premiers nombres entiers
       # la rangée du haut
       {1,2,3},
       # et la rangée du bas
       {4,5,6}
    }

Il en va de même pour une [liste de map](./maplist.md).

### Historique

|            |                                                                                                         |
|------------|---------------------------------------------------------------------------------------------------------|
| 1.99.99.55 | Ajout des listes à deux dimensions                                                                      |
| 2.0.0.0    | Distinction précisée entre liste de valeurs (tableau) et [liste de map - clés et valeurs](./maplist.md) |
| 2.1.2      | Les listes peuvent s’écrire sur plusieurs lignes, avec des remarques entre les accolades                |
