---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Función)

### Formato

**textrow**\
**textrow** ( )

### Descripción

Devuelve la fila en la que escribirá el siguiente [Print](./print.md), contando desde cero.

Igual que [TextCol](./textcol.md), indica dónde va a escribir el *programa*, no dónde hayas hecho clic en la ventana, así que

    locate textcol, textrow

deja el cursor exactamente donde ya estaba.

En la ventana de texto normal, el número de fila crece a medida que se llena la ventana, y una fila es una línea escrita —lo que da un [Print](./print.md) que termina sin punto y coma—, no una línea partida para que quepa en el ancho. Por eso el número significa lo mismo tenga o no activado el ajuste de líneas.

En una ventana fijada con [TextScreen](./textscreen.md), la fila nunca puede pasar del alto de la pantalla menos uno. Cuando la pantalla está llena, se queda en la última fila y la pantalla se desplaza hacia arriba por debajo.

### Ejemplo

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # anotar un sitio, irse y volver a él
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### Véase también

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
