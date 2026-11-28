---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Fonction)

### Format

**norm** ( [vecteur](./arrays.md) )

retourne une [expression_décimale](./floatexpressions.md).

### Description

Retourne la longueur d’un vecteur contenu dans un [tableau](./arrays.md) — la racine carrée de la somme des carrés de ses éléments, c’est-à-dire la racine carrée de **v [dot](./dot.md) v**.

Le nombre d’éléments est libre et la forme n’a pas d’importance : les éléments sont lus dans l’ordre où ils sont stockés, si bien qu’une ligne, une colonne ou ce que retourne [Mat Trn](./mat.md) comptent tous comme des vecteurs.

Le résultat est toujours un nombre décimal, même quand il tombe juste, car une racine carrée n’est un nombre entier que par hasard.

**norm** donne la longueur ; **[unit](./unit.md)** donne la direction.

### Exemple

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # une longueur est la racine carrée du produit scalaire d’un vecteur avec lui-même
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

affichera

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Erreurs

| Erreur | Cause                                            |
|--------|--------------------------------------------------|
| 136    | La valeur passée n’est pas un tableau.           |
| 139    | Un élément du vecteur n’a jamais reçu de valeur. |

### Voir Aussi

[Tableaux](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Opérateurs vectoriels](./vectoroperators.md)

### Historique

|     |                         |
|-----|-------------------------|
| 2.2 | Nouveau dans la version |
