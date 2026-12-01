---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Anweisung)

### Format

**spritepoly** *Spritenummer*, [Variable\[](./arrays.md)\]\
**spritepoly** ( *Spritenummer*, [Variable\[](./arrays.md)\] )\
**spritepoly** *Spritenummer*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *Spritenummer*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *Spritenummer*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *Spritenummer*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Beschreibung

Erzeugt ein Sprite aus einer Liste von Punkten, die ein Vieleck bilden. Die Seiten des Vielecks sind durch die Werte im Array festgelegt, die nacheinander als x,y-Paare gespeichert sein sollten. Die Länge eines eindimensionalen Arrays geteilt durch 2 oder die Zeilenzahl eines zweidimensionalen Arrays bestimmt die Anzahl der Punkte.

Das Vieleck wird automatisch in die linke obere Ecke des Sprites verschoben; es spielt also keine Rolle, wo es gezeichnet wird – auch negative Koordinaten sind in Ordnung. Das Sprite wird gerade so groß gemacht, dass das Vieleck und die [penwidth](./penwidth.md), mit der es gezeichnet wird, hineinpassen, denn die Hälfte der Linienstärke liegt außerhalb der umrissenen Form.

Eindimensionale Arrays und Listen müssen mindestens sechs Werte und eine gerade Anzahl von Werten haben. Ein zweidimensionales Array darf 3 oder mehr Zeilen haben, muss aber zwei Spalten haben.

### Beispiel

    # einen Pfeil bauen, der sich dreht und der Maus folgt
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Siehe auch

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|            |                                                                |
|------------|----------------------------------------------------------------|
| 0.9.9.70   | Neu in dieser Version                                          |
| 1.99.99.55 | Unterstützung für zweidimensionale Listen hinzugefügt          |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
| 2.1.2      | Das Vieleck wird jetzt richtig platziert, egal wo es gezeichnet wird, und das Sprite berücksichtigt die Stiftbreite |
