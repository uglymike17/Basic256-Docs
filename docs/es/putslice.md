---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (Instrucción)

### Formato

**putslice** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [variable\[](./arrays.md)\]\
**putslice** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [variable\[](./arrays.md)\] )\
**putslice** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### Descripción

Pone en la pantalla los gráficos guardados en el array del fragmento, en x,y, que es la esquina superior izquierda de donde se pintan.

Las coordenadas se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana, igual que en [Pixel](./pixel.md).

El fragmento en sí siempre tiene un número de píxeles de ancho y de alto. Una ventana sitúa su esquina pero no lo hace más grande ni más pequeño, así que **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) vuelve a poner cada píxel exactamente donde estaba, haya una ventana establecida o no.

### Véase también

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### Historial

|  |  |
|----|----|
| 0.9.6b | Nuevo en esta versión |
| 1.99.99.65 | Pasó de una cadena de datos a un array de dos dimensiones. Se quitó la opción de color transparente. |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array |
| 2.3 | La esquina puede darse en unidades de [Window](./window.md) |
