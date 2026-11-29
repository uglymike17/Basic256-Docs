---
title: "Kit de interfaz gráfica"
sidebar_label: "Kit de interfaz gráfica"
---

## Kit de interfaz gráfica

`toolkit.kbs` es un [módulo](./modules.md) que viene con BASIC-256. Dibuja en la ventana de gráficos elementos de interfaz de estilo clásico —botones, casillas de verificación, botones de opción, deslizadores, cuadros de número, pestañas, marcos de grupo, zonas de dibujo y campos de texto de una línea—, para que un programa pueda ofrecer un panel de control conocido en lugar de pedir al usuario que escriba números en [Input](./input.md).

Se incorpora a un programa con una sola línea:

    include "toolkit.kbs"

Todas las rutinas que añade empiezan por `tk_`, así que el vocabulario del kit nunca choca con el del lenguaje, con el de tu programa ni con el de otro módulo (consulta [por qué cada nombre lleva un prefijo](./modules.md#why-every-name-has-a-prefix)). Como es un módulo y no forma parte del lenguaje, estos nombres solo existen en los programas que incluyen el archivo. `call tk_help()` muestra un resumen de todas las rutinas en la ventana de texto.

### Cómo funciona: dibujar y luego comprobar

El kit **no recuerda nada**. No tiene variables globales ni una lista de los elementos que hay en la pantalla: cada rutina dibuja un elemento en el lugar que le indicas, en el estado que le indicas, y termina. Tu programa guarda los valores —si una casilla está marcada, dónde está un deslizador, qué contiene un campo de texto— en sus propias variables, y vuelve a dibujar un elemento cada vez que cambia su valor.

Por eso casi todos los elementos vienen en pareja:

- una **subrutina de dibujo**, que se llama con `call` y pinta el elemento: `tk_button`, `tk_checkbox`, `tk_slider`, …
- una **función de comprobación**, que recibe la misma posición y un punto del ratón y dice si ese punto está sobre el elemento: `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Un programa con el kit es entonces un bucle que espera un clic con [ClickB](./clickb.md), pregunta a cada elemento por turno si el clic ([ClickX](./clickx.md), [ClickY](./clicky.md)) ha caído sobre él, actualiza la variable correspondiente y vuelve a dibujar ese elemento. Como la función de comprobación recibe los mismos argumentos que la rutina de dibujo, conviene guardar la posición de cada elemento en variables en lugar de repetir los números.

### Los elementos de un vistazo

| Dibujar | Comprobar | Elemento |
|------|----------|---------|
| `tk_button(x, y, w, h, caption$, state)` | `tk_buttonhit(x, y, w, h, px, py)` | botón |
| `tk_checkbox(x, y, caption$, state)` | `tk_checkhit(x, y, caption$, px, py)` | casilla de verificación con etiqueta |
| `tk_radio(x, y, caption$, state)` | `tk_radiohit(x, y, caption$, px, py)` | botón de opción con etiqueta |
| `tk_slider(x, y, len, orient, value, maxval, bg)` | `tk_sliderhit(x, y, len, orient, px, py)` | deslizador |
| `tk_spinner(x, y, w, h, caption$, state)` | `tk_spinhit(x, y, w, h, px, py)` | cuadro de número con flechas arriba/abajo |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)` | `tk_tabhit(x, y, w, h, captions$, px, py)` | tira de pestañas y página |
| `tk_textfield(x, y, w, h, text$, caret, state)` | `tk_texthit(x, y, w, h, px, py)` | campo de texto de una línea |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | zona hundida (o cuadrícula de zonas) para dibujar |
| `tk_grouper(x, y, w, h, caption$)` | — | marco de grupo o línea separadora |

Todas las rutinas de dibujo son subrutinas y se llaman con `call`; las comprobaciones son funciones. Cada rutina llama ella misma a [Refresh](./refresh.md), así que el kit funciona con [FastGraphics](./fastgraphics.md) activado, que es lo habitual, porque evita el parpadeo de la pantalla al redibujar los elementos.

### Botones

`call tk_button(x, y, w, h, caption$, state)` dibuja un botón con su esquina superior izquierda en (*x*, *y*). El texto se centra, con la fuente más grande, hasta 12 puntos, que quepa.

| state | Botón |
|-------|--------|
| 0 | levantado (normal) |
| 1 | hundido (pulsado) |
| 2 | animación de clic: hundido, una pausa breve y levantado otra vez |
| 3 | desactivado: levantado, con el texto gris en relieve |

El estado 2 es el que hay que usar cuando se ha hecho clic en un botón: da al usuario la sensación de pulsar y soltar con una sola llamada. `tk_buttonhit(x, y, w, h, px, py)` es verdadero cuando (*px*, *py*) está sobre el botón.

### Casillas de verificación y botones de opción

`call tk_checkbox(x, y, caption$, state)` dibuja una casilla de 13 × 13 en (*x*, *y*) con su etiqueta a la derecha; `call tk_radio(x, y, caption$, state)` dibuja un círculo de 12 × 12 de la misma manera. Los dos usan los mismos estados:

| state | Casilla de verificación | Botón de opción |
|-------|----------|--------------|
| 0 | sin marcar | no seleccionado |
| 1 | marcada | seleccionado |
| 2 | desactivada, sin marcar | desactivado, no seleccionado |
| 3 | desactivada, marcada | desactivado, seleccionado |

`tk_checkhit` y `tk_radiohit` son verdaderas cuando el punto está sobre la casilla **o sobre su etiqueta**, como en la mayoría de los programas de escritorio, así que el usuario no tiene que apuntar al cuadradito.

El kit no agrupa los botones de opción por ti: un grupo de botones de opción es un bucle de tu programa. Guarda los textos en un array y el índice del seleccionado en una variable; cuando un clic cae en otro botón, vuelve a dibujar el anterior con estado 0 y el nuevo con estado 1. El [ejemplo](#example) de abajo hace exactamente eso.

### Deslizadores

`call tk_slider(x, y, len, orient, value, maxval, bg)` dibuja una guía hundida con un mando levantado en la posición de *value*.

| Argumento | Significado |
|----------|---------|
| *x*, *y* | principio de la guía, sobre su línea central: el extremo izquierdo de un deslizador horizontal, el de arriba de uno vertical |
| *len* | longitud de la guía en píxeles |
| *orient* | 1 = horizontal (0 a la izquierda), 0 = vertical (0 arriba) |
| *value* | valor actual, de 0 a *maxval* (los valores fuera de ese intervalo se ajustan a él) |
| *maxval* | valor máximo; *len* = *maxval* + 1 da un píxel por paso |
| *bg* | color de fondo, que se usa para borrar el mando anterior |

El deslizador ocupa 21 píxeles a lo ancho de la guía y *len* + 10 a lo largo. `tk_sliderhit(x, y, len, orient, px, py)` es verdadera en cualquier punto de esa zona, y `tk_sliderval(x, y, len, orient, maxval, px, py)` convierte una posición del ratón en un valor. Para un deslizador que siga al ratón mientras se arrastra, comprueba [MouseB](./mouseb.md), [MouseX](./mousex.md) y [MouseY](./mousey.md) en lugar de las funciones de clic.

### Cuadros de número

`call tk_spinner(x, y, w, h, caption$, state)` dibuja un campo hundido con botones de flecha arriba y abajo dentro de su borde derecho. El campo muestra *caption$*, que formateas tú, así que la misma rutina sirve para números, meses, nombres o cualquier otra cosa que se recorra paso a paso.

| state | Cuadro de número |
|-------|----------|
| 0 | normal |
| 1 | botón de arriba pulsado |
| 2 | botón de abajo pulsado |
| 3 | desactivado |

`tk_spinhit(x, y, w, h, px, py)` devuelve 1 en el botón de arriba, -1 en el de abajo y 0 en cualquier otro sitio: el propio sentido del paso, así que `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` es todo el cálculo que hace falta.

### Pestañas

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` dibuja una fila de pestañas de *w* de ancho y *h* de alto en (*x*, *y*). Los textos se dan en una sola cadena separados por `|`, como `"General|Colours|Advanced"`, y las pestañas se reparten el ancho por igual. *active* es el índice de la pestaña seleccionada, contando desde 0. Cuando *pageh* es mayor que 0, se dibuja debajo de las pestañas una página levantada de *pageh* de alto, que además borra lo que mostraba la página anterior; con 0 solo se dibuja la tira de pestañas.

`tk_tabhit(x, y, w, h, captions$, px, py)` devuelve el índice de la pestaña que hay bajo el punto, o -1. En una pestaña nueva, vuelve a dibujar con el nuevo *active* y luego dibuja el contenido de esa página.

### Campos de texto

`call tk_textfield(x, y, w, h, text$, caret, state)` dibuja un campo de texto de una línea que muestra *text$*. *caret* es la posición del cursor como índice de carácter, de 0 (antes del primer carácter) a la longitud del texto.

| state | Campo de texto |
|-------|------------|
| 0 | sin foco, sin cursor |
| 1 | con foco, cursor visible |
| 2 | con foco, cursor oculto: alterna 1 y 2 para que el cursor parpadee |
| 3 | desactivado |

Un texto más ancho que el campo se desplaza para que el cursor quede a la vista. La edición la hacen cuatro funciones, a las que tu programa da el ratón y los códigos de tecla de [Key](./key.md):

| Función | Devuelve |
|----------|---------|
| `tk_texthit(x, y, w, h, px, py)` | verdadero cuando el punto está dentro del campo: dale el foco |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | el índice del cursor más cercano a la posición x del ratón *px*, para colocar el cursor con un clic |
| `tk_textedit$(text$, caret, k)` | el texto después de aplicar el código de tecla *k* |
| `tk_textcaret(text$, caret, k)` | la posición del cursor después de aplicar el código de tecla *k* |

Manejan los caracteres imprimibles (Mayúsculas da mayúsculas), Retroceso, Supr, Izquierda, Derecha, Inicio y Fin. Llama a `tk_textcaret` **antes** de guardar el resultado de `tk_textedit$`: las dos tienen que ver el texto tal como estaba antes de la tecla.

### Zonas de dibujo y marcos de grupo

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` dibuja una zona hundida rellena de *fillcol* para que tu programa dibuje en ella: un lienzo, una vista previa, un tablero de juego. (*x*, *y*) y *w* × *h* son el **interior**, la parte en la que dibujas; el borde hundido de 2 píxeles se añade por fuera. Con *nx* y *ny* mayores que 1 dibuja una cuadrícula de zonas así, separadas *gapx* y *gapy* píxeles, y `tk_drawhit` devuelve el índice (fila × *nx* + columna, contando desde 0) de la zona que hay bajo un punto, o -1. Volver a llamarla borra la zona.

`call tk_grouper(x, y, w, h, caption$)` dibuja un marco grabado con un texto en su borde superior, para agrupar elementos relacionados. Con *h* = 0 dibuja en su lugar una línea separadora horizontal de *w* de largo, y con *w* = 0 una vertical. Pasa `""` para no poner texto. Un marco de grupo es solo decoración y no tiene función de comprobación.

### Ejemplo {#example}

Un pequeño panel de control: una casilla de verificación, un deslizador, un grupo de tres botones de opción y un botón, que manejan todos un círculo dentro de una zona de dibujo.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # el programa guarda todos los valores -- el kit solo dibuja y comprueba
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return

dibuja\
![Kit de interfaz gráfica](@site/static/img/wiki/toolkit.png)

Todo lo que muestra el panel vive en cuatro variables —`csize`, `filled`, `picked` y los textos constantes—, y el único trabajo del bucle es cambiar una de ellas cuando un clic cae sobre su elemento, y luego volver a dibujar ese elemento y la imagen. `i = picked` pasa 1 para el botón de opción seleccionado y 0 para los demás, ya que una comparación es en sí misma un número. Los clics se leen con [ClickB](./clickb.md) y se borran con [ClickClear](./clickclear.md), mientras que el deslizador usa [MouseB](./mouseb.md) para seguir al ratón todo el tiempo que se mantenga pulsado el botón.

La carpeta `Examples/GUI-Demo` tiene un pequeño programa para cada elemento, incluido un campo de texto con un cursor que parpadea y una página con pestañas, y `Examples/Demo/tk_gui_demo.kbs` los reúne todos en una ventana con pestañas. Los dos están también en la lista Archivo/Abrir ejemplo de la versión para el navegador.

### Notas

El kit cambia el [Color](./color.md) y la [Font](./font.md) actuales al dibujar, y `tk_checkhit`, `tk_radiohit` y `tk_textcaretat` también cambian la fuente, porque miden texto. Vuelve a fijar tu propio color y tu propia fuente antes de dibujar algo tuyo después de una llamada al kit, como hace el ejemplo antes de su etiqueta "Size" y de su círculo.

Los elementos se dibujan en el gris claro de los programas de escritorio clásicos, `rgb(192,192,192)`; borra la ventana con ese color usando [Clg](./clg.md) para que queden sobre un fondo a juego. Los textos usan la fuente Tahoma.

`tk_outline(x1, y1, x2, y2)` es una rutina auxiliar que usa `tk_grouper` y que dibuja un rectángulo sin relleno de un píxel entre dos esquinas; un programa también puede usarla.

### Véase también

[Módulos](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Disponibilidad

La biblioteca de módulos incluida forma parte del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256). `toolkit.kbs` se añadió en BASIC-256 2.3.1.
