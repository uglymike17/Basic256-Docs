---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Оператор)

### Формат

**chord** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**chord** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )\
**chord** [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**chord** ( [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )

### Описание

Рисует область, ограниченную дугой и хордой (сегмент) окружности или эллипса, внутри описывающего прямоугольника (заданного через [позицию_x](./numericexpressions.md), [позицию_y](./numericexpressions.md), [ширину](./numericexpressions.md) и [высоту](./numericexpressions.md)) или внутри квадрата, описанного вокруг окружности (заданной через [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md) и [радиус](./numericexpressions.md)). Углы отсчитываются от положения «12 часов» по часовой стрелке и задаются в радианах.

Как видно из примера ниже, с помощью chord можно нарисовать заполненный круг или эллипс, если задать угловую ширину на полный оборот (2\*pi).

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # пример оператора chord, добавленного в 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

рисует\
![chord_example](@site/static/img/wiki/chord_example.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25   | Новое в этой версии |
| 1.99.99.65 | Добавлен описывающий квадрат, заданный окружностью |
