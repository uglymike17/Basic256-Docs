---
title: "Bitweise Operatoren"
sidebar_label: "Bitweise Operatoren"
---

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
