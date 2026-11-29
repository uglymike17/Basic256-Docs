---
title: "Spritew"
sidebar_label: "Spritew"
---

## Spritew (Función)

### Formato

**spritew** ( *número_de_sprite* )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el ancho, en píxeles, de un sprite cargado tal como aparece en la pantalla.

Si el sprite se ha escalado o girado con [Spriteplace](./spriteplace.md) o [Spritemove](./spritemove.md), es el ancho del sprite transformado y no el de la imagen de la que se hizo. Un sprite de 40 píxeles de ancho mide 120 con una escala de 3 y 20 con una escala de 0.5.

Un sprite girado es tan ancho como el rectángulo vertical que lo rodea una vez girado, así que el mismo sprite de 40 píxeles mide unos 57 girado un octavo de vuelta, y otra vez 40 a media vuelta. Ese rectángulo es con el que trabaja [Spritecollide](./spritecollide.md), así que una comprobación como **if** x > [graphwidth](./graphwidth.md) - **spritew**(n) / 2 mantiene un sprite escalado o girado dentro de la zona de gráficos.

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|        |                                                          |
|--------|----------------------------------------------------------|
| 0.9.6n | Nuevo en esta versión                                    |
| 2.3    | Sigue la escala y el giro con los que se colocó el sprite |
