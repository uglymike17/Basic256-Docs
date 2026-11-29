---
title: "Graphsize"
sidebar_label: "Graphsize"
---

## Graphsize (Instrucción)

### Formato

**graphsize** [ancho_gráfico](./integerexpressions.md), [alto_gráfico](./integerexpressions.md)\
**graphsize** ( [ancho_gráfico](./integerexpressions.md), [alto_gráfico](./integerexpressions.md) )\
**graphsize** [ancho_gráfico](./integerexpressions.md), [alto_gráfico](./integerexpressions.md), [escala](./floatexpressions.md)\
**graphsize** ( [ancho_gráfico](./integerexpressions.md), [alto_gráfico](./integerexpressions.md), [escala](./floatexpressions.md) )

### Descripción

Cambia el tamaño de la ventana de gráficos y vuelve a dibujar la aplicación BASIC256.

ancho_gráfico y alto_gráfico fijan el tamaño de la zona de dibujo en píxeles. Si alguno de los dos es cero o negativo, se usa el tamaño por defecto de 500 por 500.

La escala opcional amplía la forma en que se muestra la zona de dibujo en la pantalla sin cambiar su tamaño. Con graphsize 200, 150, 3 el programa sigue dibujando en una zona de 200 por 150, así que [Graphwidth](./graphwidth.md) devuelve 200 y el punto 199, 149 sigue siendo la esquina inferior derecha, pero la ventana mide 600 por 450 y cada píxel aparece como un bloque de 3 por 3. Las funciones del ratón ([Mousex](./mousex.md), [Mousey](./mousey.md), [Clickx](./clickx.md), [Clicky](./clicky.md)) también dan las posiciones sobre la zona de 200 por 150, así que un programa nunca tiene que dividir él mismo por la escala. Se permiten fracciones: 1.5 muestra la zona una vez y media más grande y 0.5 la muestra a la mitad. Omitir la escala es lo mismo que una escala de 1. La escala no puede ser cero.

Una escala negativa pone la imagen boca abajo (girada 180 grados) además de ampliarla según el tamaño del número, así que -1 muestra la imagen girada a su tamaño normal. Las coordenadas de dibujo y las posiciones del ratón no cambian.

La escala se combina con el zoom de la ventana de gráficos elegido en el menú Ver: una escala de 2 vista con un zoom 2:1 se muestra cuatro veces más grande. Un programa puede fijar la escala, pero no puede leer ni cambiar el zoom del usuario.

### Ejemplo

Un lienzo pequeño mostrado en grande, para dibujos con píxeles gruesos:

    graphsize 32, 32, 12
    clg white
    color red
    rect 8, 8, 16, 16
    color black
    plot 12, 13
    plot 19, 13
    line 12, 20, 19, 20
    print graphwidth + " x " + graphheight

muestra\
32 x 32\
y enseña el dibujo de 32 por 32 en una ventana de 384 por 384 (con el zoom 1:1 del menú Ver).

Las posiciones del ratón se mantienen sobre la zona de dibujo, sea cual sea la escala:

    graphsize 100, 100, 4
    clg
    color blue
    while true
        if clickb then
            circle clickx, clicky, 3
            print clickx + ", " + clicky
            clickclear
        end if
    end while

Un clic en el centro de la ventana de 400 por 400 muestra 50, 50.

Una escala negativa muestra el mismo dibujo girado:

    graphsize 200, 100, -2
    clg
    color green
    text 10, 10, "Upside down"

### Véase también

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Mousex](./mousex.md), [Mousey](./mousey.md), [Refresh](./refresh.md)

### Historial

|       |                        |
|-------|------------------------|
| 0.9.3 | Nuevo en esta versión  |
