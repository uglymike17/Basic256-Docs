---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Оператор)

### Формат

**ellipse** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md)\
**ellipse** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md) )

### Описание

Рисует эллипс текущими цветами пера и кисти. Эллипс заполняет прямоугольник размером [ширина](./numericexpressions.md) x [высота](./numericexpressions.md) пикселей, левый верхний угол которого находится в точке [позиция_x](./numericexpressions.md),[позиция_y](./numericexpressions.md), — тот же описывающий прямоугольник, который нарисовал бы [Rect](./rect.md).

Контур рисуется текущим цветом и толщиной пера (см. [PenWidth](./penwidth.md)), а внутренность заливается текущим цветом кисти (см. [Color](./color.md)). Чтобы нарисовать незаполненный эллипс, используйте цвет кисти CLEAR.

Если [ширина](./numericexpressions.md) и [высота](./numericexpressions.md) равны, получается круг. Обратите внимание: [Circle](./circle.md) располагается по центру и радиусу, а **ellipse** — по левому верхнему углу описывающего прямоугольника.

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

рисует\
![Ellipse](@site/static/img/wiki/ellipse.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Доступность

Было в BASIC-256, но раньше не описывалось. Описано здесь по исходному коду [проекта продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
