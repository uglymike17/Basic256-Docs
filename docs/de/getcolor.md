---
title: "Getcolor"
sidebar_label: "Getcolor"
---

## GetColor (Funktion)

### Format

**getcolor**\
**getcolor**()

gibt [RGB_Ausdruck](./rgb.md) zurück

### Beschreibung

Gibt den ARGB-Wert der aktuellen Stiftfarbe zurück (zuletzt mit der Anweisung color gesetzt). ARGB wird nach der Formel ( (a \* 256 + r) \* 256 + g) \* 256 + b berechnet, wobei Alpha, Rot, Grün und Blau zwischen 0 und 255 liegen. Eine Farbe mit einem Alpha von 128 oder mehr – dazu gehört jede deckende Farbe – kommt als negative Zahl heraus, genau wie bei [Rgb](./rgb.md), sodass der Wert direkt an [Color](./color.md) zurückgegeben werden kann. Ist der Stift auf CLEAR gesetzt, wird 0 zurückgegeben. Ein Programm beginnt mit einem schwarzen Stift, -16777216.

### Beispiel

    color red, blue
    print getcolor

gibt aus

    -65536

### Siehe auch

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Versionsgeschichte

|          |                                   |
|----------|-----------------------------------|
| 0.9.5m   | Neu in dieser Version             |
| 0.9.9.28 | Gibt jetzt einen ARGB-Wert zurück |
