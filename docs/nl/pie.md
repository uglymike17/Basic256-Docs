---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Opdracht)

### Formaat

**pie** [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**pie** ( [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )\
**pie** [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md)\
**pie** ( [center_x_position](./numericexpressions.md), [center_y_position](./numericexpressions.md), [straal](./numericexpressions.md), [start_angle](./numericexpressions.md), [width_angle](./numericexpressions.md) )

### Beschrijving

Tekent een taartpunt binnen een omringende rechthoek (bepaald door [x_positie](./numericexpressions.md), [y_positie](./numericexpressions.md), [breedte](./numericexpressions.md) en [hoogte](./numericexpressions.md)) of binnen een vierkant rond een cirkel (bepaald door [x_middelpunt](./numericexpressions.md), [y_middelpunt](./numericexpressions.md) en [straal](./numericexpressions.md)). De hoeken worden in radialen gemeten vanaf 12 uur, met de wijzers van de klok mee.

De coördinaten mogen gehele getallen of breuken zijn. Ze zijn in pixels, tenzij er een [Window](./window.md) ingesteld is; dan zijn ze in de eenheden van dat venster.

### Voorbeeld

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # voorbeeld van de opdracht pie, toegevoegd in 0.9.9.25

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # bereken de breedte van de taartpunt in radialen
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # teken het getal van de waarde buiten de taart
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

tekent\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### Zie ook

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Geschiedenis

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.25   | Nieuw in deze versie                          |
| 1.99.99.65 | Omringend vierkant rond een cirkel toegevoegd |
