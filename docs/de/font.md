---
title: "Font"
sidebar_label: "Font"
---

## Font (Anweisung)

### Format

**font** [Schriftname](./stringexpressions.md), [Schriftgröße_in_Punkt](./floatexpressions.md), [Schriftstärke](./floatexpressions.md)\
**font** ( [Schriftname](./stringexpressions.md), [Schriftgröße_in_Punkt](./floatexpressions.md), [Schriftstärke](./floatexpressions.md) )

### Beschreibung

Legt die Schrift, die der Befehl text verwendet, auf [Schriftname](./stringexpressions.md) fest. Die Größe, in der die Schrift auf dem Bildschirm gezeichnet wird, wird in Punkt (1/72 Zoll) angegeben. Der dritte Wert gibt die Strichstärke (von 1 bis 100) an, mit der der Text gezeichnet wird. Übliche Stärken sind: Leicht=25, Normal=50 und Fett=75.

|                                                  |
|--------------------------------------------------|
| ![Gängige Windows-Schriften](@site/static/img/wiki/commonwindowsfonts.png) |
| Gängige Windows-Schriften                        |

### Beispiel

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

zeichnet\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### Siehe auch

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### Neu in Version

0.9.4
