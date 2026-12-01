---
title: "Rgb"
sidebar_label: "Rgb"
---

## Rgb (Funktion)

### Format

**rgb**(*Rot*, *Grün*, *Blau* )\
**rgb**(*Rot*, *Grün*, *Blau*, *Alpha* )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt den ARGB-Wert der Farbe zurück, die aus den Anteilen Rot, Grün und Blau besteht. Gültige Werte für Rot, Grün, Blau und Alpha sind 0 bis 255. Ist Alpha (Transparenz) nicht angegeben, wird 255 verwendet; die Farbe ist dann deckend (nicht durchsichtig).

| Farbkonstante (Name) | ARGB-Werte | Ganzzahl |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### Siehe auch

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### Versionsgeschichte

|          |                                    |
|----------|------------------------------------|
| 0.9.5m   | Neu in dieser Version              |
| 0.9.9.28 | Alpha (Transparenz) hinzugefügt    |
