---
title: "Rangfolge der Operatoren"
sidebar_label: "Rangfolge der Operatoren"
---

#### Rangfolge der Operatoren

Operatoren werden nach festen Regeln ausgewertet. Diese Regeln heißen „Rangfolge der Operatoren“.

| Rangfolge der Operatoren |  |  |
|----|----|----|
| Stufe | Operatoren | Kategorie/Beschreibung |
| 1 | ( ) | Gruppierung |
| 2 | ^ | Potenz |
| 3 | \- ~ | Unäres Minus und bitweise Negation (NOT) |
| 4 | \* / \\ % mod | Multiplikation, Division, Ganzzahldivision und Rest (Mod) |
| 5 | \+ - | Addition/Verkettung und Subtraktion |
| 6 | \<\< \>\> | Bitweise Verschiebung nach links und rechts |
| 7 | & \| | Bitweises UND und bitweises ODER |
| 8 | cross | Vektorielles Kreuzprodukt |
| 9 | dot | Skalarprodukt von Vektoren |
| 10 | \< \<= \> \>= = \<\> | Vergleich (Zahlen und Zeichenketten) |
| 11 | NOT | Nicht |
| 12 | AND | Logisches UND |
| 13 | OR XOR | Logisches ODER und logisches exklusives ODER |
| 14 | ; | Verkettung |

Der Verkettungsoperator `;` bindet schwächer als alle anderen Operatoren, `a ; b or c` wird also als `a ; (b or c)` ausgewertet. Setze Klammern, wenn du `(a ; b) or c` meinst.
