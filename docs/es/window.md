---
title: "Window"
sidebar_label: "Window"
---

## Window (Instrucción)

### Formato

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Descripción

Da a la zona de gráficos unas coordenadas elegidas por ti. [x1](./numericexpressions.md),[y1](./numericexpressions.md) pasa a ser la esquina superior izquierda de la zona de dibujo y [x2](./numericexpressions.md),[y2](./numericexpressions.md) la esquina inferior derecha. A partir de entonces, todas las instrucciones de dibujo trabajan en esas unidades en lugar de en píxeles, así que **window -1,-1,1,1** pone el 0,0 en el centro de la pantalla.

**window** sin argumentos vuelve a los píxeles normales. Es el estado en el que empieza un programa, y se comporta exactamente como si hubieras escrito **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md).

El orden de los argumentos decide en qué sentido va cada eje, porque y1 siempre está arriba e y2 siempre abajo:

|                        |                                                         |
|------------------------|---------------------------------------------------------|
| **window** -1,-1,1,1   | y crece hacia abajo, como funciona normalmente la pantalla |
| **window** -1,1,1,-1   | y crece hacia arriba, como en el papel milimetrado       |

Lo mismo vale para x, así que **window** 1,-1,-1,1 hace que x vaya de derecha a izquierda.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) y [ClickY](./clicky.md) devuelven sus valores en las mismas unidades, así que puedes volver a encontrar lo que has dibujado.

[PenWidth](./penwidth.md) y [Font](./font.md) conservan sus tamaños en píxeles. Una línea no se vuelve más gruesa, ni las letras más grandes, solo porque la ventana haga grande la unidad.

Por la misma razón, una imagen conserva su tamaño en píxeles. [Imgload](./imgload.md), [GetSlice](./getslice.md) y [PutSlice](./putslice.md) toman su posición en unidades de la ventana, pero la imagen o el fragmento se pintan al tamaño que tienen de verdad. Usa el argumento de escala de [Imgload](./imgload.md) para pintar una imagen más grande o más pequeña.

La ventana pertenece a aquello sobre lo que estés dibujando, así que sigue a [SetGraph](./setgraph.md) a una imagen y de vuelta. El mismo **window** -1,-1,1,1 cubre tanto una imagen pequeña como toda la zona de gráficos.

Una ventana que no tiene la misma forma que la zona de gráficos estira lo que dibujas, así que un [Circle](./circle.md) sale como un óvalo. Una ventana sin ancho o sin alto es un error.

### Ejemplo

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

dibuja\
![Window](@site/static/img/wiki/window.png)

El círculo tiene radio 1 y la curva va de -1.5 a 1.5, con el 0,0 en el centro e y creciendo hacia arriba. Nada en el programa necesita saber cuántos píxeles de ancho tiene la zona de gráficos.

### Véase también

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Historial

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2   | Nuevo en esta versión                                                                             |
| 2.3     | [Imgload](./imgload.md), [GetSlice](./getslice.md) y [PutSlice](./putslice.md) siguen a la ventana |
