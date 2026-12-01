---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Anweisung)

### Format

**pie** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**pie** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )\
**pie** [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md)\
**pie** ( [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md), [Radius](./numericexpressions.md), [Startwinkel](./numericexpressions.md), [Öffnungswinkel](./numericexpressions.md) )

### Beschreibung

Zeichnet ein tortenstückförmiges Segment innerhalb eines umschließenden Rechtecks (festgelegt durch [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md) und [Höhe](./numericexpressions.md)) oder innerhalb eines Quadrats, das einen Kreis umschließt (festgelegt durch [Mittelpunkt_x_Position](./numericexpressions.md), [Mittelpunkt_y_Position](./numericexpressions.md) und [Radius](./numericexpressions.md)). Die Winkel werden im Bogenmaß angegeben und von der 12-Uhr-Position aus im Uhrzeigersinn gemessen.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

### Beispiel

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # Beispiel für die Anweisung pie, hinzugefügt in 0.9.9.25

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # die Breite des Tortenstücks im Bogenmaß berechnen
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # die Zahl des Werts außerhalb der Torte schreiben
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

zeichnet\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|            |                                                        |
|------------|--------------------------------------------------------|
| 0.9.9.25   | Neu in dieser Version                                  |
| 1.99.99.65 | Umschließendes Quadrat über einen Kreis hinzugefügt    |
