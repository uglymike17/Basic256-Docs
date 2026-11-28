---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Opdracht)

### Formaat

**textbackground** color\
**textbackground** ( color )\
**textbackground**

### Beschrijving

Kleurt het **hele** tekstuitvoervenster, en niet alleen de strook achter de tekens.

De kleur geef je precies zoals bij de grafische opdracht [Color](./color.md): een kleurconstante, een gehele ARGB-waarde, de functie [Rgb](./rgb.md), een SVG-kleurnaam in een string, of een string met hexadecimale cijfers die begint met "\#".

Zo maak je de look van een oude console na -- wit op donkergroen, oranjegeel op zwart, wit op oranje. Ook de rijen waar nog niets op geprint werd, krijgen de kleur, en de tekstcursor volgt de tekstkleur, zodat je hem ook op een donkere achtergrond blijft zien.

**textbackground** alleen, zonder kleur, geeft het venster terug aan het thema.

Het verschil met [TextColor](./textcolor.md) met twee argumenten is belangrijk:

    textcolor "white", "darkblue"     # een blauwe strook alleen achter de tekens
    textbackground "darkblue"         # het hele venster is blauw

[Cls](./cls.md) wist de tekst en houdt de kleur, zodat een programma het scherm zo vaak mag wissen als het wil, zonder opnieuw te zeggen wat het wil. Als een programma start, krijgt het venster weer de kleuren van het thema; zo kan een programma het venster nooit doorgeven aan het volgende in een toestand waarin je de tekst niet kan zien.

### Voorbeeld

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "het hele venster is groen op zwart,"
    print "ook de rijen waar niets op geprint werd."
    print
    print "cls houdt de kleuren."

### Zie ook

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
