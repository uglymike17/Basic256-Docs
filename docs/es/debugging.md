---
title: "Depurar en el IDE"
sidebar_label: "Depurar en el IDE"
---

## Depurar en el IDE

Cuando un programa no hace lo que esperas, el depurador del IDE te deja verlo trabajar. Ejecuta el programa línea a línea, resalta la línea que se va a ejecutar a continuación y muestra cada variable en la ventana de inspección de variables a medida que cambia.

### El menú Ejecutar

| Orden | Tecla | Qué hace |
|-----------------------------------------|-------------|--------------------------------------------------------|
| Ejecutar | F5 | ejecuta el programa de forma normal |
| Depurar | Ctrl+F5 | inicia el programa en el depurador, parado antes de su primera línea |
| Paso | F11 | ejecuta una línea y se vuelve a parar |
| Ejecutar hasta | Ctrl+F11 | sigue hasta el siguiente punto de interrupción |
| Pausa | F6 | para un programa en marcha en la siguiente línea a la que llegue |
| Stop | Mayús+F5 | termina el programa |
| Quitar todos los puntos de interrupción | | quita todos los puntos de interrupción del programa |

Depurar, Paso, Ejecutar hasta, Pausa y Stop también están en la barra de herramientas principal.

### Puntos de interrupción

Haz clic en la franja gris junto al número de una línea para poner un punto de interrupción: aparece un punto rojo, y **Ejecutar hasta** se para justo antes de que se ejecute esa línea. Haz clic otra vez en el punto para quitarlo. Los puntos de interrupción se pueden poner antes de ejecutar y mientras el depurador está parado, pero no durante una ejecución normal.

### La ventana de inspección de variables

**Ver ▸ Ventana de inspección de variables** la muestra. Cada variable tiene una fila con tres columnas:

- **Nivel - Nombre**: el nivel 0 es el programa principal. Las variables de una [Function](./function.md) o una [Subroutine](./subroutine.md) tienen nivel 1, las de una función llamada desde ella nivel 2, y así sucesivamente; desaparecen cuando esta termina.
- **Ti**: **I** entero, **F** decimal, **S** cadena, **A** array, **M** map, **REF** una variable pasada con [Ref](./ref.md).
- **Valor**: un array muestra su tamaño, como [3] o [10,4], y un map cuántas claves tiene; haz clic en la flecha que hay delante para ver sus elementos.

Para que la ventana siga siendo rápida, un array o un map muestra sus primeros 1000 elementos, seguidos de una fila que dice cuántos más hay, y una cadena muestra sus primeros 1000 caracteres.

Durante una ejecución normal la ventana no se actualiza. La instrucción [VariableWatch](./variablewatch.md) muestra en ella una variable mientras el programa se ejecuta sin el depurador, algo útil en el bucle de un juego, donde ir paso a paso sería demasiado lento.

### Velocidad de depuración

**Editar ▸ Preferencias** tiene un control deslizante **Velocidad de depuración** en su pestaña **Usuario**. Decide cómo avanza **Ejecutar hasta** camino de un punto de interrupción. En cualquier posición menos en el extremo **Rápido**, resalta cada línea mientras se ejecuta y espera un poco tras cada una, para que puedas seguir el programa. En el extremo **Rápido**, **Ejecutar hasta** va a toda velocidad y la ventana de inspección de variables se pone al día cuando el programa se para. Es el ajuste que conviene cuando delante de un punto de interrupción hay mucho trabajo, como dibujar un fractal.

### Pausa

**Pausa** para un programa en marcha en la siguiente línea a la que llegue, tanto si se inició con **Ejecutar** como con **Depurar**. A partir de ahí es una ejecución en el depurador: la ventana de inspección de variables se llena con todas las variables y puedes avanzar paso a paso, poner puntos de interrupción, ejecutar hasta uno o parar. Es la forma más rápida de saber dónde se ha quedado atascado un programa en un bucle.

### Cuando el programa se para en un error

En una ejecución en el depurador, un error no termina el programa enseguida. El programa se para en la línea del error, que queda resaltada, y la barra de estado indica que se ha parado en un error, así que primero puedes mirar las variables que lo han provocado. Pulsa **Stop** para terminar la ejecución. Los errores que se capturan con [Try](./try.md) u [OnError](./onerror.md) se tratan como siempre, y una ejecución normal sigue terminando en un error.

### Un programa que oculta el editor

Un programa puede ocultar la ventana de edición con [EditVisible](./editvisible.md) 0. Siempre que el depurador se para, en un punto de interrupción, tras un paso, en una pausa o en un error, la ventana de edición vuelve a mostrarse con la línea en la que se ha parado a la vista.

### Archivos incluidos

El depurador recorre solo el programa principal. El código de un archivo traído con [Include](./include.md) se ejecuta sin pararse, también en sus puntos de interrupción, y una **Pausa** surte efecto cuando el programa vuelve al programa principal.

### Ejemplo

Este programa debería mostrar la media de cinco notas, 79.8, pero muestra 17.6:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Inícialo con **Depurar** y pulsa **Paso** unas cuantas veces mientras miras total en la ventana de inspección de variables. En cada vuelta del bucle, la línea 3 vuelve a poner total a 0, así que al final solo guarda la última nota, y 88 / 5 es 17.6. Si mueves total = 0 por encima del for, queda arreglado.

### Véase también

[Opciones de la línea de comandos](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Disponibilidad

La pausa, la parada en un error, Ejecutar hasta a toda velocidad y la vuelta del editor cuando se para el depurador forman parte del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256), y se añadieron en BASIC-256 2.4.
