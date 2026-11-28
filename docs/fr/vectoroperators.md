---
title: "Opérateurs vectoriels"
sidebar_label: "Opérateurs vectoriels"
---

## Dot, Cross, Norm, Unit

### Format

[vecteurA](./arrays.md) **dot** [vecteurB](./arrays.md)\
[vecteurA](./arrays.md) **cross** [vecteurB](./arrays.md)\
**norm** ( [vecteur](./arrays.md) )\
**unit** ( [vecteur](./arrays.md) )

### Description

Les opérateurs vectoriels effectuent le calcul vectoriel sur des [tableaux](./arrays.md) BASIC-256 ordinaires. Ce n’est pas un nouveau type de variable — un vecteur est simplement un tableau contenant les composantes du vecteur, créé avec [Dim](./dim.md) ou écrit sous forme de [tableau littéral](./arrays.md).

    Velocity = {3, 4}          # un vecteur à deux dimensions
    Facing = {0, 0, 1}         # un vecteur à trois dimensions

Un tableau est lu comme une simple liste de ses éléments, dans l’ordre où ils sont stockés : une ligne, une colonne et ce que retourne [Mat Trn](./mat.md) servent donc tous de vecteurs. Seul le **nombre** d’éléments doit concorder entre les deux côtés — pas la forme.

| Opérateur | Donne | Description |
|----|----|----|
| a **dot** b | un nombre | Le produit scalaire. Dans quelle mesure les deux vecteurs pointent dans la même direction. |
| a **cross** b | un vecteur, ou un nombre | Le produit vectoriel. Un vecteur quand les deux côtés ont trois éléments ; le nombre de rotation quand les deux en ont deux. |
| **norm**(v) | un nombre | La longueur du vecteur. |
| **unit**(v) | un vecteur | Le même vecteur ramené à une longueur de un. |

Les entiers restent des entiers. Le produit scalaire de deux vecteurs d’entiers est un entier, exactement comme **a \* b** pour deux valeurs simples, et une fraction n’importe où rend le résultat décimal. **norm** et **unit** font exception — une racine carrée n’est un entier que par hasard, leurs résultats sont donc toujours des nombres décimaux.

#### Dot

**a dot b** multiplie les deux vecteurs élément par élément et additionne les résultats.

    print {1,2,3} dot {4,5,6}

affiche

    32

car 1×4 + 2×5 + 3×6 vaut 32.

Le produit scalaire est le même quel que soit l’ordre des deux vecteurs, et il est nul exactement quand les deux vecteurs sont perpendiculaires. C’est aussi **norm**(a) × **norm**(b) × le cosinus de l’angle qui les sépare, ce qui est la façon habituelle d’obtenir cet angle :

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Les deux vecteurs doivent avoir le même nombre d’éléments. N’importe quel nombre d’éléments convient — deux, trois ou cent.

#### Cross

**a cross b** en trois dimensions donne le vecteur perpendiculaire aux deux :

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

affiche

    -3,6,-3

Le résultat prend la forme du vecteur de gauche : une ligne multipliée par n’importe quoi donne une ligne, et une colonne donne une colonne.

**a cross b** en deux dimensions donne un seul nombre au lieu d’un vecteur — le nombre qui serait le troisième élément du résultat en trois dimensions :

    print {3,4} cross {5,6}

affiche

    -2

Le signe de ce nombre indique dans quel sens tournent les deux vecteurs, ce qui permet à un programme en deux dimensions de calculer un couple, un sens de parcours, ou de quel côté d’une droite se trouve un point. Il est nul quand les deux vecteurs sont parallèles.

Un produit vectoriel sur autre chose que deux ou trois éléments est une erreur.

#### Norm

**norm**(v) est la longueur du vecteur — la racine carrée de la somme des carrés de ses éléments, ce qui revient à la racine carrée de **v dot v**.

    print norm({3,4})

affiche

    5.0

Elle fonctionne pour n’importe quel nombre d’éléments, et le résultat est toujours un nombre décimal.

#### Unit

**unit**(v) est le même vecteur ramené à une longueur de un, sous la forme qu’il avait. C’est une direction dont on a retiré la distance, ce dont un programme a besoin chaque fois qu’un objet doit se déplacer à une vitesse fixe, quelle que soit la distance de sa cible.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

affiche

    0.6,0.8

Chaque élément du résultat est un nombre décimal. **unit** d’un vecteur de longueur nulle — dont tous les éléments sont nuls — est une erreur, car il n’y a aucune direction à retourner.

#### Ordre des opérations

**cross** est prioritaire sur **dot**, et tous deux sont prioritaires sur les comparaisons : les deux produits mixtes se lisent donc comme ils s’écrivent sur le papier, et un produit scalaire peut être comparé sans parenthèses :

    a dot b cross c        équivaut à    a dot (b cross c)
    a cross b dot c        équivaut à    (a cross b) dot c
    if a dot b = 0 then    équivaut à    if (a dot b) = 0 then

Voir [Ordre des opérations](./orderofoperators.md) pour leur place parmi les autres.

### Exemple

    # l’angle entre deux vecteurs, et la direction perpendiculaire aux deux

    a = {1, 0, 0}
    b = {0, 1, 0}

    print "a dot b       = "; a dot b
    print "angle         = "; degrees(acos((a dot b) / (norm(a) * norm(b)))); " degrés"

    c = a cross b
    print "a cross b     = "; c[0,0]; ","; c[0,1]; ","; c[0,2]
    print "perpendiculaire à a  "; (c dot a) = 0
    print "perpendiculaire à b  "; (c dot b) = 0

    print "longueur de {3,4,12} = "; norm({3,4,12})

    u = unit({3, 4})
    print "unit de {3,4} = "; u[0,0]; ","; u[0,1]
    print "et sa longueur = "; norm(u)

affichera

    a dot b       = 0
    angle         = 90 degrés
    a cross b     = 0,0,1
    perpendiculaire à a  1
    perpendiculaire à b  1
    longueur de {3,4,12} = 13.0
    unit de {3,4} = 0.6,0.8
    et sa longueur = 1.0

### Erreurs

Toutes ces erreurs peuvent être interceptées avec [Try](./try.md) ou [OnError](./onerror.md).

| Erreur | Cause |
|----|----|
| 136 | Un opérande n’est pas un tableau. |
| 137 | **dot** ou **cross** a reçu deux vecteurs dont le nombre d’éléments diffère. |
| 138 | **cross** a reçu des vecteurs d’un nombre d’éléments autre que deux ou trois. |
| 139 | Un élément du vecteur n’a jamais reçu de valeur. |
| 140 | **unit** a reçu un vecteur de longueur nulle. |

### Un exemple plus long

Le programme **Examples/Physics/VectorProducts.kbs**, fourni avec BASIC-256, présente tour à tour les quatre opérateurs : l’angle entre deux flèches avec **dot**, de quel côté d’une droite se trouve un point avec le **cross** à deux dimensions, une balle qui poursuit la souris à vitesse constante avec **unit**, et un triangle en rotation éclairé selon la direction vers laquelle il est tourné — c’est-à-dire le **unit** du produit **cross** de deux de ses côtés, ombré selon son produit **dot** avec la lumière.

### Voir Aussi

[Array Lengths](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operators](./operators.md), [Order Of Operations](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Historique

|         |                |
|---------|----------------|
| 2.2     | Nouveau dans la version |
