---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Operator)

### Format

[VektorA](./arrays.md) **cross** [VektorB](./arrays.md)

gibt ein [Array](./arrays.md) zurück, wenn beide Vektoren drei Elemente haben, und einen [Gleitkomma_Ausdruck](./floatexpressions.md) oder [Ganzzahl_Ausdruck](./integerexpressions.md), wenn beide zwei haben.

### Beschreibung

Gibt das Kreuzprodukt zweier Vektoren zurück, die in [Arrays](./arrays.md) stehen.

Haben beide Vektoren **drei** Elemente, ist das Ergebnis der Vektor, der auf beiden senkrecht steht, und er hat die Form des linken Vektors – aus einer Zeile wird eine Zeile, aus einer Spalte eine Spalte.

Haben beide Vektoren **zwei** Elemente, ist das Ergebnis eine einzelne Zahl: die, die das dritte Element des dreidimensionalen Ergebnisses wäre. Ihr Vorzeichen sagt, in welche Richtung sich die beiden Vektoren zueinander drehen. So findet ein zweidimensionales Programm ein Drehmoment, eine Umlaufrichtung oder heraus, auf welcher Seite einer Linie ein Punkt liegt. Sie ist null, wenn die beiden Vektoren parallel sind.

Beide Vektoren müssen gleich viele Elemente haben, und zwar zwei oder drei. Sind alle Elemente beider Vektoren ganze Zahlen, besteht auch das Ergebnis aus ganzen Zahlen.

**cross** bindet stärker als **[dot](./dot.md)**, `a cross b dot c` ist also `(a cross b) dot c` und `a dot b cross c` ist `a dot (b cross c)`.

### Beispiel

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

gibt aus

    -3,6,-3
    0
    -2
    0

Die Null in der zweiten Zeile kommt daher, dass das Kreuzprodukt senkrecht auf dem steht, woraus es entstanden ist, und die Null in der letzten daher, dass die beiden Vektoren parallel sind.

### Fehler

| Fehler | Ursache |
|----|----|
| 136 | Ein Operand ist kein Array. |
| 137 | Die beiden Vektoren haben unterschiedlich viele Elemente. |
| 138 | Die Vektoren haben weder zwei noch drei Elemente. |
| 139 | Einem Element des Vektors wurde nie ein Wert gegeben. |

### Siehe auch

[Arrays](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vektoroperatoren](./vectoroperators.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
