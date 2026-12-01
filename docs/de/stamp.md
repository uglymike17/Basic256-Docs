---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (Anweisung)

### Format

**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Variable\[](./arrays.md)\]\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Variable\[](./arrays.md)\] )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Variable\[](./arrays.md)\]\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Variable\[](./arrays.md)\] )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [Variable\[](./arrays.md)\]\
**stamp** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [Variable\[](./arrays.md)\] )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Beschreibung

Zeichnet ein Vieleck. Die Seiten des Vielecks sind durch die Werte im Array festgelegt, die nacheinander als x,y-Paare gespeichert sein sollten. Die Länge eines eindimensionalen Arrays geteilt durch 2 oder die Zeilenzahl eines zweidimensionalen Arrays bestimmt die Anzahl der Punkte.

Eindimensionale Arrays und Listen müssen mindestens sechs Werte und eine gerade Anzahl von Werten haben. Ein zweidimensionales Array darf 3 oder mehr Zeilen haben, muss aber zwei Spalten haben.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

Das Vieleck wird mit seiner linken oberen Ecke (dem Ursprung) bei x, y gezeichnet. Optional wird es um die angegebene Skalierung vergrößert oder verkleinert (1 = normale Größe). Ebenfalls optional wird es um einen angegebenen Winkel um den Ursprung gedreht (im Uhrzeigersinn, im Bogenmaß). Die Ecken des Vielecks sind durch die Werte in einem Array festgelegt, die nacheinander als x,y-Paare gespeichert sein sollten; die Länge des Arrays geteilt durch 2 bestimmt die Anzahl der Punkte. Ein gestempeltes Vieleck kann auch mit einer Liste von x,y-Paaren in geschweiften Klammern {} angegeben werden.

### Beispiel

Beide Codeblöcke unten zeichnen ein Paar grüner Dreiecke ins Grafikfenster:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # das Dreieck bei 100,100 stempeln (volle Größe)
    stamp 100, 100, tri[]
    # das Dreieck bei 350,100 stempeln (halbe Größe)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # das Dreieck bei 100,100 stempeln (volle Größe)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # das Dreieck bei 350,100 stempeln (halbe Größe)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

Beide Programme zeichnen:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Versionsgeschichte

|            |                                                               |
|------------|---------------------------------------------------------------|
| 0.9.4      | Neu in dieser Version                                         |
| 1.99.99.55 | Unterstützung für zweidimensionale Listen hinzugefügt         |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
