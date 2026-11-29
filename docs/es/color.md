---
title: "Color"
sidebar_label: "Color"
---

## Color (Instrucción)

### Formato

**color** color\
**color** ( color )\
**color** color_lápiz, color_pincel\
**color** ( color_lápiz, color_pincel )

### Descripción

Establece el color de dibujo actual a *nombre_de_color* o a un valor ARGB igual a ((a \* 256 + r) \* 256 + g) \* 256 + b. Si se indica un solo color, el lápiz y el pincel toman los dos ese mismo color. En BASIC256 hay varias formas de definir un color:

1.  una de las constantes de color predefinidas (consulta la tabla de abajo);
2.  un entero que define el color según ((a \* 256 + r) \* 256 + g) \* 256 + b,
    - a - transparencia: 0 = transparente, 255 = opaco
    - r - rojo: 0 = apagado, 255 = al máximo
    - g - verde: 0 = apagado, 255 = al máximo
    - b - azul: 0 = apagado, 255 = al máximo
3.  la función [rgb](./rgb.md) con 3 o 4 números de 0 a 255, o la función [hsv](./hsv.md) con un tono de 0 a 360 y 2 o 3 números más de 0 a 100,
4.  un nombre de color SVG en forma de cadena, [tal como los define el W3C](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  o una cadena con un “\#” seguido de 6 u 8 dígitos hexadecimales (“\#ff0000”, “\#a0ffffff”).

Al dibujar figuras rellenas ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) y [Stamp](./stamp.md)), el borde de la figura se dibuja con el color del lápiz y el interior se rellena con el color del pincel. Un color de pincel CLEAR sirve para no rellenar una figura cerrada.

Si el lápiz y el pincel actuales son los dos CLEAR, los píxeles o figuras que se dibujen borran los píxeles de la zona de gráficos y los vuelven transparentes. Esto es especialmente útil al crear sprites con la instrucción Spriteslice.\
| Constante de color (nombre) | Valores ARGB | Entero |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### Forma obsoleta

En la versión 0.9.9.26 la forma “**color** *rojo*, *azul*, *verde*” o “**color** ( *rojo*, *azul*, *verde* )” quedó obsoleta, y se muestra un aviso cuando aparece. Debe sustituirse por “**color** **rgb** ( *rojo*, *azul*, *verde* )”.

### Ejemplo

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

Dibuja lo siguiente:\
![Color](@site/static/img/wiki/color2.png)

### Véase también

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### Historial

|  |  |
|----|----|
| 0.9.5m | se añadió la forma “COLOR r,g,b” y la representación numérica de los nombres de color |
| 0.9.9.26 | Se añadió el color del pincel y quedó obsoleta la forma “COLOR r,g,b”. |
| 0.9.9.28 | Los valores de color pasaron a incluir el canal alfa (transparencia) y las constantes de color cambiaron a los nuevos valores ARGB. |
| 0.9.9.45 | los valores pasaron a ser números positivos según la fórmula documentada. |
| 2.0.99.4 | Se añadió la posibilidad de usar nombres en forma de cadena y valores hexadecimales para los colores. |
