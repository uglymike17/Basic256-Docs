---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Instrucción)

### Formato

**textbackground** color\
**textbackground** ( color )\
**textbackground**

### Descripción

Colorea **toda** la ventana de texto, y no solo la franja que hay detrás de los caracteres.

El color se indica exactamente igual que en la instrucción gráfica [Color](./color.md): una constante de color, un valor ARGB entero, la función [Rgb](./rgb.md), un nombre de color SVG en una cadena o una cadena de dígitos hexadecimales que empieza por "\#".

Es lo que recrea el aspecto de una consola antigua: blanco sobre verde oscuro, ámbar sobre negro, blanco sobre naranja. También se colorean las filas en las que no se ha escrito nada, y el cursor de texto sigue el color del texto para que se siga viendo sobre un fondo oscuro.

**textbackground** sola, sin color, devuelve la ventana al tema.

Conviene tener clara la diferencia con [TextColor](./textcolor.md) de dos argumentos:

    textcolor "white", "darkblue"     # una franja azul solo detrás de los caracteres
    textbackground "darkblue"         # toda la ventana es azul

[Cls](./cls.md) borra el texto y conserva el color, así que un programa puede borrar la pantalla tantas veces como quiera sin tener que volver a indicar lo que quiere. La ventana vuelve al tema cuando empieza un programa, de modo que un programa nunca puede dejársela al siguiente en un estado en el que el texto sea invisible.

### Ejemplo

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### Véase también

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
