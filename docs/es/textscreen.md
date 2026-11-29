---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Instrucción)

### Formato

**textscreen** [columnas](./integerexpressions.md), [filas](./integerexpressions.md)\
**textscreen** ( [columnas](./integerexpressions.md), [filas](./integerexpressions.md) )\
**textscreen** [columnas](./integerexpressions.md), [filas](./integerexpressions.md), [cuadradas](./integerexpressions.md)\
**textscreen** ( [columnas](./integerexpressions.md), [filas](./integerexpressions.md), [cuadradas](./integerexpressions.md) )\
**textscreen**

### Descripción

Convierte la ventana de texto en una pantalla de caracteres fija del tamaño que pidas, como aquellas en las que escribían los ordenadores domésticos de los ochenta.

Primero van las columnas y luego las filas, en el mismo orden que en [Locate](./locate.md) y en la ventana de gráficos: a lo ancho y luego hacia abajo.

En una pantalla fija **una columna es de verdad una columna**. Los caracteres se colocan en una cuadrícula y no según el ancho de las letras, así que un recuadro dibujado con `+`, `-` y `|` se cierra bien, y las columnas de cifras quedan alineadas unas debajo de otras, sea cual sea la fuente que tenga el editor. Es lo único que [Locate](./locate.md) no puede prometer en la ventana normal, y la razón por la que allí hay que pedir a mano una fuente de ancho fijo.

La pantalla se ajusta a la ventana y se centra en ella, así que las letras crecen y menguan al cambiar el tamaño de la ventana y el programa no tiene que preocuparse de lo grande que sea. Las celdas de los caracteres conservan la forma que les da la fuente por mucho que se estire la ventana —así un círculo sigue siendo un círculo y un cuadrado un cuadrado, en lugar de deformarse con el marco—, y lo que sobra a los lados, o arriba y abajo, se colorea como el resto de la pantalla. [TextFont](./textfont.md) sigue eligiendo la familia, el grosor y la inclinación, pero **el tamaño que recibe se ignora** mientras hay una pantalla establecida, porque solo cabe uno.

### Celdas cuadradas

Un tercer argumento pide **celdas cuadradas**: celdas tan altas como anchas. `true`, o cualquier valor distinto de cero, las activa; `false` o nada las deja desactivadas, que es como empieza una pantalla.

Sin él, una celda tiene la forma que le da la fuente: un carácter de ancho y una línea entera de alto. Una línea tiene que dar cabida a mayúsculas, ascendentes y descendentes, así que en una fuente de máquina de escribir como Courier New la celda sale casi el doble de alta que de ancha, exactamente como en un terminal. Eso va bien para escribir: las letras de una palabra quedan juntas y las líneas bien separadas.

No va bien para *dibujar*. Un carácter usado como punto, ladrillo o ficha —`chr(9679)`, una letra que representa una pieza, una cifra que representa una baldosa— se dibuja más o menos igual de ancho que de alto, así que en una celda el doble de alta que de ancha las filas parecen mucho más separadas que las columnas. Con celdas cuadradas la separación coincide: el carácter de abajo queda tan lejos como el de al lado, que es como lo tenían las máquinas de los ochenta, cuya celda era un cuadrado de 8 por 8 píxeles.

La fuente nunca se estira para llenar una celda cuadrada: eso deformaría las letras, que es justo lo que la cuadrícula se cuida de no hacer. El carácter conserva sus propias proporciones y se centra en el cuadrado. Solo se estrecha si la familia es más ancha que la celda, para que ningún carácter invada el cuadrado de al lado.

Las celdas cuadradas suelen significar **caracteres más pequeños**, ya que una celda cuadrada es más ancha que una celda de texto y caben menos a lo ancho de la ventana: es el ancho, y no el alto, lo que decide lo grandes que pueden ser las letras. El texto en una pantalla cuadrada también se lee muy espaciado, porque cada letra tiene su cuadrado. Úsalas para tableros, cuadrículas y dibujos, y déjalas desactivadas para todo lo que sea sobre todo palabras.

Escribir más allá de la última columna continúa al principio de la fila siguiente. Escribir más allá de la última fila desplaza la pantalla una línea hacia arriba. Un carácter que simplemente llena la última casilla de la última fila no la desplaza por sí solo: la pantalla se mueve cuando llega el carácter *siguiente*, así que un programa que pinta toda la pantalla tiene toda la pantalla para mostrarlo.

:::warning
**Lo que sale por arriba se pierde.** Una pantalla es una pantalla y no un rollo —exactamente como en las máquinas que recrea—, así que no hay nada a lo que volver ni se guarda historial. Un programa que quiera mantener algo a la vista debe escribirlo donde no vaya a quedar tapado por el desplazamiento, o usar la ventana normal.
:::

**textscreen** sola, sin argumentos, devuelve la ventana a la normal con desplazamiento, con todo lo escrito antes del cambio todavía dentro. La pantalla también se abandona cuando empieza un programa, de modo que un programa nunca puede dejarle al siguiente una ventana con la forma equivocada.

Todo lo que ya conoces sigue funcionando y significa lo mismo: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) y [Print](./print.md), y Copiar, Pegar e Imprimir de la barra de herramientas.

Hay dos cosas del manejo a mano de la pantalla que conviene saber:

- Arrastrar con el ratón selecciona texto para copiarlo, y **mantener pulsada Alt mientras se arrastra selecciona un rectángulo**, que es lo que se quiere para sacar un recuadro, o una columna, de un dibujo.
- **La tecla Tab llega al programa** en lugar de pasar a la ventana siguiente, así que un programa puede leerla con [Key](./key.md) y usarla para pasar de un campo a otro de un formulario dibujado con [Locate](./locate.md).

[TextChar](./textchar.md) lee un carácter de la pantalla.

### Ejemplo

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # el recuadro se cierra porque una columna es una columna
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " columns really are columns ";

    # incluso una familia proporcional cae en la cuadrícula
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "press a key to go back to the ordinary window";
    while key = 0
    end while

    textscreen

### Ejemplo: celdas cuadradas para un tablero

    # un tablero de puntos: con celdas cuadradas los huecos coinciden en las dos direcciones
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # el mismo tablero sin el indicador muestra la diferencia: las filas quedan mucho
    # más separadas que las columnas, porque una celda de texto mide una línea de alto

### Véase también

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
