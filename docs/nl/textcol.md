---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Functie)

### Formaat

**textcol**\
**textcol** ( )

### Beschrijving

Geeft de kolom terug waarin de volgende [Print](./print.md) zal schrijven, geteld vanaf nul.

Het vertelt waar het *programma* gaat printen, niet waar jij misschien met de muis in het venster geklikt hebt. Daardoor is

    locate textcol, textrow

een opdracht die helemaal niets doet: ze zet de cursor terug precies waar hij al stond.

Samen met [TextRow](./textrow.md) kan een programma een plek onthouden, ergens anders iets printen en dan terugkomen:

    c = textcol
    r = textrow
    locate 0, 20
    print "een bericht onderaan in het venster";
    locate c, r

:::note
Alle argumenten van een [Print](./print.md) worden uitgerekend voordat er iets in het venster komt. **textcol** binnen een [Print](./print.md) geeft dus de positie zoals ze was *voordat* die [Print](./print.md) begon, niet terwijl ze over de regel opschuift. Wil je weten waar een regel eindigde, lees **textcol** dan op de regel daarna.
:::

### Voorbeeld

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "wat tekst";
    print
    print "die print begon in kolom " + textcol + " ... "

    locate 12, 3
    print "en textcol is nu " + textcol + " na locate"

### Zie ook

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
