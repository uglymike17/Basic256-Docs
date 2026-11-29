---
title: "Poly"
sidebar_label: "Poly"
---

## Poly (Instrucción)

### Formato

**poly** [variable\[](./arrays.md)\]\
**poly** ( [variable\[](./arrays.md)\] )\
**poly** [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**poly** [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)

### Descripción

Dibuja un polígono. Los lados del polígono se definen con los valores guardados en el array, que deben estar uno detrás de otro en parejas x,y. La longitud de un array de una dimensión dividida por 2, o el número de filas de un array de dos dimensiones, da el número de puntos.

Los arrays de una dimensión y las listas deben tener al menos seis valores y un número par de valores. Un array de dos dimensiones puede tener 3 filas o más, pero debe tener dos columnas.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    # con un array
    clg blue
    color green
    dim tri = {100, 100, 400, 400, 100, 400}
    poly tri[]

    # con una lista
    clg blue
    color green
    poly {{100, 100}, {400, 400}, {100, 400}}

Los dos programas usan la instrucción poly para dibujar lo siguiente:\
![poly.png](@site/static/img/wiki/en/poly.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|  |  |
|----|----|
| 0.9.4 | se quitó de la instrucción poly el número de puntos del argumento array |
| 1.99.99.55 | se añadieron las listas de dos dimensiones |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array |
