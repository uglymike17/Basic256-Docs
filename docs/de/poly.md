---
title: "Poly"
sidebar_label: "Poly"
---

## Poly (Anweisung)

### Format

**poly** [Variable\[](./arrays.md)\]\
**poly** ( [Variable\[](./arrays.md)\] )\
**poly** [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**poly** [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)

### Beschreibung

Zeichnet ein Vieleck (Polygon). Die Seiten des Vielecks sind durch die Werte im Array festgelegt, die nacheinander als x,y-Paare gespeichert sein sollten. Die Länge eines eindimensionalen Arrays geteilt durch 2 oder die Zeilenzahl eines zweidimensionalen Arrays bestimmt die Anzahl der Punkte.

Eindimensionale Arrays und Listen müssen mindestens sechs Werte und eine gerade Anzahl von Werten haben. Ein zweidimensionales Array darf 3 oder mehr Zeilen haben, muss aber zwei Spalten haben.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    # mit einem Array
    clg blue
    color green
    dim tri = {100, 100, 400, 400, 100, 400}
    poly tri[]

    # mit einer Liste
    clg blue
    color green
    poly {{100, 100}, {400, 400}, {100, 400}}

Beide Programme zeichnen mit der Anweisung poly Folgendes:\
![poly.png](@site/static/img/wiki/en/poly.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|  |  |
|----|----|
| 0.9.4 | Die Anzahl der Punkte im Array-Argument wurde aus der Anweisung poly entfernt |
| 1.99.99.55 | Unterstützung für zweidimensionale Listen hinzugefügt |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
