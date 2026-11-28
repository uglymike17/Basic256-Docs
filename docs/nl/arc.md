---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (Opdracht)

### Formaat

**arc** [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**arc** ( [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )\
**arc** [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**arc** ( [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )

### Beschrijving

Tekent een boog (een stuk van een cirkel of ellips) binnen een omringende rechthoek (bepaald door [x_positie](./numericexpressions.md), [y_positie](./numericexpressions.md), [breedte](./numericexpressions.md) en [hoogte](./numericexpressions.md)) of binnen een vierkant rond een cirkel (bepaald door [x_middelpunt](./numericexpressions.md), [y_middelpunt](./numericexpressions.md) en [straal](./numericexpressions.md)). De hoeken worden in radialen gemeten vanaf 12 uur, met de wijzers van de klok mee.

Met arc kan je ook een cirkel of ellips zonder vulling tekenen, door de hoek helemaal rond te laten gaan (2\*pi).

De coördinaten mogen gehele getallen of breuken zijn. Ze zijn in pixels, tenzij er een [Window](./window.md) ingesteld is; dan zijn ze in de eenheden van dat venster.

### Voorbeeld

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # voorbeeld van de opdracht arc, toegevoegd in 0.9.9.25

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

tekent\
![arc_example](@site/static/img/wiki/arc_example.png)

### Zie ook

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Geschiedenis

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.25   | Nieuw in deze versie                          |
| 1.99.99.65 | Omringend vierkant rond een cirkel toegevoegd |
