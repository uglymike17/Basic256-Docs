---
title: "Logische Operatoren"
sidebar_label: "Logische Operatoren"
---

#### Logische Operatoren

Logische Operatoren arbeiten mit booleschen Werten (wahr/falsch). Diese Werte kommen oft als [boolesche Konstanten](./booleanconstants.md) und aus [Vergleichsoperatoren](./comparisonoperators.md).

| Logische Operatoren |                               |         |             |
|-------------------|-------------------------------|---------|-------------|
| Operator          | Name                          | Beispiel | Bemerkungen |
| NOT               | Logische Negation (NICHT)     | NOT a   |             |
| AND               | Logische Konjunktion (UND)    | a AND b |             |
| OR                | Logische Disjunktion (ODER)   | a OR b  |             |
| XOR               | Exklusives ODER               | a XOR b |             |

##### Not

Auch boolesche Negation genannt.

|           |        |
|-----------|--------|
| not true  | falsch |
| not false | wahr   |

##### And

Auch boolesches Produkt genannt.

|                 |        |
|-----------------|--------|
| false and false | falsch |
| false and true  | falsch |
| true and false  | falsch |
| true and true   | wahr   |

##### Or

Auch boolesche Addition genannt.

|                |        |
|----------------|--------|
| false or false | falsch |
| false or true  | wahr   |
| true or false  | wahr   |
| true or true   | wahr   |

##### Xor

Das exklusive Oder: „Entweder du behältst den Kuchen XOR du isst ihn.“

|                 |        |
|-----------------|--------|
| false xor false | falsch |
| false xor true  | wahr   |
| true xor false  | wahr   |
| true xor true   | falsch |
