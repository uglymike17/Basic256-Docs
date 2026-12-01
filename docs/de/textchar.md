---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Funktion)

### Format

**textchar** ( [Spalte](./integerexpressions.md), [Zeile](./integerexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt das einzelne Zeichen, das auf einem Feld des Zeichenbildschirms steht, als Zeichenkette zurück. Spalten und Zeilen werden ab null gezählt, in derselben Richtung wie bei [Locate](./locate.md).

So liest ein Programm zurück, was schon gezeichnet ist – nützlich für ein Spiel, das wissen muss, was in dem Feld steht, in das es gleich zieht; es ist dieselbe Idee wie `SCREEN$` beim ZX Spectrum oder das Lesen des Bildschirmspeichers beim Commodore 64. Ein Feld, in das nichts ausgegeben wurde, enthält ein Leerzeichen.

Eine **leere Zeichenkette** wird zurückgegeben, wenn es nichts zu lesen gibt:

- wenn die Spalte oder Zeile außerhalb des Bildschirms liegt;
- wenn das Fenster kein fester Bildschirm ist, also wenn [TextScreen](./textscreen.md) nicht verwendet wurde, denn das gewöhnliche scrollende Fenster hat keine Felder zum Lesen;
- wenn das Programm mit `--silent` läuft und es überhaupt kein Fenster gibt.

**textchar** liest den Bildschirm so, wie er *jetzt* ist. Nachdem der Bildschirm gescrollt hat, meldet es, was in das Feld nachgerückt ist, nicht was ursprünglich dort ausgegeben wurde.

### Beispiel

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

gibt aus

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

Eine ganze Zeile liest man mit einer Schleife über die Spalten zurück:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### Siehe auch

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
