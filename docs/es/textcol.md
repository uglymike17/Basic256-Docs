---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Función)

### Formato

**textcol**\
**textcol** ( )

### Descripción

Devuelve la columna en la que escribirá el siguiente [Print](./print.md), contando desde cero.

Indica dónde va a escribir el *programa*, no dónde hayas hecho clic con el ratón en la ventana. Por eso

    locate textcol, textrow

es una instrucción que no hace nada: vuelve a poner el cursor exactamente donde ya estaba.

Junto con [TextRow](./textrow.md), permite a un programa anotar un sitio, escribir en otro lugar y volver:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

:::note
Todos los argumentos de un [Print](./print.md) se calculan antes de que ninguno llegue a la ventana, así que **textcol** dentro de un [Print](./print.md) indica la posición que había *antes* de que empezara ese [Print](./print.md), no la que va cambiando a lo largo de la línea. Si quieres saber dónde terminó una línea, lee **textcol** en la línea siguiente.
:::

### Ejemplo

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "some text";
    print
    print "that print started at column " + textcol + " ... "

    locate 12, 3
    print "and textcol now reads " + textcol + " after locate"

### Véase también

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
