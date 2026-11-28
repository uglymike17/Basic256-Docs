---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Fonction)

### Format

**unit** ( [vecteur](./arrays.md) )

retourne un [tableau](./arrays.md).

### Description

Retourne le même vecteur ramené à une longueur de un — une direction dont on a retiré la distance. Chaque élément du vecteur contenu dans le [tableau](./arrays.md) est divisé par la longueur du vecteur, celle que donne **[norm](./norm.md)**.

Le résultat garde la forme du vecteur reçu, et chacun de ses éléments est un nombre décimal.

C’est ce qu’il faut à un programme chaque fois qu’un objet doit se déplacer à vitesse fixe, quelle que soit la distance de sa cible : **unit** de l’écart entre deux points est un pas d’exactement un vers la cible ; multiplié par une vitesse, il fait avancer de cette distance et pas plus.

**unit** d’un vecteur de longueur nulle — dont tous les éléments valent zéro — est une erreur, car il n’y a aucune direction à retourner. Quand cela peut arriver, vérifiez d’abord la longueur avec **[norm](./norm.md)**, ou interceptez l’erreur avec [Try](./try.md).

### Exemple

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # déplace ball_x, ball_y de trois pixels vers target_x, target_y
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

affichera

    0.6,0.8
    1.0

### Erreurs

| Erreur | Cause                                                          |
|--------|----------------------------------------------------------------|
| 136    | La valeur passée n’est pas un tableau.                         |
| 139    | Un élément du vecteur n’a jamais reçu de valeur.               |
| 140    | Le vecteur a une longueur nulle, il n’a donc pas de direction. |

### Voir Aussi

[Tableaux](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Opérateurs vectoriels](./vectoroperators.md)

### Historique

|     |                         |
|-----|-------------------------|
| 2.2 | Nouveau dans la version |
