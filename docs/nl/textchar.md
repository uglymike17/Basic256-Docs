---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Functie)

### Formaat

**textchar** ( [kolom](./integerexpressions.md), [rij](./integerexpressions.md) )

### Beschrijving

Geeft het teken terug dat op een vakje van het tekenscherm staat, als string. Kolommen en rijen tel je vanaf nul, op dezelfde manier als bij [Locate](./locate.md).

Zo leest een programma terug wat er al getekend is -- handig voor een spel dat moet weten wat er in het vakje staat waar het naartoe wil, en hetzelfde idee als `SCREEN$` op de ZX Spectrum of het lezen van het schermgeheugen op een Commodore 64. Een vakje waar nog niets op geprint werd, bevat een spatie.

Je krijgt een **lege string** terug als er niets te lezen is:

- als de kolom of rij buiten de rand van het scherm ligt;
- als het venster geen vast scherm is, dus als [TextScreen](./textscreen.md) niet gebruikt werd, want het gewone scrollende venster heeft geen vakjes om te lezen;
- als het programma uitgevoerd wordt met `--silent`, dat helemaal geen venster heeft.

**textchar** leest het scherm zoals het *nu* is. Is het scherm intussen opgeschoven, dan geeft het wat er nu in het vakje staat, niet wat er eerst geprint werd.

### Voorbeeld

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "het vakje op 4,2 bevat [" + textchar(4,2) + "]"
    print "het vakje op 8,2 bevat [" + textchar(8,2) + "]"
    print "een vakje waar nooit op geprint werd bevat [" + textchar(0,7) + "]"
    print "buiten het scherm geeft [" + textchar(99,99) + "]"

toont

    het vakje op 4,2 bevat [H]
    het vakje op 8,2 bevat [O]
    een vakje waar nooit op geprint werd bevat [ ]
    buiten het scherm geeft []

Een hele rij teruglezen doe je met een lus over de kolommen:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "rij 2 bevat: " + row$

### Zie ook

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
