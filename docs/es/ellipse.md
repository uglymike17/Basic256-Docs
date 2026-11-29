---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Instrucción)

### Formato

**ellipse** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md)\
**ellipse** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md) )

### Descripción

Dibuja una elipse usando los colores actuales del lápiz y del pincel. La elipse ocupa el rectángulo de [ancho](./numericexpressions.md) x [alto](./numericexpressions.md) píxeles cuya esquina superior izquierda está en [posición_x](./numericexpressions.md),[posición_y](./numericexpressions.md): el mismo rectángulo que dibujaría [Rect](./rect.md).

El contorno se dibuja con el color y el grosor actuales del lápiz (consulta [PenWidth](./penwidth.md)) y el interior se rellena con el color actual del pincel (consulta [Color](./color.md)). Usa un color de pincel CLEAR para dibujar una elipse sin relleno.

Cuando [ancho](./numericexpressions.md) y [alto](./numericexpressions.md) son iguales, el resultado es un círculo. Ten en cuenta que [Circle](./circle.md) se sitúa por su centro y su radio, mientras que **ellipse** se sitúa por la esquina superior izquierda de un rectángulo.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

dibuja\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Disponibilidad

Existía en BASIC-256 pero no estaba documentada. Se describe aquí a partir del código fuente del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
