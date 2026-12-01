---
title: "Vektoroperatoren"
sidebar_label: "Vektoroperatoren"
---

## Dot, Cross, Norm, Unit

### Format

[VektorA](./arrays.md) **dot** [VektorB](./arrays.md)\
[VektorA](./arrays.md) **cross** [VektorB](./arrays.md)\
**norm** ( [Vektor](./arrays.md) )\
**unit** ( [Vektor](./arrays.md) )

### Beschreibung

Die Vektoroperatoren rechnen mit Vektoren in gewöhnlichen BASIC-256-[Arrays](./arrays.md). Sie sind keine neue Art von Variable – ein Vektor ist einfach ein Array mit den Zahlen des Vektors, mit [Dim](./dim.md) angelegt oder als [Array-Literal](./arrays.md) ausgeschrieben.

    Velocity = {3, 4}          # ein zweidimensionaler Vektor
    Facing = {0, 0, 1}         # ein dreidimensionaler

Ein Array wird als einfache Liste seiner Elemente gelesen, in der gespeicherten Reihenfolge; eine Zeile, eine Spalte und was immer [Mat Trn](./mat.md) zurückgibt, funktionieren also alle als Vektoren. Nur die **Anzahl** der Elemente muss auf beiden Seiten übereinstimmen – nicht die Form.

| Operator | Ergibt | Beschreibung |
|----|----|----|
| a **dot** b | eine Zahl | Das Skalarprodukt. Wie sehr die beiden Vektoren in dieselbe Richtung zeigen. |
| a **cross** b | einen Vektor oder eine Zahl | Das Kreuzprodukt. Ein Vektor, wenn beide Seiten drei Elemente haben; die einzelne Drehzahl, wenn beide zwei haben. |
| **norm**(v) | eine Zahl | Die Länge des Vektors. |
| **unit**(v) | einen Vektor | Derselbe Vektor, auf die Länge eins gebracht. |

Ganze Zahlen bleiben ganze Zahlen. Das Skalarprodukt zweier Vektoren aus ganzen Zahlen ist eine ganze Zahl, genau wie **a \* b** bei zwei Einzelwerten, und eine Bruchzahl irgendwo macht das Ergebnis zu einer Bruchzahl. **norm** und **unit** sind die Ausnahme – eine Quadratwurzel ist nur zufällig eine ganze Zahl, deshalb sind ihre Ergebnisse immer Dezimalzahlen.

#### Dot

**a dot b** multipliziert die beiden Vektoren Element für Element und addiert die Ergebnisse.

    print {1,2,3} dot {4,5,6}

gibt aus

    32

denn 1×4 + 2×5 + 3×6 ist 32.

Das Skalarprodukt ist gleich, egal in welcher Reihenfolge es geschrieben wird, und es ist genau dann null, wenn die beiden Vektoren senkrecht aufeinander stehen. Es ist auch **norm**(a) × **norm**(b) × der Kosinus des Winkels zwischen ihnen; so bestimmt man üblicherweise diesen Winkel:

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Beide Vektoren müssen gleich viele Elemente haben. Jede Anzahl ist möglich – zwei, drei oder hundert.

#### Cross

**a cross b** liefert in drei Dimensionen den Vektor, der auf beiden senkrecht steht:

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

gibt aus

    -3,6,-3

Das Ergebnis hat die Form des linken Vektors; eine Zeile mit irgendetwas gekreuzt ergibt also eine Zeile, eine Spalte eine Spalte.

**a cross b** liefert in zwei Dimensionen statt eines Vektors eine einzelne Zahl – die Zahl, die das dritte Element des dreidimensionalen Ergebnisses wäre:

    print {3,4} cross {5,6}

gibt aus

    -2

Das Vorzeichen dieser Zahl sagt, in welche Richtung sich die beiden Vektoren zueinander drehen. So findet ein zweidimensionales Programm ein Drehmoment, eine Umlaufrichtung oder heraus, auf welcher Seite einer Linie ein Punkt liegt. Sie ist null, wenn die beiden Vektoren parallel sind.

