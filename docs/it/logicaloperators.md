---
title: "Operatori logici"
sidebar_label: "Operatori logici"
---

#### Operatori logici

Gli operatori logici lavorano su valori booleani (vero/falso). Questi valori arrivano spesso da [costanti booleane](./booleanconstants.md) e da [operatori di confronto](./comparisonoperators.md).

| Operatori logici  |                               |         |          |
|-------------------|-------------------------------|---------|----------|
| Operatore         | Nome                          | Esempio | Commenti |
| NOT               | Negazione logica              | NOT a   |          |
| AND               | Congiunzione logica           | a AND b |          |
| OR                | Disgiunzione logica           | a OR b  |          |
| XOR               | Disgiunzione logica esclusiva | a XOR b |          |

##### Not

Detto anche negazione booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

Detto anche prodotto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

Detto anche somma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

L'“o” esclusivo. “O la botte piena XOR la moglie ubriaca.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
