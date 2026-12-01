---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Anweisung)

### Format

**locate** [Spalte](./integerexpressions.md), [Zeile](./integerexpressions.md)\
**locate** ( [Spalte](./integerexpressions.md), [Zeile](./integerexpressions.md) )

### Beschreibung

Bewegt den Textcursor im Textfenster, sodass das nächste [Print](./print.md) seine Zeichen dorthin setzt, wo du es sagst, statt ans Ende dessen, was schon dasteht.

Spalten und Zeilen werden **ab null** gezählt, in derselben Richtung wie im Grafikfenster: **locate** 0, 0 ist die linke obere Ecke, die erste Zahl geht nach rechts und die zweite nach unten.

Was nach einem **locate** ausgegeben wird, *ersetzt* die Zeichen, auf denen es landet, statt sie weiterzuschieben. Dadurch kann ein Programm eine Stelle immer wieder neu schreiben – einen Punktestand, eine Uhr, einen Zähler –, ohne alles drumherum neu zeichnen zu müssen:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Zeilen und Spalten, die es noch nicht gibt, werden mit Leerzeichen aufgefüllt; **locate** landet also auch in einem leeren Fenster immer dort, wo es hin sollte. In einem mit [TextScreen](./textscreen.md) festgelegten Fenster gibt es nichts aufzufüllen und keinen Platz zum Wachsen, deshalb wird eine Spalte oder Zeile außerhalb des Bildschirms auf die nächstgelegene auf dem Bildschirm gesetzt.

[Print](./print.md) allein ist davon nicht betroffen. Steht der Cursor am Ende des Textes, wo [Print](./print.md) ihn hinterlässt, gibt es nichts zu ersetzen und nichts zu bemerken.

[TextCol](./textcol.md) und [TextRow](./textrow.md) lesen die Position zurück.

:::note
Im normalen Textfenster ist eine Spalte ein *Zeichen* und kein fester Abstand quer über das Fenster. Ein mit **locate** gezeichneter Kasten oder damit ausgerichtete Zahlenspalten werden deshalb nur mit einer Schrift fester Breite gerade – zum Beispiel [TextFont](./textfont.md) "Courier New". Nimm [TextScreen](./textscreen.md), wenn eine Spalte unabhängig von der Schrift eine Spalte sein soll.
:::

### Beispiel

    textfont "Courier New", 12
    cls

    # ein Kasten, gezeichnet durch Bewegen des Cursors, nicht durch Auffüllen von Zeichenketten
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hello there";

    locate 0, 9
    print "the box was drawn by position alone"

### Siehe auch

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
