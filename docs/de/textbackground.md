---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Anweisung)

### Format

**textbackground** Farbe\
**textbackground** ( Farbe )\
**textbackground**

### Beschreibung

Färbt das **ganze** Textfenster, nicht nur den Streifen hinter den Zeichen.

Die Farbe wird genau so angegeben wie bei der Grafikanweisung [Color](./color.md): als Farbkonstante, als ganzzahliger ARGB-Wert, mit der Funktion [Rgb](./rgb.md), als SVG-Farbname in einer Zeichenkette oder als Zeichenkette aus Hexadezimalziffern, die mit "\#" beginnt.

Damit lässt sich das Aussehen einer alten Konsole nachbilden – Weiß auf Dunkelgrün, Bernstein auf Schwarz, Weiß auf Orange. Auch Zeilen, in die nichts ausgegeben wurde, werden gefärbt, und der Textcursor folgt der Textfarbe, damit er auf einem dunklen Hintergrund sichtbar bleibt.

**textbackground** allein, ohne Farbe, gibt das Fenster wieder an das Farbschema zurück.

Der Unterschied zur Form von [TextColor](./textcolor.md) mit zwei Argumenten sollte klar sein:

    textcolor "white", "darkblue"     # ein blauer Streifen nur hinter den Zeichen
    textbackground "darkblue"         # das ganze Fenster ist blau

[Cls](./cls.md) löscht den Text und behält die Farbe, ein Programm kann den Bildschirm also so oft löschen, wie es will, ohne erneut angeben zu müssen, was es haben möchte. Beim Start eines Programms kehrt das Fenster zum Farbschema zurück, sodass ein Programm es nie in einem Zustand an das nächste weitergeben kann, in dem der Text unsichtbar ist.

### Beispiel

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### Siehe auch

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
