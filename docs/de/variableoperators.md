---
title: "Variablenoperatoren"
sidebar_label: "Variablenoperatoren"
---

#### Variablenoperatoren

Die meisten Operatoren arbeiten mit einem oder zwei Ausdrücken (ganze Zahlen, Gleitkommazahlen, Zeichenketten und boolesche Werte), aber einige Operatoren arbeiten gezielt mit Variablen, Arrays und Array-Elementen. Diese Operatoren ändern den in einer Variable gespeicherten Wert direkt.

| Variablenoperatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| = | Einer Variable einen Wert zuweisen | a = 9 |  |
|  |  | z = “Hola.” |  |
|  |  | q\$ = 9.9 |  |
| += | Zu einer Variable addieren | a += 7 | Dasselbe wie a = a + 7 |
|  | An eine Variable anhängen | f += “.” | Dasselbe wie f = f + “.” |
| -= | Von einer Variable subtrahieren | a -= 9 | Dasselbe wie a = a - 9 |
| \*= | Eine Variable multiplizieren | a \*= 2 | Dasselbe wie a = a \* 2 |
| /= | Eine Variable dividieren | a /= 8 | Dasselbe wie a = a / 8 |
| &= | Bitweises UND in eine Variable | a &= 12 | Dasselbe wie a = a & 12. Ist einer der Werte keine Zahl, verkettet das kaufmännische Und stattdessen; s\$ &= "x" hängt also an eine Zeichenkette an. |
| ;= | An eine Variable anhängen | f\$ ;= 9 | Dasselbe wie f\$ = f\$ ; 9. Verkettet immer und wandelt Zahlen in Zeichenketten um. |
| ++ | Inkrement vorangestellt | ++a | Erhöht die Variable (um eins) und gibt den Wert nach dem Erhöhen zurück. (NUR für numerische Variablen oder Array-Elemente) |
| ++ | Inkrement nachgestellt | a++ | Gibt den Wert der Variable zurück und erhöht die Variable dann für den nächsten Zugriff um eins. (NUR für numerische Variablen oder Array-Elemente) |
| – | Dekrement vorangestellt | –a | Verringert die Variable (um eins) und gibt den Wert nach dem Verringern zurück. (NUR für numerische Variablen oder Array-Elemente) |
| – | Dekrement nachgestellt | a– | Gibt den Wert der Variable zurück und verringert die Variable dann für den nächsten Zugriff um eins. (NUR für numerische Variablen oder Array-Elemente) |
| [fill](./fill.md) | Array füllen | a fill 99 | Füllt ein (vorher mit [dim](./dim.md) angelegtes) Array mit einem einzigen Wert (ein Zeichenketten- oder numerischer Ausdruck) |
