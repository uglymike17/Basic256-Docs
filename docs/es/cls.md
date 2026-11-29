---
title: "Cls"
sidebar_label: "Cls"
---

## Cls (Instrucción)

### Formato

**cls**

### Descripción

Borra la ventana de texto.

Los colores y la fuente se **conservan**, como ha hecho siempre una consola, así que un programa que haya usado [TextColor](./textcolor.md), [TextBackground](./textbackground.md) o [TextFont](./textfont.md) puede borrar la pantalla tantas veces como quiera sin tener que volver a indicar lo que quiere. Todos vuelven a su valor normal cuando empieza un programa, de modo que un programa nunca puede dejarle la ventana al siguiente en un estado en el que el texto sea invisible.

El cursor se queda en la esquina superior izquierda, así que el siguiente [Print](./print.md) empieza ahí. En una ventana fijada con [TextScreen](./textscreen.md), la pantalla se borra y el cursor vuelve a 0, 0 de la misma manera.

### Véase también

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)
