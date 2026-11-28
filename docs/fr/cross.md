---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Opérateur)

### Format

[vecteurA](./arrays.md) **cross** [vecteurB](./arrays.md)

retourne un [tableau](./arrays.md) quand les deux vecteurs ont trois éléments, et une [expression_décimale](./floatexpressions.md) ou une [expression_entière](./integerexpressions.md) quand ils en ont deux.

### Description

Retourne le produit vectoriel de deux vecteurs contenus dans des [tableaux](./arrays.md).

Quand les deux vecteurs ont **trois** éléments, le résultat est le vecteur perpendiculaire aux deux, et il prend la forme du vecteur de gauche — une ligne donne une ligne, une colonne donne une colonne.

Quand les deux vecteurs ont **deux** éléments, le résultat est un seul nombre : celui qui serait le troisième élément du résultat en trois dimensions. Son signe indique dans quel sens tournent les deux vecteurs ; c’est ainsi qu’un programme en deux dimensions trouve un moment de force, un sens de parcours, ou de quel côté d’une droite se trouve un point. Il vaut zéro quand les deux vecteurs sont parallèles.

Les deux vecteurs doivent avoir le même nombre d’éléments, et ce nombre doit être deux ou trois. Si tous les éléments des deux vecteurs sont des nombres entiers, le résultat est fait de nombres entiers.

**cross** est prioritaire sur **[dot](./dot.md)** : `a cross b dot c` vaut `(a cross b) dot c` et `a dot b cross c` vaut `a dot (b cross c)`.

### Exemple

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

affichera

    -3,6,-3
    0
    -2
    0

Le zéro de la deuxième ligne vient de ce que le produit vectoriel est perpendiculaire aux vecteurs qui l’ont produit, et celui de la dernière ligne de deux vecteurs parallèles.

### Erreurs

| Erreur | Cause                                                  |
|--------|--------------------------------------------------------|
| 136    | Un opérande n’est pas un tableau.                      |
| 137    | Les deux vecteurs n’ont pas le même nombre d’éléments. |
| 138    | Les vecteurs n’ont ni deux ni trois éléments.          |
| 139    | Un élément du vecteur n’a jamais reçu de valeur.       |

### Voir Aussi

[Tableaux](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Opérateurs vectoriels](./vectoroperators.md)

### Historique

|     |                         |
|-----|-------------------------|
| 2.2 | Nouveau dans la version |
