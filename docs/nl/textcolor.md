---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Opdracht)

### Formaat

**textcolor** color\
**textcolor** ( color )\
**textcolor** text_color, background_color\
**textcolor** ( text_color, background_color )\
**textcolor**

### Beschrijving

Stelt de kleur in waarin [Print](./print.md) in het tekstuitvoervenster schrijft.

De kleuren geef je precies zoals bij de grafische opdracht [Color](./color.md): een kleurconstante, een gehele ARGB-waarde, de functie [Rgb](./rgb.md), een SVG-kleurnaam in een string, of een string met hexadecimale cijfers die begint met "\#". **textcolor** "yellow", "blue" betekent dus gewoon geel op blauw.

Met twee argumenten wordt de tweede kleur **achter de tekens** geschilderd, in een strook die maar zo breed is als de tekst zelf. Met één argument wordt een achtergrond die eerder ingesteld werd weer gewist, en worden de tekens getekend op wat erachter staat.

Wil je het *hele* venster kleuren in plaats van de strook achter de tekens, gebruik dan [TextBackground](./textbackground.md).

Tekst die al op het scherm staat, houdt de kleur waarin hij geschreven werd -- **textcolor** geldt voor wat je daarna print, niet voor wat er al staat.

[Cls](./cls.md) wist de tekst en **houdt** de kleuren, zoals een console altijd deed, zodat een programma het scherm zo vaak mag wissen als het wil, zonder opnieuw te zeggen wat het wil. Als een programma start, wordt alles weer normaal; zo kan een programma het venster nooit doorgeven aan het volgende in een toestand waarin je de tekst niet kan zien.

Een programma dat nooit **textcolor** gebruikt, print in de gewone tekstkleur, die het lichte of donkere thema volgt.

**textcolor** alleen, helemaal zonder argumenten, geeft de kleur terug aan dat thema -- zwart bij een licht thema en wit bij een donker thema -- en wist meteen ook de achtergrond. Het is de tegenhanger van [TextBackground](./textbackground.md) zonder argumenten, en daarmee eindigt een programma best: een kleur zoals `black` noemen past maar bij een van de twee thema's, en zou bij het andere onzichtbaar zijn.

### Voorbeeld

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " een gele waarschuwing op marineblauw "
    textcolor rgb(255,220,0)
    print "de achtergrond wordt weer gewist door de vorm met één argument"

    textcolor "white", "darkred"
    print " namen werken ook "

    textcolor rgb(120,200,255)
    print "en de tekst die al geprint was, houdt zijn eigen kleuren"

    textcolor
    print "en deze regel heeft weer de kleur van het thema"

### Zie ook

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
