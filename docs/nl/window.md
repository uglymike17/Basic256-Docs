---
title: "Window"
sidebar_label: "Window"
---

## Window (Opdracht)

### Formaat

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Beschrijving

Geeft het grafische venster coördinaten die je zelf kiest. [x1](./numericexpressions.md),[y1](./numericexpressions.md) wordt de hoek linksboven van het tekengebied en [x2](./numericexpressions.md),[y2](./numericexpressions.md) de hoek rechtsonder. Elke tekenopdracht werkt daarna in die eenheden in plaats van in pixels, dus **window -1,-1,1,1** zet 0,0 in het midden van het scherm.

**window** zonder argumenten gaat terug naar gewone pixels. Zo begint een programma ook, en het werkt precies alsof je **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md) gezegd had.

De volgorde van de argumenten bepaalt in welke richting elke as loopt, want y1 is altijd boven en y2 altijd onder:

|                      |                                                             |
|----------------------|-------------------------------------------------------------|
| **window** -1,-1,1,1 | y wordt groter naar beneden, zoals het scherm normaal werkt |
| **window** -1,1,1,-1 | y wordt groter naar boven, zoals op ruitjespapier           |

Voor x geldt hetzelfde, dus met **window** 1,-1,-1,1 loopt x van rechts naar links.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) en [ClickY](./clicky.md) lezen in dezelfde eenheden, zodat je terugvindt wat je getekend hebt.

[PenWidth](./penwidth.md) en [Font](./font.md) houden hun grootte in pixels. Een lijn wordt niet dikker en letters worden niet groter, alleen maar omdat het venster een eenheid groot maakt.

Om dezelfde reden houdt een afbeelding haar grootte in pixels. [Imgload](./imgload.md), [GetSlice](./getslice.md) en [PutSlice](./putslice.md) krijgen hun positie in venstereenheden, maar de afbeelding of het stuk wordt getekend op de grootte die het echt heeft. Gebruik het schaalargument van [Imgload](./imgload.md) om een afbeelding groter of kleiner te tekenen.

Het venster hoort bij datgene waarop je tekent, dus het volgt [SetGraph](./setgraph.md) naar een afbeelding en weer terug. Dezelfde **window** -1,-1,1,1 bedekt een kleine afbeelding net zo goed als het hele grafische venster.

Een venster dat niet dezelfde vorm heeft als het grafische venster, rekt uit wat je tekent, zodat een [Circle](./circle.md) een ovaal wordt. Een venster zonder breedte of zonder hoogte geeft een fout.

### Voorbeeld

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

tekent\
![Window](@site/static/img/wiki/window.png)

De cirkel heeft een straal van 1 en de kromme loopt van -1.5 tot 1.5, met 0,0 in het midden en y die naar boven groter wordt. Niets in het programma hoeft te weten hoeveel pixels breed het grafische venster is.

### Zie ook

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Geschiedenis

|       |                                                                                                    |
|-------|----------------------------------------------------------------------------------------------------|
| 2.1.2 | Nieuw in deze versie                                                                               |
| 2.3   | [Imgload](./imgload.md), [GetSlice](./getslice.md) en [PutSlice](./putslice.md) volgen het venster |
