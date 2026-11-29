---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (Instrucción)

### Formato

**spriteplace** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md)\
**spriteplace** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md) )\
**spriteplace** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md)\
**spriteplace** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md) )\
**spriteplace** *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md)\
**spriteplace** ( *número_de_sprite*, [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md) )

### Descripción

Coloca el centro de un sprite en un punto concreto de la pantalla (x,y). Como en [Imgload](./imgload.md), la posición del sprite se refiere a su centro y no a la esquina superior izquierda como en la mayoría de las demás instrucciones gráficas.\
\
Opcionalmente, el sprite puede girarse o escalarse indicando los parámetros opcionales [expresión_giro](./floatexpressions.md) y [expresión_escala](./floatexpressions.md). El ángulo de [expresión_giro](./floatexpressions.md) se mide en radianes.

### Ejemplo

Consulta [Spritedim](./spritedim.md)

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|          |                                        |
|----------|----------------------------------------|
| 0.9.6n   | Nuevo en esta versión                  |
| 0.9.9.15 | Se añadieron el giro y la escala       |
