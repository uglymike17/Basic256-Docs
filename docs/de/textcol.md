---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Funktion)

### Format

**textcol**\
**textcol** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Spalte zurück, in die das nächste [Print](./print.md) schreibt, ab null gezählt.

Gemeldet wird, wo das *Programm* gleich ausgibt, nicht die Stelle, an die du vielleicht mit der Maus ins Fenster geklickt hast. Deshalb ist

    locate textcol, textrow

eine Anweisung, die gar nichts tut: Sie setzt den Cursor genau dorthin zurück, wo er schon war.

Zusammen mit [TextRow](./textrow.md) kann sich ein Programm eine Stelle merken, woanders etwas ausgeben und dann zurückkehren:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

:::note
Alle Argumente eines [Print](./print.md) werden berechnet, bevor eines davon das Fenster erreicht. **textcol** innerhalb eines [Print](./print.md) meldet deshalb die Position, wie sie *vor* diesem [Print](./print.md) war, und nicht, wie sie sich entlang der Zeile bewegt. Willst du melden, wo eine Zeile geendet hat, lies **textcol** in der Zeile danach.
:::

### Beispiel

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "some text";
    print
    print "that print started at column " + textcol + " ... "

    locate 12, 3
    print "and textcol now reads " + textcol + " after locate"

### Siehe auch

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
