---
title: "Logische operatoren"
sidebar_label: "Logische operatoren"
---

#### Logische operatoren

Logische operatoren werken met booleaanse waarden (waar/onwaar). Die waarden komen vaak van [booleaanse constanten](./booleanconstants.md) en [vergelijkingsoperatoren](./comparisonoperators.md).

| Logische operatoren |                                                |           |             |
|---------------------|------------------------------------------------|-----------|-------------|
| Operator            | Naam                                           | Voorbeeld | Opmerkingen |
| NOT                 | Logische negatie (niet)                        | NOT a     |             |
| AND                 | Logische conjunctie (en)                       | a AND b   |             |
| OR                  | Logische disjunctie (of)                       | a OR b    |             |
| XOR                 | Logische exclusieve disjunctie (exclusieve of) | a XOR b   |             |

##### Not (niet)

Ook booleaanse negatie genoemd.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And (en)

Ook booleaans product genoemd.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or (of)

Ook booleaanse optelling genoemd.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor (exclusieve of)

De exclusieve of. “Je kan je taart hebben XOR je kan ze opeten.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
