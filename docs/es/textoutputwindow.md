---
title: "La ventana de texto"
sidebar_label: "La ventana de texto"
---

## La ventana de texto

La ventana de texto es el panel en el que escribe [Print](./print.md) y en el que [Input](./input.md) hace sus preguntas. Durante la mayor parte de la vida del lenguaje, un programa solo podía hacer dos cosas con ella: escribir al final y vaciarla con [Cls](./cls.md). La versión 2.3 le da al programa todo lo demás: dónde cae el texto en el panel, de qué color es, con qué fuente se escribe y, si el programa lo pide, una pantalla de caracteres fija como aquellas en las que escribían los ordenadores domésticos de los ochenta.

Ocho palabras nuevas lo hacen todo:

| Palabra | Tipo | Qué hace |
|---------------------------------------|-----------|------------------------------------------------------------|
| [Locate](./locate.md) | instrucción | pone el cursor en una columna y una fila |
| [TextCol](./textcol.md) | función | la columna en la que escribirá el siguiente print |
| [TextRow](./textrow.md) | función | la fila en la que escribirá el siguiente print |
| [TextColor](./textcolor.md) | instrucción | el color de los caracteres y de la franja que hay detrás |
| [TextBackground](./textbackground.md) | instrucción | el color de toda la ventana |
| [TextFont](./textfont.md) | instrucción | la familia, el tamaño, el grosor y la inclinación |
| [TextScreen](./textscreen.md) | instrucción | convierte la ventana en una pantalla de caracteres fija |
| [TextChar](./textchar.md) | función | lee un carácter de esa pantalla |

### Dónde va el siguiente carácter

[Locate](./locate.md) mueve el cursor de texto, para que el siguiente [Print](./print.md) ponga sus caracteres donde tú digas y no al final de lo que ya hay. Las columnas y las filas se cuentan **desde cero**, en la misma dirección que en la ventana de gráficos: primero a lo ancho y luego hacia abajo, con 0, 0 en la esquina superior izquierda.

Lo que se escribe después de un **locate** *sustituye* a los caracteres sobre los que cae en lugar de empujarlos, y eso es lo que permite a un programa reescribir un mismo sitio una y otra vez —una puntuación, un reloj, un contador— sin volver a dibujar nada de alrededor:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Las filas y columnas que todavía no existen se rellenan con espacios, así que **locate** siempre llega a donde se le pide, incluso en una ventana vacía. Un [Print](./print.md) normal no se ve afectado: deja el cursor al final del texto, donde no hay nada que sustituir.

[TextCol](./textcol.md) y [TextRow](./textrow.md) leen la posición, lo que permite a un programa anotar un sitio, escribir en otro lugar y volver:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

Las dos indican dónde va a escribir el *programa*, y no dónde hayas hecho clic con el ratón, así que `locate textcol, textrow` es una instrucción que no hace nada. Hay un detalle que conviene saber: todos los argumentos de un [Print](./print.md) se calculan antes de que nada llegue a la ventana, así que **textcol** leída dentro de un [Print](./print.md) indica la posición que había *antes* de que empezara ese print, no la que va cambiando a lo largo de la línea. Léela en la línea siguiente si quieres saber dónde terminó una línea.

### Color

[TextColor](./textcolor.md) establece el color con el que escribe [Print](./print.md). Con dos colores, el segundo se pinta **detrás de los caracteres**, en una franja solo tan ancha como el propio texto; con uno, se borra cualquier franja fijada antes. [TextBackground](./textbackground.md) colorea en cambio **toda la ventana**, incluidas las filas en las que no se ha escrito nada, y el cursor de texto sigue el color del texto para que se siga viendo sobre un fondo oscuro. Es la pareja que recrea el aspecto de una consola antigua:

    textcolor "white", "darkblue"     # una franja azul solo detrás de los caracteres
    textbackground "darkblue"         # toda la ventana es azul

Los colores se indican exactamente igual que en la instrucción gráfica [Color](./color.md): una constante de color, un valor ARGB entero, la función [Rgb](./rgb.md), un nombre de color SVG en una cadena o una cadena de dígitos hexadecimales que empieza por "\#". Así, `textcolor "yellow", "blue"` se entiende tal como suena. El texto que ya está en la pantalla conserva el color con el que se escribió: estas instrucciones se aplican a lo que se escribe después, no a lo que ya hay.

Cualquiera de las dos instrucciones escrita sola, sin ningún color, devuelve esa parte de la ventana al tema.

### Borrar

[Cls](./cls.md) borra el texto y **conserva** los colores y la fuente, como ha hecho siempre una consola, así que un programa puede borrar la pantalla tantas veces como quiera sin tener que volver a indicar lo que quiere. El cursor se queda en la esquina superior izquierda.

Todo —colores, fuente y forma de la pantalla— vuelve a la normalidad cuando empieza un programa, de modo que un programa nunca puede dejarle la ventana al siguiente en un estado en el que el texto sea invisible o la forma sea incorrecta.

### La fuente

