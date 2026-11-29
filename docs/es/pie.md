---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Instrucción)

### Formato

**pie** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md)\
**pie** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md) )\
**pie** [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md), [radio](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md)\
**pie** ( [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md), [radio](./numericexpressions.md), [ángulo_inicial](./numericexpressions.md), [ángulo_de_apertura](./numericexpressions.md) )

### Descripción

Dibuja un sector (porción de tarta) dentro de un rectángulo delimitador (definido por [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md) y [alto](./numericexpressions.md)) o dentro del cuadrado que rodea un círculo (definido por [posición_x_centro](./numericexpressions.md), [posición_y_centro](./numericexpressions.md) y [radio](./numericexpressions.md)). Los ángulos se miden en radianes a partir de la posición de las 12 en punto, en el sentido de las agujas del reloj.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Ejemplo

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # ejemplo de la instrucción pie, añadida en 0.9.9.25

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
       # calcular la apertura del sector en radianes
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # escribir el número del valor fuera de la tarta
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

dibuja\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|            |                                                     |
|------------|-----------------------------------------------------|
| 0.9.9.25   | Nuevo en esta versión                               |
| 1.99.99.65 | Se añadió el cuadrado delimitador definido por un círculo |
