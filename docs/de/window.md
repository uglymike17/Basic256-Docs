---
title: "Window"
sidebar_label: "Window"
---

## Window (Anweisung)

### Format

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Beschreibung

Gibt dem Grafikbereich Koordinaten nach deiner Wahl. [x1](./numericexpressions.md),[y1](./numericexpressions.md) wird die linke obere Ecke der Zeichenfläche und [x2](./numericexpressions.md),[y2](./numericexpressions.md) die rechte untere Ecke. Jede Zeichenanweisung arbeitet danach in diesen Einheiten statt in Pixeln; **window -1,-1,1,1** legt 0,0 also in die Mitte des Bildschirms.

**window** ohne Argumente kehrt zu einfachen Pixeln zurück. In diesem Zustand beginnt ein Programm, und es verhält sich genau so, als hättest du **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md) geschrieben.

Die Reihenfolge der Argumente bestimmt, in welche Richtung jede Achse läuft, denn y1 ist immer oben und y2 immer unten:

|                        |                                                              |
|------------------------|--------------------------------------------------------------|
| **window** -1,-1,1,1   | y wächst nach unten, wie es auf dem Bildschirm normal ist     |
| **window** -1,1,1,-1   | y wächst nach oben, wie auf Millimeterpapier                  |

Dasselbe gilt für x; **window** 1,-1,-1,1 lässt x also von rechts nach links laufen.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) und [ClickY](./clicky.md) lesen in denselben Einheiten zurück, sodass du wiederfindest, was du gezeichnet hast.

[PenWidth](./penwidth.md) und [Font](./font.md) behalten ihre Größen in Pixeln. Eine Linie wird nicht dicker und eine Schrift nicht größer, nur weil das Fenster eine Einheit groß macht.

Aus demselben Grund behält ein Bild seine Größe in Pixeln. [Imgload](./imgload.md), [GetSlice](./getslice.md) und [PutSlice](./putslice.md) nehmen ihre Position in Fenstereinheiten, aber das Bild oder der Ausschnitt wird in seiner tatsächlichen Größe gemalt. Mit dem Skalierungsargument von [Imgload](./imgload.md) malst du ein Bild größer oder kleiner.

Das Fenster gehört zu dem, worauf du gerade zeichnest, und folgt [SetGraph](./setgraph.md) deshalb auf ein Bild und wieder zurück. Dasselbe **window** -1,-1,1,1 deckt ein kleines Bild genauso ab wie den ganzen Grafikbereich.

Ein Fenster, das nicht dieselbe Form wie der Grafikbereich hat, verzerrt, was du zeichnest; ein [Circle](./circle.md) wird dann zu einem Oval. Ein Fenster ohne Breite oder ohne Höhe ist ein Fehler.

### Beispiel

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

zeichnet\
![Window](@site/static/img/wiki/window.png)

Der Kreis hat den Radius 1, und die Kurve läuft von -1.5 bis 1.5, mit 0,0 in der Mitte und nach oben wachsendem y. Nichts im Programm muss wissen, wie viele Pixel breit der Grafikbereich ist.

### Siehe auch

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Versionsgeschichte

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2   | Neu in dieser Version                                                                             |
| 2.3     | [Imgload](./imgload.md), [GetSlice](./getslice.md) und [PutSlice](./putslice.md) folgen dem Fenster |
