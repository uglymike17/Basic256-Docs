---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (Anweisung)

### Format

**circle** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Radius_Ausdruck](./numericexpressions.md)\
**circle** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Radius_Ausdruck](./numericexpressions.md) )

### Beschreibung

Zeichnet mit den aktuellen Stift- und Pinselfarben einen Kreis mit dem Mittelpunkt x,y und dem Radius r.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

zeichnet\
![Circle](@site/static/img/wiki/circle.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
