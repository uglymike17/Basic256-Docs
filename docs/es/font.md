---
title: "Font"
sidebar_label: "Font"
---

## Font (Instrucción)

### Formato

font [nombre_de_fuente](./stringexpressions.md), [tamaño_en_puntos](./floatexpressions.md), [grosor](./floatexpressions.md)\
font ( [nombre_de_fuente](./stringexpressions.md), [tamaño_en_puntos](./floatexpressions.md), [grosor](./floatexpressions.md) )

### Descripción

Establece la fuente que usa la instrucción text a [nombre_de_fuente](./stringexpressions.md). El tamaño con el que se dibuja la fuente en la pantalla se indica en puntos (1/72 de pulgada). El tercer valor es el grosor del trazo (de 1 a 100) con el que se dibuja el texto en la pantalla. Los grosores habituales son: fina=25, normal=50 y negrita=75.

|                                                  |
|--------------------------------------------------|
| ![Fuentes habituales de Windows](@site/static/img/wiki/commonwindowsfonts.png) |
| Fuentes habituales de Windows                    |

### Ejemplo

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

Dibuja:\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### Véase también

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### Nuevo en la versión

0.9.4
