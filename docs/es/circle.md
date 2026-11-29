---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (Instrucción)

### Formato

**circle** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_radio](./numericexpressions.md)\
**circle** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_radio](./numericexpressions.md) )

### Descripción

Dibuja un círculo con centro en x,y y radio r usando los colores actuales del lápiz y del pincel.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

dibuja\
![Circle](@site/static/img/wiki/circle.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
