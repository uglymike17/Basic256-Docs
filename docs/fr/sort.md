---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Instruction)

### Format

#### Trier un tableau à une dimension

**sort** [variable](./variables.md)\
**sort** [variable](./variables.md) , *options*

#### Trier les lignes d’un tableau à deux dimensions

**sort** [variable](./variables.md) , [colonne](./integerexpressions.md)\
**sort** [variable](./variables.md) , [colonne](./integerexpressions.md) , *options*

où *options* est une ou plusieurs des options **ascending**, **descending** et **ignorecase**, séparées par des virgules, dans n’importe quel ordre. Le tableau peut aussi s’écrire [variable](./variables.md)\[\].

### Description

Trie un tableau sur place : le tableau lui-même est mis en ordre et rien n’est retourné.

Les éléments d’un tableau à une dimension sont mis en ordre. Les lignes d’un tableau à deux dimensions sont mises en ordre en utilisant les valeurs d’une colonne comme clé : chaque ligne se déplace d’un bloc, si bien qu’un enregistrement stocké sur une ligne reste groupé. La colonne est comptée à partir d’[ArrayBase](./arraybase.md), comme tout autre indice. Si aucune colonne n’est indiquée, c’est la première qui est utilisée.

Les options sont :

| Option | Signification |
|--------|---------|
| **ascending** | Du plus petit au plus grand. C’est la valeur par défaut : il n’est utile de l’écrire que pour rendre un programme plus lisible. |
| **descending** | Du plus grand au plus petit. |
| **ignorecase** | Compare les chaînes sans tenir compte des majuscules et des minuscules, si bien que "abricot" vient avant "Banane". Sans cette option, toutes les majuscules viennent avant toutes les minuscules. |

**ascending** et **descending** ne peuvent pas être indiquées ensemble, et aucune option ne peut être donnée deux fois ; dans les deux cas, c’est une erreur à la compilation du programme.

#### Qu’est-ce qui vient avant quoi

- Les nombres sont comparés selon leur valeur, entiers et décimaux confondus.
- Les chaînes sont comparées lettre par lettre. Une chaîne de chiffres comme "10" reste une chaîne, et n’est pas comparée comme le nombre 10.
- Tous les nombres viennent avant toutes les chaînes. Descending inverse cet ordre : les chaînes viennent alors en premier.
- Les éléments sans valeur, parce qu’ils ont été effacés avec [Unassign](./unassign.md), vont toujours à la fin, en ordre croissant comme décroissant.

#### Trier sur plusieurs colonnes

Le tri est stable : les lignes dont les clés sont égales gardent l’ordre qu’elles avaient avant. On peut donc trier un tableau sur deux colonnes en le triant deux fois, d’abord sur la colonne la moins importante, puis sur la plus importante. Dans l’exemple ci-dessous, les joueurs sont triés par nom puis par score, si bien que les joueurs ayant le même score sortent dans l’ordre des noms.

#### Erreurs

Trier une [Map](./map.md), ou une variable qui contient une valeur simple plutôt qu’un tableau, déclenche l’erreur 84 (ERROR_EXPECTEDARRAY). Une colonne qui n’existe pas dans le tableau déclenche l’erreur 15 (ERROR_ARRAYINDEX). Les deux peuvent être interceptées avec [Try](./try.md) ou [OnError](./onerror.md).

### Exemple

    names = {"poire", "pomme", "Figue", "banane"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # un tableau à deux dimensions : chaque ligne est un joueur et son score
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # le meilleur score d’abord ; à score égal, les joueurs restent dans l’ordre des noms
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

affichera

    Figue, banane, poire, pomme
    banane, Figue, poire, pomme
    pomme, poire, Figue, banane
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Voir Aussi

[ArrayAdd](./arrayadd.md), [ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Historique

|       |                |
|-------|----------------|
| 2.3.0 | Nouveau dans la version |
