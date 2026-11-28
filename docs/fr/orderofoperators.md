---
title: "Ordre des opérations"
sidebar_label: "Ordre des opérations"
---

#### Ordre des opérations

Les opérateurs sont évalués selon un ensemble de règles strictes, appelé « ordre des opérations » (priorité des opérateurs).

| Ordre des opérations |                      |                                                           |                              |
| ----                 | ----                 | ----                                                      |                              |
| Niveau               | Opérateurs           | Catégorie/Description                                     |                              |
| 1                    | ( )                  | Regroupement                                              |                              |
| 2                    | ^                    | Puissance                                                 |                              |
| 3                    | \- ~                 | Moins unaire et négation bit à bit (NOT)                  |                              |
| 4                    | \* / \\ % mod        | Multiplication, division, division entière et reste (Mod) |                              |
| 5                    | \+ -                 | Addition/concaténation et soustraction                    |                              |
| 6                    | \<\< \>\>            | Décalage à gauche et à droite                             |                              |
| 7                    | & \                  |                                                           | Et bit à bit et Ou bit à bit |
| 8                    | cross                | Produit vectoriel                                         |                              |
| 9                    | dot                  | Produit scalaire                                          |                              |
| 10                   | \< \<= \> \>= = \<\> | Comparaison (nombres et chaînes)                          |                              |
| 11                   | NOT                  | Non logique                                               |                              |
| 12                   | AND                  | Et logique                                                |                              |
| 13                   | OR XOR               | Ou logique et ou exclusif logique                         |                              |
| 14                   | ;                    | Concaténation                                             |                              |

L’opérateur de concaténation `;` a la priorité la plus faible de tous : `a ; b or c` est donc évalué comme `a ; (b or c)`. Utilisez des parenthèses si vous voulez dire `(a ; b) or c`.
