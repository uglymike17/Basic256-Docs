---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (Anweisung)

### Format

**imgload** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Dateiname](./stringexpressions.md)\
**imgload** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Dateiname](./stringexpressions.md) )\
**imgload** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Dateiname](./stringexpressions.md)\
**imgload** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Dateiname](./stringexpressions.md) )\
**imgload** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [Dateiname](./stringexpressions.md)\
**imgload** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md), [Dateiname](./stringexpressions.md) )\

### Beschreibung

Lädt ein Bild oder Foto aus einer Datei und malt es in das Grafikfenster.\
Die Parameter [x_Position](./numericexpressions.md) und [y_Position](./numericexpressions.md) geben die Stelle auf dem Bildschirm an, an der der MITTELPUNKT des geladenen Bildes liegt. Das unterscheidet sich von allen anderen Grafikanweisungen. Auch die Drehachse liegt in diesem MITTELPUNKT.\
Die Anweisung Imgload liest die gängigsten Bilddateiformate, darunter BMP (Windows Bitmap), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) und PNG (Portable Network Graphics).\
Optional wird das geladene Bild um die angegebene Skalierung vergrößert oder verkleinert (1 = normale Größe). Ebenfalls optional wird das Bild um einen angegebenen Winkel um seinen Mittelpunkt gedreht (im Uhrzeigersinn, im Bogenmaß).

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

Das Bild selbst wird immer in Pixeln gemessen. Ein Fenster legt seinen Mittelpunkt fest, macht es aber weder größer noch kleiner, genauso wie es [PenWidth](./penwidth.md) und [Font](./font.md) unverändert lässt. Mit dem Skalierungsargument oben änderst du die Größe, in der ein Bild gemalt wird.

### Siehe auch

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### Versionsgeschichte

|        |                                                            |
|--------|------------------------------------------------------------|
| 0.9.6l | Neu in dieser Version                                      |
| 2.3    | Der Mittelpunkt kann in [Window](./window.md)-Einheiten angegeben werden |
