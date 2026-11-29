---
title: "Sintaxis de los programas"
sidebar_label: "Sintaxis de los programas"
---

## Sintaxis de los programas

Un programa BASIC256 es una lista de instrucciones, normalmente una por línea, que se ejecutan de arriba abajo hasta que el programa llega a [end](./end.md) o pasa de la última línea. Las líneas en blanco están permitidas y se ignoran.

Esta página trata de la puntuación y de las reglas de las líneas del lenguaje y, lo más útil si ya conoces otro BASIC, de los pocos sitios en los que BASIC256 hace las cosas de otra manera. Los comentarios, los [maps](#maps-associative-arrays) y el [color](#color-pen-and-brush) son los que más pueden sorprenderte. Cuando un tema tiene su propia página de referencia, hay un enlace a ella.

## Comentarios

Un comentario es texto que el intérprete ignora. Empieza con `#` o con [rem](./rem.md) y llega hasta el final de la línea.

    # toda esta línea es un comentario
    rem y esta también
    print "hello"      # un comentario puede ir después de una instrucción
    print "world"      : rem  ...o después de ":" así

Hay dos cosas que despistan a quienes vienen de otros dialectos de BASIC:

- **El apóstrofo `'` *no* es un comentario.** En BASIC256 es una segunda forma de escribir una cadena, así que `'abc'` es exactamente el mismo valor que `"abc"`. Si escribes `x = 5  ' set x` esperando un comentario, el texto del estilo `' set x '` se analiza como una cadena y no se ignora. Usa `#` en su lugar.
- **`//` tampoco es un comentario.** BASIC256 solo reconoce `#` y `rem`.

## Instrucciones, líneas e instrucciones compuestas

Normalmente cada instrucción va en su propia línea. Sin embargo, puedes poner varias instrucciones en una línea separándolas con `:` (dos puntos). Esto se llama *instrucción compuesta*.

    total = 0 : for t = 1 to 10 : total = total + t : next t : print total

`?` es una abreviatura de [print](./print.md), práctica en las líneas compuestas y en las pruebas rápidas:

    ? "x is " ; x        # igual que: print "x is " ; x

Ten cuidado al mezclar un [if](./if.md) de una línea en una línea compuesta. La forma de una línea `if condición then instrucción` toma el resto de la línea como la parte *then*, así que instrucciones que querías ejecutar siempre después de un `:` pueden acabar dentro del `if`. Si tienes dudas, usa la forma de bloque en líneas separadas:

    if score > 100 then
        print "you win"
    end if

## Etiquetas

Una línea puede empezar con una *etiqueta*: un nombre seguido inmediatamente (sin espacio) de dos puntos. Las etiquetas son el destino de [goto](./goto.md), [gosub](./gosub.md) y [onerror](./onerror.md). A diferencia de los BASIC clásicos, BASIC256 **no tiene números de línea**: pones nombre a los sitios a los que quieres saltar. Los nombres de las etiquetas distinguen mayúsculas de minúsculas.

    print "before"
    gosub display
    print "after"
    end

    display:  print "in the subroutine"
    return

## Maps (arrays asociativos) {#maps-associative-arrays}

Esta es la diferencia que más puede pillar desprevenidos a los programadores que llegan de otros lenguajes. En muchos lenguajes `map` significa "aplicar una función a cada elemento de una lista". En BASIC256, [map](./map.md) es una **instrucción que declara un array asociativo**: un diccionario o tabla hash cuyos elementos se buscan por una clave de tipo *cadena* en lugar de por un índice numérico.

Declara la variable con `map` y luego asigna y lee elementos con un subíndice de cadena:

    map ages
    ages["alice"] = 30
    ages["bob"]   = 42

    print ages["alice"]        # 30
    print length(ages)         # número de claves -> 2

Recórrelo con [for each](./foreach.md). La variable del bucle recibe cada **clave**, y las claves se recorren en orden:

    for each name in ages
        print name + " is " + ages[name]
    next name

Una clave que nunca se ha asignado está *sin asignar*; compruébalo con [assigned](./assigned.md) o [typeof](./typeof.md), y quita una clave con `unassign`:

    if assigned(ages["carol"]) then print ages["carol"]
    unassign ages["bob"]

No confundas los dos tipos de colección: un array normal creado con [dim](./dim.md) se indexa con enteros que empiezan en 0, mientras que un `map` se indexa con cadenas. (Los dos aceptan `[?]` para preguntar su tamaño; consulta [más abajo](#other-differences-at-a-glance).)

## Color (lápiz y pincel) {#color-pen-and-brush}

La instrucción [color](./color.md) de BASIC256 es más completa que el `COLOR primer_plano, fondo` en modo texto de los BASIC antiguos, que elegía de una paleta pequeña y fija. Aquí `color` establece el **lápiz** gráfico (el contorno de las figuras y el color de puntos y líneas) y el **pincel** (el relleno de las figuras cerradas) con toda la gama ARGB de 32 bits.

- **Un valor establece los dos**, el lápiz y el pincel, a ese color.
- **Dos valores los establecen por separado**: `color lápiz, pincel`.

Un color puede indicarse de seis maneras:

1. una constante integrada como `RED`, `DARKBLUE`, `WHITE` o `CLEAR`, escrita tal cual (sin comillas);
2. un valor ARGB entero, en el que el valor empaquetado es `((a * 256 + r) * 256 + g) * 256 + b` y cada componente va de 0 a 255 (`a` = 0 transparente … 255 opaco);
3. la función [rgb](./rgb.md) con 3 o 4 números, por ejemplo `rgb(255, 160, 160)`;
4. la función [hsv](./hsv.md) con 3 o 4 números —el tono de 0 a 360, y luego la saturación, el valor y el alfa opcional como porcentajes de 0 a 100—, por ejemplo `hsv(30, 80, 100)`;
5. una cadena con un nombre de color SVG, como `"firebrick"` o `"papayawhip"`;
6. una cadena hexadecimal, `"#rrggbb"` o `"#aarrggbb"`, por ejemplo `"#fab856"`.

**Las constantes van sin comillas; los nombres SVG son cadenas.** Solo las
constantes integradas del punto 1 se escriben como palabras sueltas. Un nombre de
color SVG es una *cadena* y debe ir entre comillas dobles:

    color red            # constante integrada -- sin comillas
    color "firebrick"    # nombre de color SVG -- con comillas

Olvidar las comillas no es un error de sintaxis, y por eso el fallo es fácil de
pasar por alto: `color firebrick` lee `firebrick` como el nombre de una *variable* y
no como un color, así que el programa sigue sin poner el color que querías.

    clg
    color rgb(128, 128, 128)
    rect 0, 0, graphwidth, graphheight

    penwidth 5
    color green, red             # contorno verde, relleno rojo
    circle 100, 100, 50

    color "firebrick", "#fab856" # nombre SVG + cadena hexadecimal
    rect 150, 150, 100, 100

    color hsv(200, 60, 90)       # tono 200 de la rueda: un azul cielo
    circle 70, 230, 40

    color "papayawhip", "clear"  # pincel CLEAR -> sin relleno
    rect 175, 175, 100, 100

`CLEAR` es especial: un pincel `CLEAR` dibuja una figura sin relleno, y poner **los dos**, lápiz y pincel, a `CLEAR` borra los píxeles y los deja transparentes, algo útil al crear sprites. Usa [getcolor](./getcolor.md) y [getbrushcolor](./getbrushcolor.md) para leer los valores actuales.

**Forma obsoleta.** La antigua instrucción de tres números `color r, g, b` está obsoleta y da un aviso del compilador. Escribe `color rgb(r, g, b)` en su lugar.

## Otras diferencias de un vistazo {#other-differences-at-a-glance}

Para quien viene de otro BASIC, los demás puntos que conviene saber:

- **No hay números de línea.** El control del flujo usa etiquetas con [goto](./goto.md)/[gosub](./gosub.md), e instrucciones estructuradas como [for](./for.md) e [if](./if.md).
- **Las variables de cadena terminan en `$`** (`name$`), y los nombres de variable **distinguen mayúsculas de minúsculas**.
- **Las cadenas literales** pueden escribirse con comillas dobles *o* simples: `"texto"` y `'texto'` son lo mismo.
- **Los enteros literales** pueden escribirse en binario (`0b1110`), octal (`0o177`) o hexadecimal (`0xff`), además de en decimal.
- **`?` significa `print`**, y **`array[?]`** da el número de elementos de un array o de un map, con `array[?,]` para el número de filas y `array[,?]` para el número de columnas de un array de dos dimensiones.

## Véase también

[Rem](./rem.md), [Print](./print.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Map](./map.md), [Dim](./dim.md), [Color](./color.md), [Rgb](./rgb.md), [Hsv](./hsv.md), [Variables](./variables.md)
