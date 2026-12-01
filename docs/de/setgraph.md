---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Anweisung)

### Format

**setgraph** [interne_Bildkennung](./stringexpressions.md)\
**setgraph** ( [interne_Bildkennung](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Beschreibung

Leitet die gesamte Grafikausgabe auf ein Bild im Speicher um oder schickt sie zurück ins Grafikfenster.

Mit einer Kennung, die [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) oder [ImageCopy](./imagecopy.md) zurückgegeben hat, malt jede folgende Zeichenanweisung – [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md) und so weiter – auf dieses Bild statt auf den Bildschirm.

Ohne Argument oder mit einer leeren Zeichenkette wird wieder ins Grafikfenster gezeichnet.

Solange auf ein Bild umgeleitet wird:

- geben [GraphWidth](./graphwidth.md) und [GraphHeight](./graphheight.md) die Größe des Bildes zurück, nicht die des Grafikfensters.
- löscht [Clg](./clg.md) das Bild.
- liest [Pixel](./pixel.md) aus dem Bild, und [ImgSave](./imgsave.md) speichert das Bild.
- nehmen [GetSlice](./getslice.md) und [SpriteDim](./spritedim.md) ihre Pixel aus dem Bild.
- haben [Refresh](./refresh.md) und [FastGraphics](./fastgraphics.md) keine Wirkung, weil nichts auf dem Bildschirm gezeichnet wird.

Wird das Bild, auf dem gerade gezeichnet wird, mit [Unload](./unload.md) freigegeben, wird automatisch wieder ins Grafikfenster gezeichnet.

### Fehler

Ist der Wert eine Bildkennung, aber kein solches Bild geladen, wird ERROR_IMAGERESOURCE ausgelöst, und es wird wieder ins Grafikfenster gezeichnet. Ist der Wert überhaupt keine Bildkennung, wird ERROR_INVALIDRESOURCE ausgelöst, und das aktuelle Zeichenziel bleibt unverändert. Siehe [Fehlercodes](./errorcodes.md).

### Beispiel

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # die linke obere Ecke des Fensters in den Speicher kopieren
    i = imagecopy(0,0,100,100)

    # auf die Kopie zeichnen, nicht auf den Bildschirm
    setgraph i
    color red
    rect 0,0,20,20

    # wieder auf den Bildschirm zeichnen
    setgraph
    color green
    rect 0,150,150,150

    # die veränderte Kopie über das grüne Quadrat legen
    imagedraw i, 0, 150
    refresh
    unload i

### Siehe auch

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Verfügbarkeit

In BASIC-256 2.0 zusammen mit den Image\*-Anweisungen vorhanden, aber bisher nicht dokumentiert. Hier beschrieben anhand des Quellcodes des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
