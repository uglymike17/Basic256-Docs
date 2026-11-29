---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (Función)

### Formato

**clickb**\
**clickb** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve los botones del ratón con los que el usuario hizo clic por última vez (si fue sobre la ventana de gráficos). Devuelve 0 si no se ha registrado ningún clic.

| Valores devueltos       |       |
|-------------------------|-------|
| Constante               | Valor |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

### Ejemplo

    # borrar cualquier clic anterior
    clickclear
    # esperar a que el usuario haga clic
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # mostrar dónde hizo clic el usuario
    print "The user clicked at (" + clickx + "," + clicky + ")"

### Véase también

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### Historial

|            |                                     |
|------------|-------------------------------------|
| 0.9.4d     | Nuevo en esta versión               |
| 1.99.99.58 | Se añadieron las constantes con nombre |
