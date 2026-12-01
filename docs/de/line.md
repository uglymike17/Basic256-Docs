---
title: "Line"
sidebar_label: "Line"
---

## Line (Anweisung)

### Format

**line** [x1_Position](./integerexpressions.md), [y1_Position](./integerexpressions.md), [x2_Position](./integerexpressions.md), [y2_Position](./integerexpressions.md)\
**line** ( [x1_Position](./integerexpressions.md), [y1_Position](./integerexpressions.md), [y2_Position](./integerexpressions.md), [y2_Position](./integerexpressions.md) )

### Beschreibung

Zeichnet mit der aktuellen Stift[farbe](./color.md) eine Linie vom Punkt ([x1_Position](./integerexpressions.md), [y1_Position](./integerexpressions.md)) zum Punkt ([x2_Position](./integerexpressions.md), [y2_Position](./integerexpressions.md)). Die Linienbreite lässt sich mit der Anweisung [PenWidth](./penwidth.md) einstellen.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

zeichnet\
![Line](@site/static/img/wiki/line.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|     |     |
|-----|-----|
|     |     |
