---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Anweisung)

### Format

**chord** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**chord** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )\
**chord** [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**chord** ( [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )

### Beschreibung

Zeichnet eine Fläche, die von einem Bogen und einer Sehne (einem Kreisabschnitt) eines Kreises oder einer Ellipse begrenzt wird, innerhalb eines umschließenden Rechtecks (festgelegt durch [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md) und [Höhe](./numericexpressions.md)) oder innerhalb eines Quadrats, das einen Kreis umschließt (festgelegt durch [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md) und [Radius](./numericexpressions.md)). Die Winkel werden im Bogenmaß angegeben und von der 12-Uhr-Position aus im Uhrzeigersinn gemessen.

Wie das Beispiel unten zeigt, lässt sich mit chord auch ein gefüllter Kreis oder eine gefüllte Ellipse zeichnen, indem die Winkelbreite einmal ganz herum reicht (2\*pi).

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # Beispiel für die Anweisung chord, hinzugefügt in 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

zeichnet\
![chord_example](@site/static/img/wiki/chord_example.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|            |                                                        |
|------------|--------------------------------------------------------|
| 0.9.9.25   | Neu in dieser Version                                  |
| 1.99.99.65 | Umschließendes Quadrat über einen Kreis hinzugefügt    |
