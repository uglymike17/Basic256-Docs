---
title: "Operatoren"
sidebar_label: "Operatoren"
---

## Operatoren

Was ist eine Operation, was ist ein Operator …

#### Arithmetische Operatoren

Arithmetische Operatoren sind die Rechenarten der einfachen Mathematik mit ganzen Zahlen und Gleitkommazahlen.

| Arithmetische Operatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| \+ | Addition | a + b | Addiert zwei numerische Werte. Sind beide ganze Zahlen, ist das Ergebnis eine ganze Zahl. Ist einer oder sind beide Werte Gleitkommazahlen, ist das Ergebnis eine Gleitkommazahl. Ist einer oder sind beide Werte Zeichenketten, verkettet der Plus-Operator die Zeichenketten. |
| \- | Subtraktion | a - b | Subtrahiert zwei numerische Werte. Waren beide ganze Zahlen und gab es keinen Überlauf, wird eine ganze Zahl zurückgegeben, sonst eine Gleitkommazahl. |
| \* | Multiplikation | a \* b | Multipliziert die beiden Zahlen. Waren beide ganze Zahlen und gab es keinen Überlauf, wird eine ganze Zahl zurückgegeben, sonst eine Gleitkommazahl. |
| / | Division | a / b | Gibt als Gleitkommazahl zurück, wie oft b in a passt. |
| \\ | Ganzzahldivision | a \\ b | Gibt zurück, wie oft b ganz in a passt. |
| % | Modulo | a % b | Gibt den Rest der Ganzzahldivision von a durch b zurück. |
| mod | Modulo | a mod b | Gibt den Rest der Ganzzahldivision von a durch b zurück. Wortform von `%`. |

### Versionsgeschichte

|         |                                                         |
|---------|---------------------------------------------------------|
| 2.0.0.0 | Alias ‚mod‘ für Modulo hinzugefügt.                     |
| 2.2     | ‚mod‘ darf in beliebiger Groß-/Kleinschreibung stehen. |

#### Zeichenkettenoperatoren

Zeichenkettenoperatoren führen eine Operation aus, die Verkettung heißt. Verkettung bedeutet, zwei oder mehr Zeichenketten zu einer längeren zusammenzufügen.

| Zeichenkettenoperatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| ; | Verkettung | a ; b | Verkettet immer (wandelt Zahlen in Zeichenketten um) |
| \+ | Verkettung | a + b | Hängt b an das Ende von a (wenn a oder b oder beide keine Zahlen sind, siehe [IsNumeric](./isnumeric.md)). |
| & | Verkettung | a & b | Hängt b an das Ende von a (wenn a oder b oder beide keine Zahlen sind, siehe [IsNumeric](./isnumeric.md)). |
| \* | Wiederholung | a \* i | Wiederholt die Zeichenkette a i-mal (i ganzzahlig). Ist i \<= 0, wird eine leere Zeichenkette zurückgegeben. |

### Versionsgeschichte

|         |                                                       |
|---------|-------------------------------------------------------|
| 2.0.0.0 | Wiederholung von Zeichenketten mit dem Operator ‚\*‘ hinzugefügt. |

#### Vergleichsoperatoren

Vergleichsoperatoren vergleichen zwei Werte und geben einen [booleschen](./booleanconstants.md) Wert (wahr/falsch) zurück. Diese Operatoren werden meist in Anweisungen wie [If](./if.md), [Case](./case.md) und [While](./while.md) verwendet.

| Vergleichsoperatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| = | Gleich | a = b | Gibt wahr zurück, wenn beide Werte gleich sind |
| \< | Kleiner als | a \< b |  |
| \> | Größer als | a \> b |  |
| \<= | Kleiner oder gleich | a \<= b |  |
| \>= | Größer oder gleich | a \>= b |  |
| \<\> | Ungleich | a \<\> b |  |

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

#### Bitweise Operatoren

Bitweise Operatoren arbeiten nur mit langen Ganzzahlwerten (seit 1.99.99.19) im Bereich von −9.223.372.036.854.775.808 bis 9.223.372.036.854.775.807. Wer eine Zahl außerhalb dieses Bereichs verwendet, bekommt Warnungen, Fehler und/oder unerwartete Ergebnisse.

