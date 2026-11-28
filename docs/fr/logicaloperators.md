---
title: "Opérateurs logiques"
sidebar_label: "Opérateurs logiques"
---

#### Opérateurs logiques

Les opérateurs logiques travaillent sur des valeurs booléennes (vrai/faux). Ces valeurs proviennent souvent de [constantes booléennes](./booleanconstants.md) et d’[opérateurs de comparaison](./comparisonoperators.md).

| Opérateurs logiques |                               |         |              |
|---------------------|-------------------------------|---------|--------------|
| Opérateur           | Nom                           | Exemple | Commentaires |
| NOT                 | Négation logique              | NOT a   |              |
| AND                 | Conjonction logique           | a AND b |              |
| OR                  | Disjonction logique           | a OR b  |              |
| XOR                 | Disjonction logique exclusive | a XOR b |              |

##### Not

Aussi appelé négation booléenne.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

Aussi appelé produit booléen.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

Aussi appelé addition booléenne.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

Le ou exclusif. « Avoir le beurre XOR l’argent du beurre. »

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
