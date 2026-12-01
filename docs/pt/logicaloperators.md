---
title: "Operadores lógicos"
sidebar_label: "Operadores lógicos"
---

#### Operadores lógicos

Os operadores lógicos trabalham com valores booleanos (verdadeiro/falso). Estes valores vêm muitas vezes de [constantes booleanas](./booleanconstants.md) e de [operadores de comparação](./comparisonoperators.md).

| Operadores lógicos |                               |         |          |
|-------------------|-------------------------------|---------|----------|
| Operador          | Nome                          | Exemplo | Comentários |
| NOT               | Negação lógica                | NOT a   |          |
| AND               | Conjunção lógica              | a AND b |          |
| OR                | Disjunção lógica              | a OR b  |          |
| XOR               | Disjunção lógica exclusiva    | a XOR b |          |

##### Not

Também conhecido como negação booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

Também conhecido como produto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

Também conhecido como soma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

O “ou” exclusivo. “Ou guardas o bolo XOR comes o bolo.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
