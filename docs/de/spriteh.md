---
title: "Spriteh"
sidebar_label: "Spriteh"
---

## Spriteh (Funktion)

### Format

**spriteh** ( *Spritenummer* )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Höhe eines geladenen Sprites in Pixeln zurück, so wie es auf dem Bildschirm erscheint.

Wurde das Sprite mit [Spriteplace](./spriteplace.md) oder [Spritemove](./spritemove.md) skaliert oder gedreht, ist das die Höhe des umgewandelten Sprites und nicht die des Bildes, aus dem es entstanden ist. Ein 40 Pixel hohes Sprite misst bei Skalierung 3 also 120 und bei Skalierung 0.5 nur 20.

Ein gedrehtes Sprite ist so hoch wie das aufrechte Rechteck, das es nach dem Drehen umschließt; dasselbe 40-Pixel-Sprite misst um eine Achteldrehung gedreht also etwa 57 und nach einer halben Drehung wieder 40. Mit diesem Rechteck arbeitet [Spritecollide](./spritecollide.md), und ein Test wie **if** y > [graphheight](./graphheight.md) - **spriteh**(n) / 2 hält ein skaliertes oder gedrehtes Sprite im Grafikbereich.

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|        |                                                                  |
|--------|------------------------------------------------------------------|
| 0.9.6n | Neu in dieser Version                                            |
| 2.3    | Berücksichtigt Skalierung und Drehung, mit der das Sprite platziert wurde |
