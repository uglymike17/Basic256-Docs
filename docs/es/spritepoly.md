---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Instrucción)

### Formato

**spritepoly** *número_de_sprite*, [variable\[](./arrays.md)\]\
**spritepoly** ( *número_de_sprite*, [variable\[](./arrays.md)\] )\
**spritepoly** *número_de_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *número_de_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *número_de_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *número_de_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descripción

Crea un sprite a partir de una lista de puntos que representan un polígono. Los lados del polígono se definen con los valores guardados en el array, que deben estar uno detrás de otro en parejas x,y. La longitud de un array de una dimensión dividida por 2, o el número de filas de un array de dos dimensiones, da el número de puntos.

El polígono se lleva por ti a la esquina superior izquierda del sprite, así que no importa dónde esté dibujado: las coordenadas negativas no son un problema. El sprite se hace justo lo bastante grande para contener el polígono y el [penwidth](./penwidth.md) con el que se dibuja, ya que la mitad del grosor de una línea cae fuera de la figura que rodea.

Los arrays de una dimensión y las listas deben tener al menos seis valores y un número par de valores. Un array de dos dimensiones puede tener 3 filas o más, pero debe tener dos columnas.

### Ejemplo

    # crear una flecha que gira y sigue al ratón
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Véase también

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|            |                                                           |
|------------|-----------------------------------------------------------|
| 0.9.9.70   | Nuevo en esta versión                                     |
| 1.99.99.55 | se añadieron las listas de dos dimensiones                |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array |
| 2.1.2      | el polígono se coloca bien esté donde esté dibujado, y el sprite tiene en cuenta el grosor del lápiz |
