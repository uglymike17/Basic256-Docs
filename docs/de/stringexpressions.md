---
title: "Zeichenketten-Ausdrücke"
sidebar_label: "Zeichenketten-Ausdrücke"
---

## Zeichenketten-Ausdrücke

Ein Zeichenketten-Ausdruck ist ein Ausdruck, dessen Wert Text ist. Er entsteht aus [Zeichenkettenkonstanten](./stringconstants.md), [Variablen](./variables.md), den [Zeichenkettenoperatoren](./stringoperators.md) und den vielen Funktionen, die Text zurückgeben.

### Den Text selbst schreiben

Eine Zeichenkettenkonstante kann zwischen doppelten oder einfachen Anführungszeichen stehen. Eine Konstante kann das Anführungszeichen, mit dem sie begonnen hat, nicht enthalten und nicht über das Zeilenende hinausgehen; die zweite Art von Anführungszeichen erlaubt also, dass ein Anführungszeichen im Text vorkommt:

    print "it's a nice day"
    print 'she said "hello"'

zeigt

    it's a nice day
    she said "hello"

### Text zusammenfügen

Vier Operatoren bauen längere Zeichenketten. Die vollständige Tabelle steht auf der Seite [Zeichenkettenoperatoren](./stringoperators.md); wichtig beim Lesen eines Ausdrucks ist, dass drei von ihnen zwei verschiedene Aufgaben haben:

|  |  |
|----|----|
| Operator | Was er tut |
| ; | Fügt immer zusammen. Zahlen werden vorher in Text umgewandelt. |
| \+ | Fügt zusammen, wenn eine Seite eine Zeichenkette ist; addiert, wenn beide Seiten Zahlen sind. |
| & | Fügt zusammen, wenn eine Seite eine Zeichenkette ist; verknüpft die Bits mit UND, wenn beide Seiten Zahlen sind. |
| \* | Wiederholt eine Zeichenkette eine bestimmte Anzahl von Malen. |

Entschieden wird nach dem **Typ** jedes Werts, nicht danach, wie er aussieht. Eine Zeichenkette aus Ziffern bleibt eine Zeichenkette:

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

zeigt

    15
    123
    123

Das Wiederholen funktioniert mit der Zeichenkette links und der Anzahl rechts. Andersherum geschrieben ist es eine Multiplikation, und der Text zählt als null:

    print "ab" * 3

zeigt

    ababab

Eine Wiederholungsanzahl von null oder weniger ergibt eine leere Zeichenkette.

### Zahlen als Text

Wird eine Zahl an eine Zeichenkette gehängt, wird sie genau so umgewandelt, wie [String](./string.md) es tun würde, unter Beachtung der in den Einstellungen festgelegten Anzahl von Dezimalstellen (standardmäßig zwölf). Ein berechneter Wert erscheint deshalb nicht unbedingt mit allen Stellen, die er hat.

### Wie lang eine Zeichenkette sein darf

Eine Zeichenkette kann bis zu 16777216 Zeichen enthalten. Eine Operation, die eine längere erzeugen würde, meldet einen Fehler, und das Ergebnis wird auf diese Länge gekürzt.

### Text vergleichen

Vergleicht man zwei Zeichenketten mit =, \<\>, \<, \>, \<= oder \>=, entsteht eine Antwort wahr oder falsch statt Text; die Regeln, auch dazu, was beim Vergleich einer Zeichenkette mit einer Zahl passiert, stehen auf der Seite [Boolesche Ausdrücke](./booleanexpressions.md).

### Funktionen, die Text zurückgeben

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) und [Upper](./upper.md) geben alle eine Zeichenkette zurück. [Instr](./instr.md), [Length](./length.md) und [Asc](./asc.md) nehmen Zeichenketten, geben aber eine Zahl zurück.

Manche Zeichenkettenfunktionen akzeptieren statt einfachen Suchtexts einen [regulären Ausdruck](./regularexpressions.md).

### Siehe auch

[Asc](./asc.md), [Boolesche Ausdrücke](./booleanexpressions.md), [Chr](./chr.md), [Ausdrücke](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Reguläre Ausdrücke](./regularexpressions.md), [Right](./right.md), [String](./string.md), [Zeichenkettenkonstanten](./stringconstants.md), [Zeichenkettenoperatoren](./stringoperators.md), [Variablen](./variables.md)

### Verfügbarkeit

In BASIC-256 vorhanden, aber nie beschrieben – diese Seite war leer. Geschrieben anhand des Quellcodes des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
