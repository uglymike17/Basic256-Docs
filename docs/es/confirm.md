---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Función)

### Formato

**confirm** ( [mensaje](./expressions.md) )\
**confirm** ( [mensaje](./expressions.md), [expresión_booleana](./booleanexpressions.md))

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Esta función muestra un cuadro de mensaje con los botones “Sí” y “No”. Devuelve verdadero cuando el usuario elige “Sí” y falso cuando elige “No”. Puedes elegir el botón por defecto poniendo un segundo argumento a verdadero o falso.

### Ejemplo

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

dibuja\
![Confirm](@site/static/img/wiki/confirm.png)

### Véase también

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.42 | Nuevo en esta versión  |
