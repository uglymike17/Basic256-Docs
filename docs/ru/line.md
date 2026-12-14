---
title: "Line"
sidebar_label: "Line"
---

## Line (Оператор)

### Формат

**line** [позиция_x1](./integerexpressions.md), [позиция_y1](./integerexpressions.md), [позиция_x2](./integerexpressions.md), [позиция_y2](./integerexpressions.md)\
**line** ( [позиция_x1](./integerexpressions.md), [позиция_y1](./integerexpressions.md), [позиция_x2](./integerexpressions.md), [позиция_y2](./integerexpressions.md) )

### Описание

Рисует линию от точки ([позиция_x1](./integerexpressions.md), [позиция_y1](./integerexpressions.md)) до точки ([позиция_x2](./integerexpressions.md), [позиция_y2](./integerexpressions.md)) текущим [цветом](./color.md) пера. Толщину линии можно изменить оператором [PenWidth](./penwidth.md).

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

рисует\
![Line](@site/static/img/wiki/line.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|     |     |
|-----|-----|
|     |     |
