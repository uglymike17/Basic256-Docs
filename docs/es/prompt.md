---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Función)

### Formato

**prompt** ( [mensaje](./expressions.md) )\
**prompt** ( [mensaje](./expressions.md) , *expresión_por_defecto*)

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Esta función muestra un cuadro de mensaje con una casilla de entrada y devuelve como cadena lo que el usuario haya escrito en ella. Puedes fijar el valor por defecto con un segundo argumento de tipo cadena.

### Ejemplo

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

dibuja\
![Prompt](@site/static/img/wiki/prompt.png)

### Véase también

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historial

|          |                                 |
|----------|---------------------------------|
| 0.9.9.42 | se añadió la instrucción        |
