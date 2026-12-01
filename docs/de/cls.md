---
title: "Cls"
sidebar_label: "Cls"
---

## Cls (Anweisung)

### Format

**cls**

### Beschreibung

Löscht das Textausgabefenster.

Farben und Schrift **bleiben erhalten**, wie es bei einer Konsole schon immer war. Ein Programm, das [TextColor](./textcolor.md), [TextBackground](./textbackground.md) oder [TextFont](./textfont.md) gesetzt hat, kann den Bildschirm also so oft löschen, wie es will, ohne erneut angeben zu müssen, was es haben möchte. Beim Start eines Programms wird alles auf die Standardwerte zurückgesetzt, sodass ein Programm das Fenster nie in einem Zustand an das nächste weitergeben kann, in dem der Text unsichtbar ist.

Der Cursor steht danach in der linken oberen Ecke, das nächste [Print](./print.md) beginnt also dort. In einem mit [TextScreen](./textscreen.md) festgelegten Fenster wird der Bildschirm auf dieselbe Weise geleert und der Cursor wieder auf 0, 0 gesetzt.

### Siehe auch

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)
