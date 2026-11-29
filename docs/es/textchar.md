---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Función)

### Formato

**textchar** ( [columna](./integerexpressions.md), [fila](./integerexpressions.md) )

### Descripción

Devuelve, como cadena, el carácter que hay en una casilla de la pantalla de caracteres. Las columnas y las filas se cuentan desde cero, en el mismo sentido que en [Locate](./locate.md).

Así es como un programa lee lo que ya está dibujado: útil para un juego que necesita saber qué hay en la casilla a la que va a moverse, y la misma idea que `SCREEN$` en el ZX Spectrum o leer la memoria de pantalla en un Commodore 64. Una casilla en la que no se ha escrito nada contiene un espacio.

Se devuelve una **cadena vacía** cuando no hay nada que leer:

- cuando la columna o la fila está fuera del borde de la pantalla;
- cuando la ventana no es una pantalla fija, es decir, cuando no se ha usado [TextScreen](./textscreen.md), porque la ventana normal con desplazamiento no tiene casillas que leer;
- cuando el programa se ejecuta con `--silent`, que no tiene ninguna ventana.

**textchar** lee la pantalla tal como está *ahora*. Después de que la pantalla se desplace, indica lo que ha pasado a esa casilla, no lo que se escribió allí al principio.

### Ejemplo

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

mostrará

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

Leer una fila entera es un bucle por las columnas:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### Véase también

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
