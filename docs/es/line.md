---
title: "Line"
sidebar_label: "Line"
---

## Line (Instrucción)

### Formato

**line** [posición_x1](./integerexpressions.md), [posición_y1](./integerexpressions.md), [posición_x2](./integerexpressions.md), [posición_y2](./integerexpressions.md)\
**line** ( [posición_x1](./integerexpressions.md), [posición_y1](./integerexpressions.md), [posición_y2](./integerexpressions.md), [posición_y2](./integerexpressions.md) )

### Descripción

Dibuja una línea desde el punto ([posición_x1](./integerexpressions.md), [posición_y1](./integerexpressions.md)) hasta el punto ([posición_x2](./integerexpressions.md), [posición_y2](./integerexpressions.md)) con el [color](./color.md) actual del lápiz. El grosor de la línea puede ajustarse con la instrucción [PenWidth](./penwidth.md).

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

dibuja\
![Line](@site/static/img/wiki/line.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|     |     |
|-----|-----|
|     |     |
