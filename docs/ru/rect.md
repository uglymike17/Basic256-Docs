---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (Оператор)

### Формат

**rect** [позиция_x](./numericexpressions.md),[позиция_y](./numericexpressions.md),[ширина](./numericexpressions.md),[высота](./numericexpressions.md)\
**rect** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md) )

### Описание

Рисует прямоугольник размером [ширина](./numericexpressions.md) x [высота](./numericexpressions.md) пикселей текущими цветами пера и кисти. Левый верхний угол находится в точке [позиция_x](./numericexpressions.md),[позиция_y](./numericexpressions.md).

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

рисует\
![rect.png](@site/static/img/wiki/rect.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|     |     |
|-----|-----|
|     |     |