Ein Kreuzprodukt mit anderen als zwei oder drei Elementen ist ein Fehler.

#### Norm

**norm**(v) ist die Länge des Vektors – die Quadratwurzel aus der Summe der Quadrate seiner Elemente, also dasselbe wie die Quadratwurzel aus **v dot v**.

    print norm({3,4})

gibt aus

    5.0

Es funktioniert mit jeder Anzahl von Elementen, und das Ergebnis ist immer eine Dezimalzahl.

#### Unit

**unit**(v) ist derselbe Vektor, auf die Länge eins gebracht, in der Form, in der er kam. Es ist eine Richtung, aus der die Entfernung herausgenommen ist – genau das, was ein Programm braucht, wenn sich etwas mit einer festen Geschwindigkeit bewegen soll, egal wie weit sein Ziel entfernt ist.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

gibt aus

    0.6,0.8

Jedes Element des Ergebnisses ist eine Dezimalzahl. **unit** eines Vektors ohne Länge – eines, dessen Elemente alle null sind – ist ein Fehler, weil es keine Richtung zurückzugeben gibt.

#### Rangfolge

**cross** bindet stärker als **dot**, und beide binden stärker als ein Vergleich; die beiden Spatprodukte lesen sich also so, wie man sie auf Papier schreibt, und ein Skalarprodukt kann ohne Klammern verglichen werden:

    a dot b cross c        ist    a dot (b cross c)
    a cross b dot c        ist    (a cross b) dot c
    if a dot b = 0 then    ist    if (a dot b) = 0 then

Wo sie zwischen den übrigen stehen, siehst du unter [Rangfolge der Operatoren](./orderofoperators.md).

### Beispiel

    # der Winkel zwischen zwei Vektoren und die Richtung, die auf beiden senkrecht steht

    a = {1, 0, 0}
    b = {0, 1, 0}

    print "a dot b       = "; a dot b
    print "angle         = "; degrees(acos((a dot b) / (norm(a) * norm(b)))); " degrees"

    c = a cross b
    print "a cross b     = "; c[0,0]; ","; c[0,1]; ","; c[0,2]
    print "at right angles to a  "; (c dot a) = 0
    print "at right angles to b  "; (c dot b) = 0

    print "length of {3,4,12} = "; norm({3,4,12})

    u = unit({3, 4})
    print "unit of {3,4} = "; u[0,0]; ","; u[0,1]
    print "and its length = "; norm(u)

gibt aus

    a dot b       = 0
    angle         = 90 degrees
    a cross b     = 0,0,1
    at right angles to a  1
    at right angles to b  1
    length of {3,4,12} = 13.0
    unit of {3,4} = 0.6,0.8
    and its length = 1.0

### Fehler

Alle lassen sich mit [Try](./try.md) oder [OnError](./onerror.md) abfangen.

| Fehler | Ursache |
|----|----|
| 136 | Ein Operand ist kein Array. |
| 137 | **dot** oder **cross** bekam zwei Vektoren mit unterschiedlich vielen Elementen. |
| 138 | **cross** bekam Vektoren mit anderen als zwei oder drei Elementen. |
| 139 | Einem Element des Vektors wurde nie ein Wert gegeben. |
| 140 | **unit** bekam einen Vektor der Länge null. |

### Ein längeres Beispiel

Das Programm **Examples/Physics/VectorProducts.kbs**, das BASIC-256 beiliegt, nimmt sich die vier Operatoren nacheinander vor: den Winkel zwischen zwei Pfeilen mit **dot**, auf welcher Seite einer Linie ein Punkt liegt, mit dem zweidimensionalen **cross**, einen Ball, der mit gleichmäßiger Geschwindigkeit der Maus folgt, mit **unit**, und ein sich drehendes Dreieck, beleuchtet nach der Richtung, in die es zeigt – das ist **unit** des **cross**-Produkts zweier seiner Kanten, schattiert nach seinem **dot**-Produkt mit dem Licht.

### Siehe auch

[Array-Längen](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operatoren](./operators.md), [Rangfolge der Operatoren](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.2     | Neu in dieser Version |
