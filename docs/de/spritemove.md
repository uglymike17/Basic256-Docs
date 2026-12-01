---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (Anweisung)

### Format

**spritemove** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md)\
**spritemove** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md) )\
**spritemove** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md)\
**spritemove** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md) )\
**spritemove** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md)\
**spritemove** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Skalierungs_Ausdruck](./floatexpressions.md), [Drehungs_Ausdruck](./floatexpressions.md) )

### Beschreibung

Bewegt ein Sprite von seiner aktuellen Position um die angegebene Anzahl Pixel. Das Sprite wird am Bildschirmrand nicht angehalten: Es kann teilweise oder ganz aus dem Bildschirm herauswandern; ein Programm, das es sichtbar halten will, muss also selbst [Spritex](./spritex.md) und [Spritey](./spritey.md) prüfen. Optional kann das Sprite mit den Parametern [Drehungs_Ausdruck](./floatexpressions.md) und [Skalierungs_Ausdruck](./floatexpressions.md) gedreht oder skaliert werden. Der [Drehungs_Ausdruck](./floatexpressions.md) wird im Bogenmaß angegeben. Drehung und Skalierung beziehen sich auf den vorigen Zustand des Sprites.

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|          |                                         |
|----------|-----------------------------------------|
| 0.9.6n   | Neu in dieser Version                   |
| 0.9.9.15 | Drehen und Skalieren hinzugefügt        |
