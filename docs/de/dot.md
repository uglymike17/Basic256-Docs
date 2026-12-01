---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Operator)

### Format

[VektorA](./arrays.md) **dot** [VektorB](./arrays.md)

gibt [Gleitkomma_Ausdruck](./floatexpressions.md) oder [Ganzzahl_Ausdruck](./integerexpressions.md) zurück, je nach Typ der Elemente.

### Beschreibung

Gibt das Skalarprodukt zweier Vektoren zurück – die beiden [Arrays](./arrays.md) werden Element für Element multipliziert und die Produkte addiert. Es ist genau dann null, wenn die beiden Vektoren senkrecht aufeinander stehen.

Beide Vektoren müssen gleich viele Elemente haben, aber nicht dieselbe Form: Eine Zeile, eine Spalte oder was immer [Mat Trn](./mat.md) zurückgibt, zählt als Vektor, weil die Elemente in der Reihenfolge gelesen werden, in der sie gespeichert sind.

Sind alle Elemente beider Vektoren ganze Zahlen, ist das Ergebnis eine ganze Zahl; eine Bruchzahl irgendwo macht das Ergebnis zu einer Bruchzahl.

**dot** bindet stärker als ein Vergleich und schwächer als **[cross](./cross.md)**, `a dot b cross c` ist also `a dot (b cross c)` und `a dot b = 0` ist `(a dot b) = 0`.

### Beispiel

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # der Kosinus des Winkels zwischen zwei Vektoren
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

gibt aus

    32
    25
    0

### Fehler

| Fehler | Ursache |
|----|----|
| 136 | Ein Operand ist kein Array. |
| 137 | Die beiden Vektoren haben unterschiedlich viele Elemente. |
| 139 | Einem Element des Vektors wurde nie ein Wert gegeben. |

### Siehe auch

[Arrays](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vektoroperatoren](./vectoroperators.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
