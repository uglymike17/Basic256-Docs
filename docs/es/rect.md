---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (Instrucción)

### Formato

**rect** [posición_x](./numericexpressions.md),[posición_y](./numericexpressions.md),[ancho](./numericexpressions.md),[alto](./numericexpressions.md)\
**rect** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md) )

### Descripción

Dibuja un rectángulo de [ancho](./numericexpressions.md) x [alto](./numericexpressions.md) píxeles usando los colores actuales del lápiz y del pincel. La esquina superior izquierda está en [posición_x](./numericexpressions.md),[posición_y](./numericexpressions.md).

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

dibuja\
![rect.png](@site/static/img/wiki/rect.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|     |     |
|-----|-----|
|     |     |
