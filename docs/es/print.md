---
title: "Print"
sidebar_label: "Print"
---

## Print (Instrucción)

### Formato

**print** [expresión](./expressions.md) \[ ; \]\
**?** [expresión](./expressions.md) \[ ; \]\
**print** [expresión](./expressions.md) ,[expresión](./expressions.md)…\
**?** [expresión](./expressions.md) ,[expresión](./expressions.md)…

### Descripción

Escribe texto en la ventana de texto y añade un salto de línea. Si en una misma instrucción print hay varias expresiones separadas por comas, se muestran en columnas de 14 caracteres de ancho alineadas a la izquierda.

Si se pone el punto y coma opcional al final de la instrucción, no se añade el salto de línea. Suprimir el salto de línea solo es posible con un print de una sola expresión.

### Ejemplo

    print "all one"
    ? "some";
    print "more"
    for t = 1 to 10
        ? t, t*2
    next t

Mostrará:

    all one
    somemore
    1             2
    2             4
    3             6
    4             8
    5             10
    6             12
    7             14
    8             16
    9             18
    10            20

### Véase también

[?](./print.md), [Cls](./cls.md), [Print](./print.md)

### Historial

|       |                                                                     |
|-------|---------------------------------------------------------------------|
| 2.0.0 | Se añadieron la salida en columnas (coma) y el atajo ‘?’            |
