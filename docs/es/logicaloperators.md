---
title: "Operadores lógicos"
sidebar_label: "Operadores lógicos"
---

#### Operadores lógicos

Los operadores lógicos trabajan con valores booleanos (verdadero/falso). Estos valores suelen venir de [constantes booleanas](./booleanconstants.md) y de [operadores de comparación](./comparisonoperators.md).

| Operadores lógicos |                                  |         |             |
|--------------------|----------------------------------|---------|-------------|
| Operador           | Nombre                           | Ejemplo | Comentarios |
| NOT                | Negación lógica                  | NOT a   |             |
| AND                | Conjunción lógica                | a AND b |             |
| OR                 | Disyunción lógica                | a OR b  |             |
| XOR                | Disyunción lógica exclusiva      | a XOR b |             |

##### Not

También llamado negación booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

También llamado producto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

También llamado suma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

El o exclusivo. “O guardas el pastel XOR te lo comes.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
