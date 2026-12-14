---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (Оператор)

### Формат

**arc** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**arc** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )\
**arc** [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**arc** ( [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )

### Описание

Рисует дугу (часть окружности или эллипса) внутри описывающего прямоугольника (заданного через [позицию_x](./numericexpressions.md), [позицию_y](./numericexpressions.md), [ширину](./numericexpressions.md) и [высоту](./numericexpressions.md)) или внутри квадрата, описанного вокруг окружности (заданной через [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md) и [радиус](./numericexpressions.md)). Углы отсчитываются от положения «12 часов» по часовой стрелке и задаются в радианах.

С помощью arc можно нарисовать и незаполненную окружность или эллипс, если задать угловую ширину на полный оборот (2\*pi).

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # пример оператора arc, добавленного в 0.9.9.25

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

рисует\
![arc_example](@site/static/img/wiki/arc_example.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25   | Новое в этой версии |
| 1.99.99.65 | Добавлен описывающий квадрат, заданный окружностью |
