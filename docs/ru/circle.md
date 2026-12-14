---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (Оператор)

### Формат

**circle** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [радиус](./numericexpressions.md)\
**circle** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [радиус](./numericexpressions.md) )

### Описание

Рисует круг с центром в точке x,y и радиусом r текущими цветами пера и кисти.

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

рисует\
![Circle](@site/static/img/wiki/circle.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
