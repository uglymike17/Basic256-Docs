---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Funktion)

### Format

**textrow**\
**textrow** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Zeile zurück, in die das nächste [Print](./print.md) schreibt, ab null gezählt.

Wie [TextCol](./textcol.md) meldet es, wo das *Programm* gleich ausgibt, nicht die Stelle, an die du vielleicht ins Fenster geklickt hast; also lässt

    locate textcol, textrow

den Cursor genau dort, wo er schon war.

Im normalen Textfenster wächst die Zeilennummer, während sich das Fenster füllt, und eine Zeile ist eine ausgegebene Zeile – das, was ein [Print](./print.md) ohne abschließendes Semikolon ergibt – und keine Zeile, die zum Einpassen in die Breite umgebrochen wurde. Die Nummer bedeutet deshalb dasselbe, ob der Zeilenumbruch eingeschaltet ist oder nicht.

In einem mit [TextScreen](./textscreen.md) festgelegten Fenster kann die Zeile nie größer sein als die Höhe des Bildschirms minus eins. Ist der Bildschirm voll, bleibt sie auf der letzten Zeile, und der Bildschirm scrollt darunter nach oben.

### Beispiel

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # eine Stelle merken, weggehen und dorthin zurückkehren
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### Siehe auch

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3     | Neu in dieser Version |
