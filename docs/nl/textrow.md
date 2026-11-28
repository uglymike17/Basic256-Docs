---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Functie)

### Formaat

**textrow**\
**textrow** ( )

### Beschrijving

Geeft de rij terug waarin de volgende [Print](./print.md) zal schrijven, geteld vanaf nul.

Net als [TextCol](./textcol.md) vertelt het waar het *programma* gaat printen, niet waar jij misschien in het venster geklikt hebt. Daardoor

    locate textcol, textrow

laat de cursor precies staan waar hij al stond.

In het gewone tekstvenster wordt het rijnummer groter terwijl het venster vol raakt. Een rij is een geprinte regel -- wat je krijgt van een [Print](./print.md) die niet op een puntkomma eindigt -- en geen regel die afgebroken werd om in de breedte te passen. Het getal betekent dus hetzelfde, of het automatisch afbreken van regels nu aan of uit staat.

In een venster dat met [TextScreen](./textscreen.md) vastgelegd is, kan de rij nooit groter zijn dan één minder dan de hoogte van het scherm. Is het scherm vol, dan blijft hij op de laatste rij en schuift het scherm eronder naar boven.

### Voorbeeld

    textfont "Courier New", 12
    cls

    print "regel een"
    print "regel twee"
    print "de volgende print komt op rij " + textrow

    locate 0, 10
    print "na locate 0,10 is textrow " + textrow

    # onthoud een plek, ga weg, en kom terug
    c = textcol
    r = textrow
    locate 0, 15
    print "hier ver beneden";
    locate c, r
    print "...terug waar we waren"

### Zie ook

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