[TextFont](./textfont.md) recibe los mismos argumentos que la instrucción gráfica [Font](./font.md): un nombre de familia, un tamaño en puntos, un grosor de 1 a 100 (fina es unos 25, normal 50, negrita 75) y un indicador de cursiva. Los argumentos que se omiten conservan sus valores normales, y `textfont ""` vuelve a la fuente elegida en las Preferencias.

:::warning
**textfont "monospace" no funciona en Windows.** Allí no se resuelven los nombres de familia genéricos y se devuelve en su lugar una fuente *proporcional*, así que `iiii` y `MMMM` salen con anchos distintos y nada queda alineado. Pide una familia real por su nombre: **"Courier New"** está en Windows y en macOS, y en Linux se asigna a una fuente de ancho fijo.
:::

La fuente importa más de lo que parece, porque en la ventana normal una columna es un *carácter* y no una distancia fija a lo ancho de la ventana. Un recuadro dibujado con [Locate](./locate.md), o columnas de cifras alineadas con él, solo salen rectos con una fuente de ancho fijo. La pantalla fija elimina el problema por completo.

### Una auténtica pantalla de caracteres

[TextScreen](./textscreen.md) convierte la ventana en una pantalla fija del tamaño pedido, primero las columnas y luego las filas:

    textscreen 40, 25

En una pantalla fija **una columna es de verdad una columna**. Los caracteres se colocan en una cuadrícula y no según el ancho de las letras, así que un recuadro dibujado con `+`, `-` y `|` se cierra bien, y las columnas de cifras quedan alineadas unas debajo de otras, sea cual sea la fuente. La pantalla se ajusta a la ventana y se centra en ella, así que las letras crecen y menguan al cambiar el tamaño de la ventana y el programa no tiene que preocuparse de lo grande que sea, mientras que las celdas conservan la forma que les da la fuente por mucho que se estire la ventana; un tercer argumento, `textscreen 8, 8, true`, hace en cambio que las celdas sean cuadradas, que es lo que necesita un tablero o un dibujo hecho con caracteres. [TextFont](./textfont.md) sigue eligiendo la familia, el grosor y la inclinación, pero el tamaño que recibe se ignora, porque solo cabe uno.

Escribir más allá de la última columna continúa al principio de la fila siguiente, y escribir más allá de la última fila desplaza la pantalla una línea hacia arriba. Un carácter que simplemente llena la última casilla de la última fila no la desplaza por sí solo: la pantalla se mueve cuando llega el carácter siguiente.

:::warning
**Lo que sale por arriba se pierde.** Una pantalla es una pantalla y no un rollo —exactamente como en las máquinas que recrea—, así que no hay nada a lo que volver ni se guarda historial. Un programa que quiera mantener algo a la vista debe escribirlo donde no vaya a quedar tapado por el desplazamiento, o usar la ventana normal.
:::

Todo lo demás significa lo mismo en una pantalla fija que en la ventana normal: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) y [Print](./print.md), y Copiar, Pegar e Imprimir de la barra de herramientas. Hay dos cosas del manejo a mano de la pantalla que conviene saber. **Mantener pulsada Alt mientras se arrastra** selecciona un rectángulo y no una tira de texto, que es lo que se quiere para sacar un recuadro, o una columna, de un dibujo. Y **la tecla Tab llega al programa** en lugar de pasar a la ventana siguiente, así que un programa puede leerla con [Key](./key.md) y usarla para pasar de un campo a otro de un formulario dibujado con [Locate](./locate.md).

[TextChar](./textchar.md) lee un solo carácter de la pantalla —`textchar(columna, fila)`, contadas desde cero como todo lo demás aquí—. Es la misma idea que `SCREEN$` en el ZX Spectrum, o que leer la memoria de pantalla en un Commodore 64, y así es como un juego averigua qué hay en la casilla a la que va a moverse. Una casilla en la que no se ha escrito nada contiene un espacio. Se devuelve una cadena vacía cuando no hay nada que leer: fuera del borde de la pantalla, en la ventana normal con desplazamiento, que no tiene casillas que leer, o con `--silent`, que no tiene ninguna ventana. Indica la pantalla tal como está *ahora*, así que después de un desplazamiento devuelve lo que ha pasado a esa casilla y no lo que se escribió allí al principio.

**textscreen** escrita sola devuelve la ventana a la normal con desplazamiento, con todo lo escrito antes del cambio todavía dentro.

### Cuál de las dos usar

La ventana normal va bien para la salida que crece: transcripciones, listas, respuestas, cualquier cosa por la que el lector quiera desplazarse hacia atrás. La pantalla fija va bien para todo lo que está *maquetado*: formularios, tableros, paneles, juegos, tablas de cifras, donde una columna tiene que ser una columna y el programa prefiere sobrescribir una casilla a añadir una línea.

### Ejemplo

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "BASIC-256 TERMINAL 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " columns really are columns ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "the square at 5,4 holds [" + textchar(5,4) + "]";
    locate 2, 10
    print "press a key for the ordinary window";
    while key = 0
    end while

    textscreen

### Véase también

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Disponibilidad

Las instrucciones de la ventana de texto forman parte del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256), y se añadieron en BASIC-256 2.3.
