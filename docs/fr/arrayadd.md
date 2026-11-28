---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Instruction)

### Format

**arrayadd** [variable](./variables.md) , [expression](./expressions.md)\
**arrayadd** [variable](./variables.md) , [expression](./expressions.md) , [expression](./expressions.md) ...\
**arrayadd** [variable](./variables.md) , [tableau](./arrays.md)

Le tableau peut aussi s’écrire [variable](./variables.md)\[\].

### Description

Ajoute des valeurs à la fin d’un tableau, qui s’agrandit d’autant. Tout ce qui se trouve déjà dans le tableau reste à sa place.

- **Deux valeurs ou plus** sont ajoutées sous forme d’une nouvelle ligne en bas d’un tableau à deux dimensions. Il doit y avoir autant de valeurs que le tableau a de colonnes.
- **Une seule valeur** ajoutée à un tableau à une dimension l’allonge d’un élément : une liste peut ainsi grandir élément par élément.
- **Un tableau** peut être donné à la place des valeurs. Un tableau à une dimension est utilisé comme une ligne de valeurs : `arrayadd points, {x, y}` fait donc la même chose que `arrayadd points, x, y`. Un tableau à deux dimensions voit toutes ses lignes ajoutées, l’une après l’autre.

Si la variable ne contient encore rien, ArrayAdd en fait un tableau ayant la forme de ce qui est ajouté. Un tableau ou une liste peut donc être construit dans une boucle sans [Dim](./dim.md) préalable.

Un tableau à une dimension est stocké comme un tableau à deux dimensions d’une seule ligne. Lui ajouter deux valeurs ou plus ajoute donc une deuxième ligne, ce qui exige que la liste ait exactement cette longueur : `arrayadd a, 3, 4` transforme `{1, 2}` en un tableau de 2 sur 2. Pour allonger une liste de plusieurs éléments, ajoutez-les un par un.

#### Erreurs

Une ligne dont le nombre de valeurs diffère du nombre de colonnes du tableau déclenche l’erreur 14 (ERROR_ARRAYNITEMS), et le tableau reste inchangé. Ajouter à une [Map](./map.md), ou à une variable qui contient une valeur simple plutôt qu’un tableau, déclenche l’erreur 84 (ERROR_EXPECTEDARRAY). Les deux peuvent être interceptées avec [Try](./try.md) ou [OnError](./onerror.md).

### Exemple

    # un tableau de points, construit ligne par ligne
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # une liste, élément par élément
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "erreur " + lasterror
    end try

affichera

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    erreur 14

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Historique

|       |                |
|-------|----------------|
| 2.3.1 | Nouveau dans la version |
