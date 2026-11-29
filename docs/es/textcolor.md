---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Instrucción)

### Formato

**textcolor** color\
**textcolor** ( color )\
**textcolor** color_texto, color_fondo\
**textcolor** ( color_texto, color_fondo )\
**textcolor**

### Descripción

Establece el color con el que escribe [Print](./print.md) en la ventana de texto.

Los colores se indican exactamente igual que en la instrucción gráfica [Color](./color.md): una constante de color, un valor ARGB entero, la función [Rgb](./rgb.md), un nombre de color SVG en una cadena o una cadena de dígitos hexadecimales que empieza por "\#". Así, **textcolor** "yellow", "blue" se entiende tal como suena.

Con dos argumentos, el segundo color se pinta **detrás de los caracteres**, en una franja solo tan ancha como el propio texto. Con un argumento, se borra cualquier fondo fijado antes y los caracteres se dibujan sobre lo que haya detrás.

Para colorear *toda* la ventana en lugar de la franja detrás de los caracteres, usa [TextBackground](./textbackground.md).

El texto que ya está en la pantalla conserva el color con el que se escribió: **textcolor** se aplica a lo que se escribe después, no a lo que ya hay.

[Cls](./cls.md) borra el texto y **conserva** los colores, como ha hecho siempre una consola, así que un programa puede borrar la pantalla tantas veces como quiera sin tener que volver a indicar lo que quiere. Todo vuelve a la normalidad cuando empieza un programa, de modo que un programa nunca puede dejarle la ventana al siguiente en un estado en el que el texto sea invisible.

Un programa que nunca llama a **textcolor** escribe con el color de texto normal, que sigue al tema claro u oscuro.

**textcolor** sola, sin ningún argumento, devuelve el color a ese tema —negro en un tema claro y blanco en uno oscuro— y borra también cualquier fondo. Es la pareja de [TextBackground](./textbackground.md) escrita sola, y es lo que un programa debería usar para terminar: nombrar un color como `black` solo sirve para uno de los dos temas, y sería invisible en el otro.

### Ejemplo

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### Véase también

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
