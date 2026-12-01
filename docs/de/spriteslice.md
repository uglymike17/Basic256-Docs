---
title: "Spriteslice"
sidebar_label: "Spriteslice"
---

## Spriteslice (Anweisung)

### Format

**spriteslice** *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md)\
**spriteslice** ( *Spritenummer*, [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Breite](./numericexpressions.md), [Höhe](./numericexpressions.md) )

### Beschreibung

Kopiert den rechteckigen Bildschirmbereich mit der linken oberen Ecke bei [x_Position](./numericexpressions.md) und [y_Position](./numericexpressions.md) und der angegebenen [Höhe](./numericexpressions.md) und [Breite](./numericexpressions.md) und erzeugt daraus ein Sprite. Das Sprite ist aktiv und beweglich, aber erst sichtbar, wenn die Anweisung Spriteshow ausgeführt wird. Es empfiehlt sich, vor dem Zeichnen und Ausschneiden des Sprites den Befehl [Clg](./clg.md) auszuführen. Alle nicht bemalten Pixel sind durchsichtig, wenn das Sprite auf dem Bildschirm gezeichnet wird. Durchsichtige Pixel lassen sich auch durch Zeichnen mit der Farbe CLEAR erzeugen.

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6o | Neu in dieser Version |
