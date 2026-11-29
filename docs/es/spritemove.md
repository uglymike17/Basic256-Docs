---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (Instrucción)

### Formato

**spritemove** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md)\
**spritemove** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md) )\
**spritemove** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md)\
**spritemove** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md) )\
**spritemove** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md)\
**spritemove** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md) )

### Descripción

Mueve un sprite desde su posición actual el número de píxeles indicado. El sprite no se detiene en el borde de la pantalla: puede salir de ella en parte o del todo, así que un programa que quiera mantenerlo visible debe comprobar él mismo [Spritex](./spritex.md) y [Spritey](./spritey.md). Opcionalmente, el sprite puede girarse o escalarse indicando los parámetros opcionales [expresión_giro](./floatexpressions.md) y [expresión_escala](./floatexpressions.md). El ángulo de [expresión_giro](./floatexpressions.md) se mide en radianes. El giro y la escala son relativos al estado anterior del sprite.

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|          |                                        |
|----------|----------------------------------------|
| 0.9.6n   | Nuevo en esta versión                  |
| 0.9.9.15 | Se añadieron el giro y la escala       |
