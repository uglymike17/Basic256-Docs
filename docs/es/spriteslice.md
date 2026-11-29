---
title: "Spriteslice"
sidebar_label: "Spriteslice"
---

## Spriteslice (Instrucción)

### Formato

**spriteslice** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md)\
**spriteslice** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [ancho](./numericexpressions.md), [alto](./numericexpressions.md) )

### Descripción

Copia la zona rectangular de la pantalla cuya esquina superior izquierda está en [posición_x](./numericexpressions.md) y [posición_y](./numericexpressions.md), con el [alto](./numericexpressions.md) y el [ancho](./numericexpressions.md) indicados, y crea con ella un sprite. El sprite estará activo y podrá moverse, pero no se verá hasta que se ejecute la instrucción Spriteshow. Se recomienda ejecutar la instrucción [Clg](./clg.md) antes de dibujar y recortar el sprite. Todos los píxeles sin pintar serán transparentes cuando el sprite se dibuje en la pantalla. También se pueden crear píxeles transparentes dibujando con el color CLEAR.

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6o | Nuevo en esta versión  |
