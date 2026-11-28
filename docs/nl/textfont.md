---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Opdracht)

### Formaat

**textfont** [font_name](./stringexpressions.md)\
**textfont** [font_name](./stringexpressions.md), [font_size_in_point](./floatexpressions.md)\
**textfont** [font_name](./stringexpressions.md), [font_size_in_point](./floatexpressions.md), [font_weight](./floatexpressions.md)\
**textfont** [lettertype](./stringexpressions.md), [grootte_in_punten](./floatexpressions.md), [dikte](./floatexpressions.md), [cursief](./booleanexpressions.md)

Elk van de vormen hierboven mag je ook met de argumenten tussen haakjes schrijven.

### Beschrijving

Stelt het lettertype in waarmee [Print](./print.md) in het tekstuitvoervenster schrijft. De argumenten zijn dezelfde als bij de grafische opdracht [Font](./font.md).

De grootte is in punten (1/72 duim). De dikte gaat van 1 tot 100 -- Light is ongeveer 25, Normal 50 en Bold 75. Het vierde argument is waar voor cursief. Argumenten die je weglaat, houden hun gewone waarde.

**textfont ""** -- een lege naam -- gaat terug naar het lettertype dat in de Voorkeuren gekozen is, en daarmee begint het venster ook.

[Cls](./cls.md) houdt het lettertype, en als een programma start, krijgt het venster weer het lettertype uit de Voorkeuren.

:::warning
**textfont "monospace" werkt niet op Windows.** De algemene familienamen worden daar niet herkend en je krijgt een *proportioneel* lettertype terug, zodat `iiii` en `MMMM` niet even breed zijn en niets mooi onder elkaar staat. Vraag een echt lettertype bij naam: **"Courier New"** is er op Windows en macOS, en op Linux wordt het vervangen door een lettertype met vaste breedte.
:::

:::note
In het gewone tekstvenster is een kolom één *teken*, dus om kolommen onder elkaar te zetten of een kader te tekenen met [Locate](./locate.md) heb je een lettertype met vaste breedte nodig. [TextScreen](./textscreen.md) lost dat helemaal op -- op een vast scherm staan de tekens in een rooster, welk lettertype je ook kiest, en **textfont** stelt dan alleen de familie, de dikte en het cursief in; de grootte wordt genegeerd, omdat er maar één grootte past.
:::

### Voorbeeld

    textfont "Courier New", 12
    print "vaste breedte, dus deze staan onder elkaar:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "vette schreef op 16 punten"

    textfont "Courier New", 12, 50, true
    print "weer cursief"

    textfont ""
    print "en terug naar het lettertype uit de Voorkeuren"

### Zie ook

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
