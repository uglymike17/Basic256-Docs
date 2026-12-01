---
title: "Getbrushcolor"
sidebar_label: "Getbrushcolor"
---

## GetBrushColor (Funktion)

### Format

**getbrushcolor**\
**getbrushcolor**()

gibt [RGB_Ausdruck](./rgb.md) zurück

### Beschreibung

Gibt den ARGB-Wert der aktuellen Pinselfarbe zurück (zuletzt mit der Anweisung color gesetzt). ARGB wird nach der Formel ( (a \* 256 + r) \* 256 + g) \* 256 + b berechnet, wobei Alpha, Rot, Grün und Blau zwischen 0 und 255 liegen. Eine Farbe mit einem Alpha von 128 oder mehr – dazu gehört jede deckende Farbe – kommt als negative Zahl heraus, genau wie bei [Rgb](./rgb.md), sodass der Wert direkt an [Color](./color.md) zurückgegeben werden kann. Ist der Pinsel auf CLEAR gesetzt, wird 0 zurückgegeben. Ein Programm beginnt mit einem schwarzen Pinsel, -16777216.

### Beispiel

    color red, blue
    print getbrushcolor

gibt aus

    -16776961

### Siehe auch

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.28 | Neu in dieser Version |
