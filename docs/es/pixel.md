---
title: "Pixel"
sidebar_label: "Pixel"
---

## Pixel (Función)

### Formato

**pixel** ([posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md) )

devuelve *expresión_rgb*

### Descripción

Devuelve el color del píxel situado en la coordenada [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), como el mismo tipo de número que da [Rgb](./rgb.md), alfa incluido. Un píxel en el que no se ha dibujado desde el último [Clg](./clg.md), o que se dibujó con el color CLEAR, es transparente y devuelve 0. El blanco devuelve -1.

**pixel** lee la ventana de gráficos, o la imagen en la que está dibujando [SetGraph](./setgraph.md). Solo ve lo que se ha dibujado: los sprites flotan por encima del dibujo y quedan fuera (usa [GetSlice](./getslice.md) para leerlos también). Un color semitransparente dibujado encima de otra cosa se lee como el color resultante. Un punto fuera de la ventana de gráficos da un número sin sentido (12345), así que mantén las coordenadas dentro de ella.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana y se lee el píxel más cercano.

### Programa de ejemplo

El programa siguiente muestra cómo usar la operación and bit a bit y la división entera para separar los valores de rojo, azul y verde del número que devuelve pixel.

    color red
    rect 0,0,100,100

    color rgb(100,50,150)
    rect 100,100,100,100

    color white
    rect 200,200,100,100

    while true
        c = pixel(mousex, mousey)
        r = (c & 0xff0000) \ 0x10000
        g = (c & 0xff00) \ 0x100
        b = (c & 0xff)
        print r,g,b
        pause .5
    end while

### Véase también

[GetSlice](./getslice.md), [ImagePixel](./imagepixel.md), [Pixel](./pixel.md), [Rgb](./rgb.md), [SetGraph](./setgraph.md), [Window](./window.md)

### Historial

|         |                           |
|---------|---------------------------|
| 0.9.5m  | Nuevo en esta versión     |
| 2.0.0.4 | Se añadió un ejemplo      |
