---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Instrucción)

### Formato

**locate** [columna](./integerexpressions.md), [fila](./integerexpressions.md)\
**locate** ( [columna](./integerexpressions.md), [fila](./integerexpressions.md) )

### Descripción

Mueve el cursor de texto en la ventana de texto, para que el siguiente [Print](./print.md) ponga sus caracteres donde tú digas y no al final de lo que ya hay.

Las columnas y las filas se cuentan **desde cero**, en la misma dirección y el mismo sentido que en la ventana de gráficos: **locate** 0, 0 es la esquina superior izquierda, el primer número va de izquierda a derecha y el segundo de arriba abajo.

Lo que se escribe después de un **locate** *sustituye* a los caracteres sobre los que cae en lugar de empujarlos. Eso es lo que permite a un programa reescribir un mismo sitio una y otra vez —una puntuación, un reloj, un contador— sin tener que volver a dibujar todo lo de alrededor:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Las filas y columnas que todavía no existen se rellenan con espacios, así que **locate** siempre llega a donde se le pide, incluso en una ventana vacía. En una ventana fijada con [TextScreen](./textscreen.md) no hay nada que rellenar ni hacia dónde crecer, así que una columna o fila fuera de la pantalla se lleva a la más cercana que esté dentro.

[Print](./print.md) por sí solo no se ve afectado. Con el cursor al final del texto, que es donde lo deja [Print](./print.md), no hay nada que sustituir ni nada que notar.

[TextCol](./textcol.md) y [TextRow](./textrow.md) leen la posición.

:::note
En la ventana de texto normal, una columna es un *carácter* y no una distancia fija a lo ancho de la ventana, así que un recuadro dibujado con **locate**, o columnas de cifras alineadas con él, solo salen rectos con una fuente de ancho fijo, por ejemplo [TextFont](./textfont.md) "Courier New". Usa [TextScreen](./textscreen.md) si quieres que una columna sea una columna sea cual sea la fuente.
:::

### Ejemplo

    textfont "Courier New", 12
    cls

    # un recuadro dibujado moviendo el cursor, no rellenando cadenas
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hello there";

    locate 0, 9
    print "the box was drawn by position alone"

### Véase también

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
