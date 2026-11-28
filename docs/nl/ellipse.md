---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Opdracht)

### Formaat

**ellipse** [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md)\
**ellipse** ( [x_position](./numericexpressions.md), [y_position](./numericexpressions.md), [breedte](./numericexpressions.md), [hoogte](./numericexpressions.md) )

### Beschrijving

Tekent een ellips met de huidige pen- en penseelkleur. De ellips vult de rechthoek van [breedte](./numericexpressions.md) x [hoogte](./numericexpressions.md) pixels waarvan de hoek linksboven op [x_positie](./numericexpressions.md),[y_positie](./numericexpressions.md) ligt — dezelfde rechthoek die [Rect](./rect.md) zou tekenen.

De rand wordt getekend in de huidige penkleur en -breedte (zie [PenWidth](./penwidth.md)) en de binnenkant wordt gevuld met de huidige penseelkleur (zie [Color](./color.md)). Gebruik CLEAR als penseelkleur voor een ellips zonder vulling.

Zijn [breedte](./numericexpressions.md) en [hoogte](./numericexpressions.md) gelijk, dan krijg je een cirkel. Let op: [Circle](./circle.md) plaats je met het middelpunt en de straal, maar **ellipse** met de hoek linksboven van de omringende rechthoek.

De coördinaten mogen gehele getallen of breuken zijn. Ze zijn in pixels, tenzij er een [Window](./window.md) ingesteld is; dan zijn ze in de eenheden van dat venster.

### Voorbeeld

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

tekent\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Zie ook

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Beschikbaarheid

Bestond al in BASIC-256, maar was nog niet gedocumenteerd. Hier beschreven aan de hand van de broncode van het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
