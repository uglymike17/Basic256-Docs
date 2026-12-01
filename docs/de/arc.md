---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (Anweisung)

### Format

**arc** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**arc** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )\
**arc** [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**arc** ( [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )

### Beschreibung

Zeichnet einen Bogen (einen Teil eines Kreises oder einer Ellipse) innerhalb eines umschließenden Rechtecks (festgelegt durch [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md) und [Höhe](./numericexpressions.md)) oder innerhalb eines Quadrats, das einen Kreis umschließt (festgelegt durch [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md) und [Radius](./numericexpressions.md)). Die Winkel werden im Bogenmaß angegeben und von der 12-Uhr-Position aus im Uhrzeigersinn gemessen.

Mit Arc lässt sich auch ein nicht gefüllter Kreis oder eine Ellipse zeichnen, indem die Winkelbreite einmal ganz herum reicht (2\*pi).

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # Beispiel für die Anweisung arc, hinzugefügt in 0.9.9.25

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

zeichnet\
![arc_example](@site/static/img/wiki/arc_example.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|            |                                                        |
|------------|--------------------------------------------------------|
| 0.9.9.25   | Neu in dieser Version                                  |
| 1.99.99.65 | Umschließendes Quadrat über einen Kreis hinzugefügt    |
