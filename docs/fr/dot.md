---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Opérateur)

### Format

[vecteurA](./arrays.md) **dot** [vecteurB](./arrays.md)

retourne une [expression_décimale](./floatexpressions.md) ou une [expression_entière](./integerexpressions.md) selon le type des éléments.

### Description

Retourne le produit scalaire de deux vecteurs — les deux [tableaux](./arrays.md) multipliés élément par élément, puis additionnés. Il vaut zéro exactement quand les deux vecteurs sont perpendiculaires.

Les deux vecteurs doivent avoir le même nombre d’éléments, mais pas forcément la même forme : une ligne, une colonne ou ce que retourne [Mat Trn](./mat.md) comptent tous comme des vecteurs, car les éléments sont lus dans l’ordre où ils sont stockés.

Si tous les éléments des deux vecteurs sont des nombres entiers, le résultat est un entier ; une seule valeur décimale suffit pour que le résultat soit décimal.

**dot** est prioritaire sur une comparaison mais pas sur **[cross](./cross.md)** : `a dot b cross c` vaut `a dot (b cross c)` et `a dot b = 0` vaut `(a dot b) = 0`.

### Exemple

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # le cosinus de l’angle entre deux vecteurs
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

affichera

    32
    25
    0

### Erreurs

| Erreur | Cause                                                  |
|--------|--------------------------------------------------------|
| 136    | Un opérande n’est pas un tableau.                      |
| 137    | Les deux vecteurs n’ont pas le même nombre d’éléments. |
| 139    | Un élément du vecteur n’a jamais reçu de valeur.       |

### Voir Aussi

[Tableaux](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Opérateurs vectoriels](./vectoroperators.md)

### Historique

|     |                         |
|-----|-------------------------|
| 2.2 | Nouveau dans la version |
