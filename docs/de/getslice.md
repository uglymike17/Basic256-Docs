---
title: "Getslice"
sidebar_label: "Getslice"
---

## GetSlice (Funktion)

### Format

**getslice** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md) )\
**getslice** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md), [Ebene](./sliceconstants.md) )

gibt [Werteliste](./lists.md) zurück

### Beschreibung

Gibt ein zweidimensionales Array mit den Pixeln des Rechtecks zurück, das durch die Parameter festgelegt ist.

[x_Position](./numericexpressions.md) und [y_Position](./numericexpressions.md) sind die linke obere Ecke des Rechtecks. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters, genau wie bei [Pixel](./pixel.md).

[Breite](./numericexpressions.md) und [Höhe](./numericexpressions.md) sind immer eine Anzahl von Pixeln und werden von einem Fenster nie verändert, weil sie die Größe des Arrays sind, das du zurückbekommst. **getslice**(x, y, 10, 10) liefert zehn mal zehn Pixel, egal welches Fenster gesetzt ist, sodass [PutSlice](./putslice.md) sie genau so zurücksetzen kann, wie sie waren.

Die optionale [Ebene](./sliceconstants.md) gibt an, aus welcher Grafikebene die Pixel gelesen werden. Der Grafikbereich wird in zwei Ebenen gezeichnet – was das Programm mit [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md) und den anderen gemalt hat, und die Sprites, die darüber liegen –, und eine der [Slice-Konstanten](./sliceconstants.md) wählt zwischen ihnen:

|                  |                                                                            |
|------------------|----------------------------------------------------------------------------|
| **slice_all**    | Beide Ebenen so, wie sie auf dem Bildschirm erscheinen. Das bekommst du, wenn du das Argument weglässt. |
| **slice_paint**  | Nur das, was das Programm gemalt hat, ohne Sprites                         |
| **slice_sprite** | Nur die Sprites; das Gemalte, auf dem sie liegen, bleibt durchsichtig      |

**slice_paint** folgt [SetGraph](./setgraph.md), liest also das Bild, auf dem du gerade zeichnest. **slice_all** und **slice_sprite** lesen immer den Grafikbereich selbst, denn Sprites gehören zum Bildschirm und nicht zu einem Bild. Außerdem lesen sie die Ebenen so, wie sie zuletzt angezeigt wurden; ein Programm mit [FastGraphics](./fastgraphics.md) sollte deshalb vorher [Refresh](./refresh.md) aufrufen.

### Beispiel

    clg
    color red
    plot 1,1
    color green
    plot 1,2
    color blue
    plot 2,1
    color yellow
    plot 2,2

    vals = getslice(1, 1, 2, 3)

    for rows = 0 to 2
      for cols = 0 to 1
        print "("+rows+","+cols+")="+vals[rows,cols]
      next cols
    next rows

zeigt

    (0,0)=-65536
    (0,1)=-16776961
    (1,0)=-16711936
    (1,1)=-256
    (2,0)=0
    (2,1)=0

### Siehe auch

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Slice-Konstanten](./sliceconstants.md), [SpriteSlice](./spriteslice.md), [Window](./window.md)

### Versionsgeschichte

|            |                                                                    |
|------------|--------------------------------------------------------------------|
| 0.9.6b     | Neu in dieser Version                                              |
| 1.99.99.65 | Rückgabewert in ein zweidimensionales Array von Pixelwerten geändert |
| 2.3        | Die Ecke kann in [Window](./window.md)-Einheiten angegeben werden   |
