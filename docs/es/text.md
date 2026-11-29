---
title: "Text"
sidebar_label: "Text"
---

## Text (Instrucción)

### Formato

**text** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_cadena](./stringexpressions.md)\
**text** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_cadena](./stringexpressions.md) )

### Descripción

Pinta una cadena de texto en la ventana de gráficos, en [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), con el color y la fuente actuales.

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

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

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### Historial

|       |                        |
|-------|------------------------|
| 0.9.4 | Nuevo en esta versión  |
