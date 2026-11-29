---
title: "Getslice"
sidebar_label: "Getslice"
---

## GetSlice (Función)

### Formato

**getslice** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md) )\
**getslice** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md), [capa](./sliceconstants.md) )

devuelve una [lista de valores](./lists.md)

### Descripción

Devuelve un array de dos dimensiones con los píxeles del rectángulo definido por los parámetros.

[posición_x](./numericexpressions.md) y [posición_y](./numericexpressions.md) son la esquina superior izquierda del rectángulo. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana, igual que en [Pixel](./pixel.md).

[ancho](./numericexpressions.md) y [alto](./numericexpressions.md) son siempre un número de píxeles y una ventana nunca los cambia, porque son el tamaño del array que recibes. **getslice**(x, y, 10, 10) devuelve diez por diez píxeles sea cual sea la ventana establecida, de modo que [PutSlice](./putslice.md) puede volver a ponerlos exactamente como estaban.

La [capa](./sliceconstants.md) opcional indica de qué capa gráfica se leen los píxeles. La zona de gráficos se dibuja en dos capas —lo que el programa ha pintado con [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md) y demás, y los sprites que se colocan encima— y una de las [constantes de GetSlice](./sliceconstants.md) elige entre ellas:

|                  |                                                                            |
|------------------|----------------------------------------------------------------------------|
| **slice_all**    | Las dos capas tal como aparecen en la pantalla. Es lo que obtienes si omites el argumento. |
| **slice_paint**  | Solo lo que ha pintado el programa, sin sprites                            |
| **slice_sprite** | Solo los sprites, con la pintura sobre la que están dejada transparente    |

**slice_paint** sigue a [SetGraph](./setgraph.md), así que lee la imagen en la que estás dibujando en ese momento. **slice_all** y **slice_sprite** siempre leen la propia zona de gráficos, porque los sprites pertenecen a la pantalla y no a una imagen. Además leen las capas tal como se mostraron la última vez, así que un programa que use [FastGraphics](./fastgraphics.md) debe hacer [Refresh](./refresh.md) antes de pedir cualquiera de ellas.

### Ejemplo

    clg
    color red
    plot 1,1
    color green
    plot 1,2
    color blue
    plot 2,1
    color yellow
    plot 2,2

    vals = getslice(1, 1, 2, 3)

    for rows = 0 to 2
      for cols = 0 to 1
        print "("+rows+","+cols+")="+vals[rows,cols]
      next cols
    next rows

muestra

    (0,0)=-65536
    (0,1)=-16776961
    (1,0)=-16711936
    (1,1)=-256
    (2,0)=0
    (2,1)=0

### Véase también

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Constantes de GetSlice](./sliceconstants.md), [SpriteSlice](./spriteslice.md), [Window](./window.md)

### Nuevo en la versión

0.9.6b

### Historial

|            |                                                                        |
|------------|------------------------------------------------------------------------|
| 0.9.6b     | Nuevo en esta versión                                                  |
| 1.99.99.65 | El valor devuelto pasa a ser un array de dos dimensiones de valores de píxel |
| 2.3        | La esquina puede darse en unidades de [Window](./window.md)            |
