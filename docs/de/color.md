---
title: "Color"
sidebar_label: "Color"
---

## Color (Anweisung)

### Format

**color** Farbe\
**color** ( Farbe )\
**color** Stiftfarbe, Pinselfarbe\
**color** ( Stiftfarbe, Pinselfarbe )

### Beschreibung

Setzt die aktuelle Zeichenfarbe auf *Farbname* oder auf einen ARGB-Wert mit ((a \* 256 + r) \* 256 + g) \* 256 + b. Wird nur eine Farbe angegeben, werden Stift und Pinsel auf dieselbe Farbe gesetzt. In BASIC256 gibt es mehrere Möglichkeiten, eine Farbe anzugeben:

1.  eine der vordefinierten Farbkonstanten (siehe Tabelle unten);
2.  eine ganze Zahl, die die Farbe nach ((a \* 256 + r) \* 256 + g) \* 256 + b festlegt,
    - a – Transparenz: 0 = durchsichtig bis 255 = deckend
    - r – Rot: 0 = aus bis 255 = voll an
    - g – Grün: 0 = aus bis 255 = voll an
    - b – Blau: 0 = aus bis 255 = voll an
3.  die Funktion [rgb](./rgb.md) mit 3 oder 4 Zahlen von 0–255 oder die Funktion [hsv](./hsv.md) mit einem Farbton von 0–360 und 2 oder 3 weiteren Zahlen von 0–100,
4.  ein SVG-Farbname als Zeichenkette [nach der Definition des W3C](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  oder eine Zeichenkette mit einem „\#“, gefolgt von 6 oder 8 Hexadezimalziffern („\#ff0000“, „\#a0ffffff“).

Beim Zeichnen gefüllter Formen ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) und [Stamp](./stamp.md)) wird der Rand der Form mit der Stiftfarbe gezeichnet und die Form selbst mit der Pinselfarbe gefüllt. Mit der Pinselfarbe CLEAR bleibt eine geschlossene Form ungefüllt.

Sind Stift und Pinsel beide auf CLEAR gesetzt, löschen die gezeichneten Pixel oder Formen die Pixel der Grafikausgabe und machen sie durchsichtig. Das ist besonders nützlich, wenn man mit dem Befehl Spriteslice Sprites erstellt.\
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

### Veraltete Form

In Version 0.9.9.26 wurde die Form „**color** *Rot*, *Blau*, *Grün*“ bzw. „**color** ( *Rot*, *Blau*, *Grün* )“ für veraltet erklärt; trifft das Programm darauf, wird eine Warnung angezeigt. Sie sollte durch „**color** **rgb** ( *Rot*, *Blau*, *Grün* )“ ersetzt werden.

### Beispiel

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

zeichnet Folgendes:\
![Color](@site/static/img/wiki/color2.png)

### Siehe auch

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### Versionsgeschichte

|  |  |
|----|----|
| 0.9.5m | Form „COLOR r,g,b“ und numerische Darstellung der Farbnamen hinzugefügt |
| 0.9.9.26 | Pinselfarbe hinzugefügt und „COLOR r,g,b“ für veraltet erklärt. |
| 0.9.9.28 | Farbwerte um Alpha (Transparenz) erweitert und Farbkonstanten auf neue ARGB-Werte umgestellt. |
| 0.9.9.45 | Werte in positive Zahlen nach der dokumentierten Formel geändert. |
| 2.0.99.4 | Farben können als Namen in Zeichenketten und als Hexadezimalwerte angegeben werden. |
