---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Opdracht)

### Formaat

**locate** [kolom](./integerexpressions.md), [rij](./integerexpressions.md)\
**locate** ( [kolom](./integerexpressions.md), [rij](./integerexpressions.md) )

### Beschrijving

Verplaatst de tekstcursor in het tekstuitvoervenster, zodat de volgende [Print](./print.md) haar tekens zet waar jij het zegt, in plaats van achter wat er al staat.

Kolommen en rijen tel je **vanaf nul**, op dezelfde manier als in het grafische venster: **locate** 0, 0 is de hoek linksboven, het eerste getal gaat naar rechts en het tweede naar beneden.

Wat je na een **locate** print, *vervangt* de tekens waar het terechtkomt, in plaats van ze op te schuiven. Zo kan een programma steeds opnieuw op één plek schrijven -- een score, een klok, een teller -- zonder alles eromheen opnieuw te tekenen:

    for n = 1 to 10
       locate 10, 5
       print "tik " + n + "   ";
       pause 0.2
    next n

Rijen en kolommen die nog niet bestaan, worden opgevuld met spaties, zodat **locate** altijd terechtkomt waar je vroeg, ook in een leeg venster. In een venster dat met [TextScreen](./textscreen.md) vastgelegd is, valt er niets op te vullen en niets te groeien, dus een kolom of rij buiten het scherm wordt verplaatst naar de dichtstbijzijnde die er wel op ligt.

[Print](./print.md) alleen verandert niet. Staat de cursor aan het einde van de tekst, waar [Print](./print.md) hem achterlaat, dan is er niets te vervangen en merk je niets.

[TextCol](./textcol.md) en [TextRow](./textrow.md) lezen de positie terug.

:::note
In het gewone tekstvenster is een kolom één *teken* en geen vaste afstand in het venster, dus een kader dat je met **locate** tekent, of kolommen met getallen die je ermee onder elkaar zet, staan alleen mooi recht in een lettertype met vaste breedte -- bijvoorbeeld [TextFont](./textfont.md) "Courier New". Gebruik [TextScreen](./textscreen.md) als je wilt dat een kolom altijd een kolom is, welk lettertype het ook is.
:::

### Voorbeeld

    textfont "Courier New", 12
    cls

    # a box drawn by moving the cursor, not by padding out strings
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hallo daar";

    locate 0, 9
    print "het kader werd getekend met alleen posities"

### Zie ook

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
