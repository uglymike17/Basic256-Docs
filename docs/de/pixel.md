---
title: "Pixel"
sidebar_label: "Pixel"
---

## Pixel (Funktion)

### Format

**pixel** ([x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md) )

gibt *RGB_Ausdruck* zurück

### Beschreibung

Gibt die Farbe des Pixels an der Koordinate [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md) zurück, als dieselbe Art Zahl, die [Rgb](./rgb.md) erzeugt, einschließlich Alpha. Ein Pixel, auf das seit dem letzten [Clg](./clg.md) nicht gezeichnet wurde oder das mit der Farbe CLEAR gezeichnet wurde, ist durchsichtig und liefert 0. Weiß liefert -1.

**pixel** liest die Grafikausgabe oder das Bild, auf dem [SetGraph](./setgraph.md) gerade zeichnet. Es sieht nur, was gezeichnet wurde: Sprites schweben über der Zeichnung und werden nicht berücksichtigt (mit [GetSlice](./getslice.md) kannst du auch sie lesen). Eine halb durchsichtige Farbe, die über etwas anderes gezeichnet wurde, wird als die daraus entstandene Farbe gelesen. Ein Punkt außerhalb der Grafikausgabe liefert eine bedeutungslose Zahl (12345), halte die Koordinaten also innerhalb.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters, und es wird das nächstgelegene Pixel gelesen.

### Beispielprogramm

Das folgende Beispielprogramm zeigt, wie man mit der binären UND-Verknüpfung und der Ganzzahldivision den Rot-, Grün- und Blauwert aus der Zahl herausholt, die pixel zurückgibt.

    color red
    rect 0,0,100,100

    color rgb(100,50,150)
    rect 100,100,100,100

    color white
    rect 200,200,100,100

    while true
        c = pixel(mousex, mousey)
        r = (c & 0xff0000) \ 0x10000
        g = (c & 0xff00) \ 0x100
        b = (c & 0xff)
        print r,g,b
        pause .5
    end while

### Siehe auch

[GetSlice](./getslice.md), [ImagePixel](./imagepixel.md), [Pixel](./pixel.md), [Rgb](./rgb.md), [SetGraph](./setgraph.md), [Window](./window.md)

### Versionsgeschichte

|         |                       |
|---------|-----------------------|
| 0.9.5m  | Neu in dieser Version |
| 2.0.0.4 | Beispiel hinzugefügt  |
