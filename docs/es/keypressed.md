---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Función)

### Formato

**keypressed** ( [expresión](./expressions.md) )

devuelve [expresión_booleana](./booleanexpressions.md) o [expresión_entera](./integerexpressions.md)

### Descripción

La función KeyPressed devuelve verdadero o falso según si una tecla está pulsada en ese momento, o devuelve el número de teclas que se están pulsando. A diferencia de la función [key](./key.md), que vacía el búfer del teclado, KeyPressed no lo hace. Esto permite crear juegos y otros usos del teclado que responden mucho mejor.

Consulta la función [key](./key.md) para ver una lista de códigos de teclas habituales, o [aquí](https://doc.qt.io/qt-6/qt.html#Key-enum) para la lista completa.

### Ejemplo

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "use arrows to move the ball, space to exit"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # mantener x e y dentro de 0-300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # dibujar la bola
       clg
       circle x,y,10
       refresh
    end while

### Véase también

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historial

|            |                        |
|------------|------------------------|
| 1.99.99.26 | Nuevo en esta versión  |
