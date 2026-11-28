---
title: "Opérateurs binaires"
sidebar_label: "Opérateurs binaires"
---

#### Opérateurs binaires

Les opérateurs binaires (bit à bit) ne fonctionnent qu’avec des entiers longs (depuis la version 1.99.99.19), compris entre −9 223 372 036 854 775 808 et 9 223 372 036 854 775 807. Utiliser un nombre en dehors de cette plage produit des avertissements, des erreurs ou des résultats inattendus.

| Opérateurs binaires |                       |                       |                                                                                                                                                               |     |                                                   |
| ----                | ----                  | ----                  | ----                                                                                                                                                          |     |                                                   |
| Opérateur           | Nom                   | Exemple               | Commentaires                                                                                                                                                  |     |                                                   |
| ~                   | Négation bit à bit    | ~a                    |                                                                                                                                                               |     |                                                   |
| &                   | Conjonction bit à bit | a & b                 | Retourne les bits communs à l’entier a et à l’entier b. Si l’une des valeurs ou les deux sont des chaînes, l’esperluette concatène les chaînes en une seule.  |     |                                                   |
| \                   |                       | Disjonction bit à bit | a \                                                                                                                                                           | b   | Retourne les bits de l’entier a ou de l’entier b. |
| \<\<                | Décalage à gauche     | a \<\< b              | Retourne les bits de l’entier a décalés de b positions vers la gauche. Chaque position double la valeur.                                                      |     |                                                   |
| \>\>                | Décalage à droite     | a \>\> b              | Retourne les bits de l’entier a décalés de b positions vers la droite. Chaque position divise la valeur par deux ; les bits qui sortent à droite sont perdus. |     |                                                   |

Les deux opérateurs de décalage sont prioritaires sur `&` et `|`, mais pas sur `+` et `-` : `a + b << c` signifie donc `(a + b) << c`. Voir [Ordre des opérations](./orderofoperators.md).

Un nombre de positions négatif décale dans l’autre sens : `a << -2` donne le même résultat que `a >> 2`. Un décalage de 64 positions ou plus retourne 0.

Le décalage agit sur la suite de bits de la valeur, sans extension du signe. Un décalage à droite ne propage jamais le bit de signe : `-8 >> 1` retourne donc un grand nombre positif et non -4 — utilisez `\` ([division entière](./arithmeticoperators.md)) pour diviser par deux en gardant le signe. Un décalage à gauche peut amener un bit à la position du signe et produire un résultat négatif.
