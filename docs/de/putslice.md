---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (Anweisung)

### Format

**putslice** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Variable\[](./arrays.md)\]\
**putslice** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Variable\[](./arrays.md)\] )\
**putslice** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### Beschreibung

Setzt die im Slice-Array gespeicherte Grafik bei x,y auf den Bildschirm; x,y ist die linke obere Ecke der gemalten Fläche.

Die Koordinaten werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters, genau wie bei [Pixel](./pixel.md).

Der Ausschnitt selbst ist immer eine bestimmte Anzahl Pixel breit und hoch. Ein Fenster legt seine Ecke fest, macht ihn aber weder größer noch kleiner; **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) setzt also jedes Pixel genau dorthin zurück, wo es herkam, ob ein Fenster gesetzt ist oder nicht.

### Siehe auch

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### Versionsgeschichte

|  |  |
|----|----|
| 0.9.6b | Neu in dieser Version |
| 1.99.99.65 | Von einer Datenzeichenkette auf ein zweidimensionales Array umgestellt. Option für eine Transparenzfarbe entfernt. |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
| 2.3 | Die Ecke kann in [Window](./window.md)-Einheiten angegeben werden |