| Bitweise Operatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| ~ | Bitweise Negation | ~a |  |
| & | Bitweises UND | a & b | Gibt die Bits zurück, die sowohl in der ganzen Zahl a als auch in der ganzen Zahl b gesetzt sind. Ist einer oder sind beide Werte Zeichenketten, verkettet das kaufmännische Und die Zeichenketten zu einer einzigen Zeichenkette. |
| \| | Bitweises ODER | a \| b | Gibt die Bits zurück, die in der ganzen Zahl a oder in der ganzen Zahl b gesetzt sind. |
| \<\< | Bitweise Verschiebung nach links | a \<\< b | Gibt die Bits der ganzen Zahl a um b Stellen nach links verschoben zurück. Jede Stelle verdoppelt den Wert. |
| \>\> | Bitweise Verschiebung nach rechts | a \>\> b | Gibt die Bits der ganzen Zahl a um b Stellen nach rechts verschoben zurück. Jede Stelle halbiert den Wert; die Bits, die am Ende herausgeschoben werden, gehen verloren. |

Die beiden Verschiebeoperatoren binden stärker als `&` und `|`, aber schwächer als `+` und `-`, `a + b << c` bedeutet also `(a + b) << c`. Siehe [Rangfolge der Operatoren](./orderofoperators.md).

Eine negative Verschiebeanzahl verschiebt in die andere Richtung, `a << -2` ergibt also dasselbe wie `a >> 2`. Eine Verschiebung um 64 oder mehr Stellen ergibt 0.

Die Verschiebung arbeitet auf dem Bitmuster des Werts und erweitert das Vorzeichen nicht. Eine Rechtsverschiebung trägt das Vorzeichenbit nie mit nach unten, `-8 >> 1` ergibt also eine große positive Zahl statt -4 – verwende `\` ([Ganzzahldivision](./arithmeticoperators.md)), wenn du beim Halbieren das Vorzeichen behalten willst. Eine Linksverschiebung kann ein Bit an die Vorzeichenstelle schieben und so ein negatives Ergebnis liefern.

#### Vektoroperatoren

Vektoroperatoren rechnen mit Vektoren in gewöhnlichen [Arrays](./arrays.md). Ein Vektor ist einfach ein Array aus Zahlen – {x,y} in zwei Dimensionen, {x,y,z} in drei –, und nur die Anzahl der Elemente muss auf beiden Seiten übereinstimmen, nicht die Form.

| Vektoroperatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| [dot](./dot.md) | Skalarprodukt | a dot b | Gibt eine einzelne Zahl zurück: die beiden Vektoren Element für Element multipliziert und addiert. Sie ist genau dann null, wenn sie senkrecht aufeinander stehen. |
| [cross](./cross.md) | Kreuzprodukt | a cross b | Bei je drei Elementen wird der Vektor zurückgegeben, der auf beiden senkrecht steht. Bei je zwei Elementen die einzelne Zahl, die sagt, in welche Richtung sie sich drehen. |
| [norm](./norm.md) | Vektorlänge | norm(v) | Gibt die Länge des Vektors zurück. Immer eine Dezimalzahl. |
| [unit](./unit.md) | Einheitsvektor | unit(v) | Gibt denselben Vektor auf die Länge eins gebracht zurück – eine Richtung, aus der die Entfernung herausgenommen ist. |

Ganze Zahlen ergeben bei **dot** und **cross** eine ganze Zahl, genau wie bei **a \* b**. Das vollständige Bild findest du unter [Vektoroperatoren](./vectoroperators.md).

### Versionsgeschichte

|         |                       |
|---------|-----------------------|
| 2.2     | Neu in dieser Version |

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

#### Links zu den einzelnen Seiten

- [Arithmetische Operatoren](./arithmeticoperators.md)
- [Zeichenkettenoperatoren](./stringoperators.md)
- [Vergleichsoperatoren](./comparisonoperators.md)
- [Boolesche (logische) Operatoren](./logicaloperators.md)
- [Variablenoperatoren](./variableoperators.md)
- [Bitweise Operatoren](./bitwiseoperators.md)
- [Vektoroperatoren](./vectoroperators.md)
- [Rangfolge der Operatoren](./orderofoperators.md)
