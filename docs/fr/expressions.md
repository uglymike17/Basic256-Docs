---
title: "Expressions"
sidebar_label: "Expressions"
---

## Expressions

Une expression est une combinaison de constantes (entières, décimales et chaînes), de fonctions (intégrées ou définies par l’utilisateur) et d’opérateurs qui produit une seule valeur quand l’expression est évaluée.

### Expressions numériques

Dans BASIC-256, les expressions numériques sont de deux sortes : 1) les entiers et 2) les nombres décimaux (à virgule flottante). On les construit avec les [opérateurs arithmétiques](./arithmeticoperators.md) et des fonctions, à partir de [constantes numériques](./numericconstants.md) et de [variables](./variables.md).

#### Expressions entières

Les expressions entières sont les expressions qui retournent un nombre entier.

Quelques exemples :

| Expressions entières |
|----------------------|
| 10                   |
| ABS(-2345)           |
| int(9.987)           |
| 5\*8                 |

Les entiers positifs peuvent aussi s’écrire en binaire (base 2), en octal (base 8) et en hexadécimal (base 16). Faites précéder les valeurs binaires de 0b (0b1110 = 14), les valeurs octales de 0o (0o177 = 127) et les valeurs hexadécimales de 0x (0xff = 255).

#### Expressions décimales

Les expressions qui retournent un nombre décimal, même s’il se termine par .0, sont appelées expressions décimales (à virgule flottante).

Quelques exemples :

| Expressions décimales |
|-----------------------|
| 3/7                   |
| float(56)             |
| sin(2\*pi)            |

Les très grands et très petits nombres décimaux peuvent aussi s’écrire en notation scientifique E (ajoutée dans la version 0.9.9.46). <https://fr.wikipedia.org/wiki/Notation_scientifique>

| Notation scientifique E |                |
|-------------------------|----------------|
| Notation E              | Nombre décimal |
| 2e0                     | 2              |
| 3e2                     | 300            |
| 1.234e10                | 12340000000    |
| -5.3e4                  | -53000         |
| 2e-1                    | 0.2            |
| 5.12e-9                 | 0.00000000512  |

### Expressions chaînes

Les expressions chaînes retournent du texte. On les construit avec les [opérateurs de chaînes](./stringoperators.md) et les fonctions qui retournent du texte, à partir de [constantes chaînes](./stringconstants.md) et de [variables](./variables.md). Voir [Expressions chaînes](./stringexpressions.md).

### Expressions booléennes

Les expressions booléennes répondent à une question par vrai ou faux. On les construit avec les [opérateurs de comparaison](./comparisonoperators.md) et les [opérateurs logiques](./logicaloperators.md). Il n’existe pas de type booléen à part : vrai est le nombre 1 et faux le nombre 0. Voir [Expressions booléennes](./booleanexpressions.md).

### Expressions régulières

Les [expressions régulières](./regularexpressions.md) sont de simples chaînes, mais écrites dans un format particulier qui sert à rechercher et à remplacer du texte.
