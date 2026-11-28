---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Functie)

### Formaat

**hsv** ( [hue](./numericexpressions.md), [saturation](./numericexpressions.md), [waarde](./numericexpressions.md) )\
**hsv** ( [hue](./numericexpressions.md), [saturation](./numericexpressions.md), [waarde](./numericexpressions.md), [alfa](./numericexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft de ARGB-waarde terug van een kleur die je beschrijft met haar tint, verzadiging en helderheid, in plaats van met hoeveel rood, groen en blauw erin zit. Het getal dat je terugkrijgt is dezelfde soort kleur als die van [Rgb](./rgb.md), dus je kan het overal gebruiken waar een kleur mag: in [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) en de rest.

- **hue** (tint) is de plaats op de kleurencirkel, in graden van 0 tot 360: 0 is rood, 60 geel, 120 groen, 180 cyaan, 240 blauw, 300 magenta, en 360 is weer rood.
- **saturation** (verzadiging) is hoe sterk de kleur is, van 0 tot 100: 0 is grijs en 100 is de zuivere kleur.
- **value** (helderheid) is hoe helder ze is, van 0 tot 100: 0 is zwart, welke tint en verzadiging je ook kiest, en 100 is zo helder als de kleur kan.
- **alpha** is hoe ondoorzichtig ze is, van 0 (helemaal doorzichtig) tot 100 (helemaal niet doorzichtig). Laat je het weg, dan wordt 100 gebruikt.

Alle vier mogen breuken zijn, zodat een tint in kleine stapjes over de cirkel kan gaan zonder te verspringen. Een waarde buiten haar bereik geeft fout 141.

HSV is de makkelijkste van de twee als een programma door kleuren wil lopen in plaats van er een te noemen: als je de tint van 0 tot 360 telt, loop je met één getal door de hele regenboog, en als je de helderheid verlaagt, wordt een kleur donkerder zonder van kleur te veranderen.

Let op: alpha is hier een percentage, net als de andere drie, en niet 0 tot 255 zoals bij [Rgb](./rgb.md): **hsv**(0, 100, 100, 50) is hetzelfde half doorzichtige rood als **rgb**(255, 0, 0, 128).

### Voorbeeld

    # a colour wheel: the hue goes round the circle and the
    # de verzadiging groeit van grijs in het midden tot vol aan de rand
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

tekent\
![Hsv](@site/static/img/wiki/hsv.png)

### Zie ook

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Geschiedenis

|       |                      |
|-------|----------------------|
| 2.3.0 | Nieuw in deze versie |
