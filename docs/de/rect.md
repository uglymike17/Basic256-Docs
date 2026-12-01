---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (Anweisung)

### Format

**rect** [x_Position](./numericexpressions.md),[y_Position](./numericexpressions.md),[Breite](./numericexpressions.md),[Höhe](./numericexpressions.md)\
**rect** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md) )

### Beschreibung

Zeichnet mit den aktuellen Stift- und Pinselfarben ein Rechteck von [Breite](./numericexpressions.md) x [Höhe](./numericexpressions.md) Pixeln. Die linke obere Ecke liegt bei [x_Position](./numericexpressions.md),[y_Position](./numericexpressions.md).

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

zeichnet\
![rect.png](@site/static/img/wiki/rect.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|     |     |
|-----|-----|
|     |     |
