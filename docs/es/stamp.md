---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (Instrucción)

### Formato

**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [variable\[](./arrays.md)\]\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [variable\[](./arrays.md)\] )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [variable\[](./arrays.md)\]\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [variable\[](./arrays.md)\] )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [variable\[](./arrays.md)\]\
**stamp** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [variable\[](./arrays.md)\] )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descripción

Dibuja un polígono. Los lados del polígono se definen con los valores guardados en el array, que deben estar uno detrás de otro en parejas x,y. La longitud de un array de una dimensión dividida por 2, o el número de filas de un array de dos dimensiones, da el número de puntos.

Los arrays de una dimensión y las listas deben tener al menos seis valores y un número par de valores. Un array de dos dimensiones puede tener 3 filas o más, pero debe tener dos columnas.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

### Descripción

Dibuja un polígono con la esquina superior izquierda (el origen) en x, y. Opcionalmente cambia el tamaño del polígono según la escala indicada (1 = tamaño normal). También puede girar el polígono un ángulo dado alrededor del origen (en el sentido de las agujas del reloj, en radianes). Los vértices del polígono se definen con los valores de un array, que deben estar uno detrás de otro en parejas x,y. La longitud del array dividida por 2 da el número de puntos. Un polígono estampado también puede indicarse con una lista de parejas x,y entre llaves {}.

### Ejemplo

Los dos bloques de código de abajo dibujan un par de triángulos verdes en la ventana de gráficos:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # estampar el triángulo en 100,100 (tamaño completo)
    stamp 100, 100, tri[]
    # estampar el triángulo en 350,100 (mitad de tamaño)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # estampar el triángulo en 100,100 (tamaño completo)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # estampar el triángulo en 350,100 (mitad de tamaño)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

Los dos programas dibujan:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Historial

|            |                                                           |
|------------|-----------------------------------------------------------|
| 0.9.4      | Nuevo en esta versión                                     |
| 1.99.99.55 | se añadieron las listas de dos dimensiones                |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array |
