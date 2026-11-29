---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Instrucción)

### Formato

**chord** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md)\
**chord** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md) )\
**chord** [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md), [radio](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md)\
**chord** ( [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md), [radio](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md) )

### Descripción

Dibuja la zona limitada por un arco y una cuerda (segmento) del círculo o de la elipse, dentro de un rectángulo delimitador (definido por [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md) y [alto](./numericexpressions.md)) o dentro del cuadrado que rodea un círculo (definido por [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md) y [radio](./numericexpressions.md)). Los ángulos se miden en radianes a partir de la posición de las 12 en punto, en el sentido de las agujas del reloj.

Como se ve en el ejemplo de abajo, chord también sirve para dibujar un círculo o una elipse rellenos si la apertura angular da la vuelta completa (2\*pi).

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # ejemplo de la instrucción chord, añadida en 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

dibuja\
![chord_example](@site/static/img/wiki/chord_example.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|            |                                                     |
|------------|-----------------------------------------------------|
| 0.9.9.25   | Nuevo en esta versión                               |
| 1.99.99.65 | Se añadió el cuadrado delimitador definido por un círculo |
