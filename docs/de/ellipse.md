---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Anweisung)

### Format

**ellipse** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md)\
**ellipse** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md) )

### Beschreibung

Zeichnet eine Ellipse mit den aktuellen Stift- und Pinselfarben. Die Ellipse füllt das Rechteck von [Breite](./numericexpressions.md) x [Höhe](./numericexpressions.md) Pixeln aus, dessen linke obere Ecke bei [x_Position](./numericexpressions.md),[y_Position](./numericexpressions.md) liegt – dasselbe umschließende Rechteck, das [Rect](./rect.md) zeichnen würde.

Der Umriss wird in der aktuellen Stiftfarbe und -breite gezeichnet (siehe [PenWidth](./penwidth.md)), das Innere wird mit der aktuellen Pinselfarbe gefüllt (siehe [Color](./color.md)). Mit der Pinselfarbe CLEAR zeichnest du eine ungefüllte Ellipse.

Sind [Breite](./numericexpressions.md) und [Höhe](./numericexpressions.md) gleich, entsteht ein Kreis. Beachte, dass [Circle](./circle.md) über Mittelpunkt und Radius positioniert wird, **ellipse** dagegen über die linke obere Ecke eines umschließenden Rechtecks.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

zeichnet\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Verfügbarkeit

In BASIC-256 vorhanden, aber bisher nicht dokumentiert. Hier beschrieben anhand des Quellcodes des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
