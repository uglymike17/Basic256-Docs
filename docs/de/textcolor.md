---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Anweisung)

### Format

**textcolor** Farbe\
**textcolor** ( Farbe )\
**textcolor** Textfarbe, Hintergrundfarbe\
**textcolor** ( Textfarbe, Hintergrundfarbe )\
**textcolor**

### Beschreibung

Legt die Farbe fest, in der [Print](./print.md) im Textfenster schreibt.

Die Farben werden genau so angegeben wie bei der Grafikanweisung [Color](./color.md): als Farbkonstante, als ganzzahliger ARGB-Wert, mit der Funktion [Rgb](./rgb.md), als SVG-Farbname in einer Zeichenkette oder als Zeichenkette aus Hexadezimalziffern, die mit "\#" beginnt. **textcolor** "yellow", "blue" bedeutet also, was es sagt.

Mit zwei Argumenten wird die zweite Farbe **hinter die Zeichen** gemalt, als Streifen genau so breit wie der Text. Mit einem Argument wird ein vorher gesetzter Hintergrund wieder entfernt, und die Zeichen werden auf das gezeichnet, was dahinter ist.

Um das *ganze* Fenster statt des Streifens hinter den Zeichen zu färben, nimm [TextBackground](./textbackground.md).

Text, der schon auf dem Bildschirm steht, behält die Farbe, in der er geschrieben wurde – **textcolor** gilt für das, was danach ausgegeben wird, nicht für das, was schon dasteht.

[Cls](./cls.md) löscht den Text und **behält** die Farben, wie es bei einer Konsole schon immer war; ein Programm kann den Bildschirm also so oft löschen, wie es will, ohne erneut angeben zu müssen, was es haben möchte. Beim Start eines Programms wird alles auf die Standardwerte zurückgesetzt, sodass ein Programm das Fenster nie in einem Zustand an das nächste weitergeben kann, in dem der Text unsichtbar ist.

Ein Programm, das **textcolor** nie aufruft, gibt in der gewöhnlichen Textfarbe aus, die dem hellen oder dunklen Farbschema folgt.

**textcolor** allein, ganz ohne Argumente, gibt die Farbe an dieses Farbschema zurück – Schwarz bei einem hellen und Weiß bei einem dunklen – und entfernt dabei auch einen Hintergrund. Es ist das Gegenstück zu [TextBackground](./textbackground.md) ohne Argument, und damit sollte ein Programm abschließen: Eine benannte Farbe wie `black` passt nur zu einem der beiden Farbschemata und wäre auf dem anderen unsichtbar.

### Beispiel

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### Siehe auch

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
