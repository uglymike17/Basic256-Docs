---
title: "Getbrushcolor"
sidebar_label: "Getbrushcolor"
---

## GetBrushColor (Functie)

### Formaat

getbrushcolor\
getbrushcolor()

geeft [rgb_expression](./rgb.md) terug

### Beschrijving

Geeft de ARGB-waarde terug van de huidige kleur van het tekenpenseel (zoals laatst ingesteld met de opdracht color). ARGB wordt berekend met de formule ( (a \* 256 + r) \* 256 + g) \* 256 + b, waarbij alfa, rood, groen en blauw tussen 0 en 255 liggen. Een kleur met een alfa van 128 of meer, en dat zijn alle volle kleuren, komt eruit als een negatief getal, net als bij [Rgb](./rgb.md); zo kan je de waarde meteen weer aan [Color](./color.md) geven. Staat het penseel op CLEAR, dan krijg je 0 terug. Een programma begint met een zwart penseel, -16777216.

### Voorbeeld

    color red, blue
    print getbrushcolor

toont

    -16776961

### Zie ook

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.28 | Nieuw in deze versie |
