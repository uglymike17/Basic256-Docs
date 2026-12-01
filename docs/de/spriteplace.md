---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (Anweisung)

### Format

**spriteplace** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md)\
**spriteplace** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md) )\
**spriteplace** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md)\
**spriteplace** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md) )\
**spriteplace** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md)\
**spriteplace** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md) )

### Beschreibung

Setzt den Mittelpunkt eines Sprites an eine bestimmte Stelle des Bildschirms (x,y). Wie bei [Imgload](./imgload.md) bezieht sich die Position eines Sprites auf seinen Mittelpunkt und nicht, wie bei den meisten anderen Grafikanweisungen, auf die linke obere Ecke.\
\
Optional kann das Sprite mit den Parametern [Drehungs_Ausdruck](./floatexpressions.md) und [Skalierungs_Ausdruck](./floatexpressions.md) gedreht oder skaliert werden. Der [Drehungs_Ausdruck](./floatexpressions.md) wird im Bogenmaß angegeben.

### Beispiel

Siehe [Spritedim](./spritedim.md)

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|          |                                         |
|----------|-----------------------------------------|
| 0.9.6n   | Neu in dieser Version                   |
| 0.9.9.15 | Drehen und Skalieren hinzugefügt        |
