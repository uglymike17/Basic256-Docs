---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (Funktion)

### Format

**spritecollide** ( *Spritenummer*, *Spritenummer* )\
**spritecollide** ( *Spritenummer*, *Spritenummer*, [exakt](./booleanexpressions.md) )

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Die Funktion gibt wahr zurück, wenn die beiden Sprites zusammenstoßen.

Ohne drittes Argument oder wenn *exakt* falsch ist, wird jedes Sprite als Rechteck seines ganzen Bildes behandelt, einschließlich der durchsichtigen Teile. Ein Sprite, das mit [Spriteplace](./spriteplace.md) oder [Spritemove](./spritemove.md) skaliert oder gedreht wurde, wird als sein skaliertes und gedrehtes Rechteck behandelt. Das ist schnell, kann aber bei runden oder unregelmäßig geformten Sprites einen Zusammenstoß melden, bevor sich die sichtbaren Formen berühren.

Ist *exakt* wahr, gibt die Funktion nur dann wahr zurück, wenn ein nicht durchsichtiges Pixel des einen Sprites auf einem nicht durchsichtigen Pixel des anderen liegt. Das ist langsamer; ein Programm kann deshalb zuerst die Rechtecke prüfen und den genauen Test nur machen, wenn sie sich überlappen.

Ein verborgenes Sprite stößt nie mit etwas zusammen. Eine Spritenummer mit sich selbst verglichen gibt immer wahr zurück.

### Beispiel

    # zwei Dreiecke, deren Rechtecke sich überlappen, deren Formen sich aber nicht berühren
    spritedim 2
    color red
    spritepoly 0, {0, 0, 60, 0, 0, 60}
    color blue
    spritepoly 1, {60, 0, 60, 60, 0, 60}
    spriteplace 0, 200, 250
    spriteplace 1, 250, 250
    spriteshow 0
    spriteshow 1
    print spritecollide(0, 1)
    print spritecollide(0, 1, true)
    spritemove 1, -30, -30
    print spritecollide(0, 1, true)

gibt aus

    1
    0
    1

### Siehe auch

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6n | Neu in dieser Version |
