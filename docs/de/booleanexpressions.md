---
title: "Boolesche Ausdrücke"
sidebar_label: "Boolesche Ausdrücke"
---

## Boolesche Ausdrücke

Ein boolescher Ausdruck ist ein Ausdruck, der eine Ja-Nein-Frage beantwortet, also wahr oder falsch ist.

BASIC-256 hat keinen eigenen booleschen Typ. Wahr ist die ganze Zahl **1** und falsch die ganze Zahl **0** (siehe [Boolesche Konstanten](./booleanconstants.md)). Ein boolescher Ausdruck ist also ein Ganzzahl-Ausdruck, dessen Wert zufällig einer dieser beiden ist. Die Antwort kann deshalb in einer Variable gespeichert, ausgegeben oder sogar aufsummiert werden.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

zeigt

    1
    0
    2

Boolesche Ausdrücke werden mit [Vergleichsoperatoren](./comparisonoperators.md), [logischen Operatoren](./logicaloperators.md), den Konstanten **true** und **false** und mit jeder Funktion gebildet, die eine Ja-Nein-Frage beantwortet, etwa [Exists](./exists.md) oder [IsNumeric](./isnumeric.md).

### Wann ein Wert als wahr gilt

Überall, wo ein Wahrheitswert erwartet wird – in einem [If](./if.md), einem [While](./while.md) oder einem [Until](./do.md) oder auf einer Seite von NOT, AND, OR und XOR –, darf jeder Wert stehen. Er wird so beurteilt:

|  |  |
|----|----|
| Wert | Gilt als |
| Eine ganze Zahl | Wahr, wenn sie nicht null ist. |
| Eine Dezimalzahl | Wahr, wenn sie um mehr als 0.00000001 von null abweicht. Eine kleinere Zahl wie 0.000000001 gilt als **falsch**. |
| Eine Zeichenkette | Wahr, wenn sie nicht leer ist. Jede nicht leere Zeichenkette ist wahr, auch “0” und “false”. |
| Eine Variable, der nie ein Wert zugewiesen wurde | Falsch. |
| Ein Array oder eine Map | Nicht erlaubt. Das Programm hält mit „Unable to convert to a Boolean“ an. |

### Wie zwei Werte verglichen werden

Was ein Vergleich tatsächlich vergleicht, hängt von den Typen der beiden Werte ab:

|  |  |
|----|----|
| Beide Werte | Werden verglichen |
| Zwei ganze Zahlen | Exakt. |
| Zwei Zeichenketten | Zeichen für Zeichen anhand der Zeichencodes. Der Vergleich unterscheidet Groß- und Kleinschreibung, und “Z” kommt vor “a”. |
| Alles andere | Als Dezimalzahlen; sie gelten als gleich, wenn sie um höchstens 0.00000001 voneinander abweichen. |

Die letzte Zeile gilt auch, wenn eine Zeichenkette mit einer Zahl verglichen wird: Die Zeichenkette wird zuerst in eine Zahl umgewandelt, und eine Zeichenkette, die keine Zahl ist, zählt als 0 und meldet „Unable to convert to a number“.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

zeigt

    1
    1
    1
    1

Die letzte Zeile ist nicht das, was die meisten Programmiersprachen liefern. 0.1 + 0.2 ist in binärer Arithmetik nicht exakt 0.3, aber der Unterschied ist weit kleiner als 0.00000001, deshalb hält BASIC-256 die beiden für gleich.

### Beide Seiten werden immer ausgewertet

AND und OR hören nicht vorzeitig auf. Beide Seiten werden berechnet, bevor der Operator angewendet wird, auch wenn die linke Seite die Antwort schon festlegt. Ein Funktionsaufruf rechts von einem AND findet deshalb immer statt.

### Nicht dasselbe wie die Bit-Operatoren

NOT, AND, OR und XOR arbeiten mit dem Wahrheitswert eines ganzen Werts. Die [bitweisen Operatoren](./bitwiseoperators.md) arbeiten mit den einzelnen Bits einer Zahl. Sie sind nicht austauschbar:

    print 6 and 3
    print 6 & 3

zeigt

    1
    2

Sechs und drei sind beide ungleich null, also beide wahr, und „6 and 3“ ist wahr. Die Bits von sechs (110) und drei (011) haben nur ein Bit gemeinsam, deshalb ergibt „6 & 3“ zwei.

### Siehe auch

[Bitweise Operatoren](./bitwiseoperators.md), [Boolesche Konstanten](./booleanconstants.md), [Case](./case.md), [Vergleichsoperatoren](./comparisonoperators.md), [Do / Until](./do.md), [Ausdrücke](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Logische Operatoren](./logicaloperators.md), [Zeichenketten-Ausdrücke](./stringexpressions.md), [Variablen](./variables.md), [While](./while.md)

### Verfügbarkeit

In BASIC-256 vorhanden, aber nie beschrieben – diese Seite war leer. Geschrieben anhand des Quellcodes des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
