---
title: "Text"
sidebar_label: "Text"
---

## Text (Anweisung)

### Format

**text** [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md)\
**text** ( [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Malt eine Zeichenkette mit der aktuellen Farbe und Schrift bei [x_Position](./numericexpressions.md), [y_Position](./numericexpressions.md) in das Grafikfenster.

Die Koordinaten können ganze Zahlen oder Bruchzahlen sein. Sie werden in Pixeln gemessen, es sei denn, mit [Window](./window.md) wurde ein Fenster festgelegt; dann gelten die Einheiten dieses Fensters.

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

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 0.9.4 | Neu in dieser Version |
