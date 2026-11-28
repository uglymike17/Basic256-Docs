---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Opdracht)

### Formaat

**chord** [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**chord** ( [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )\
**chord** [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**chord** ( [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )

### Beschrijving

Tekent het vlak tussen een boog en een koorde van een cirkel of ellips, binnen een omringende rechthoek (bepaald door [x_positie](./numericexpressions.md), [y_positie](./numericexpressions.md), [breedte](./numericexpressions.md) en [hoogte](./numericexpressions.md)) of binnen een vierkant rond een cirkel (bepaald door [x_middelpunt](./numericexpressions.md), [y_middelpunt](./numericexpressions.md) en [straal](./numericexpressions.md)). De hoeken worden in radialen gemeten vanaf 12 uur, met de wijzers van de klok mee.

Zoals je in het voorbeeld hieronder ziet, kan je met chord ook een gevulde cirkel of ellips tekenen, door de hoek helemaal rond te laten gaan (2\*pi).

De coördinaten mogen gehele getallen of breuken zijn. Ze zijn in pixels, tenzij er een [Window](./window.md) ingesteld is; dan zijn ze in de eenheden van dat venster.

### Voorbeeld

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # voorbeeld van de opdracht chord, toegevoegd in 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

tekent\
![chord_example](@site/static/img/wiki/chord_example.png)

### Zie ook

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Geschiedenis

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.25   | Nieuw in deze versie                          |
| 1.99.99.65 | Omringend vierkant rond een cirkel toegevoegd |
