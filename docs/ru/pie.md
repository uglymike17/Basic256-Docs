---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Оператор)

### Формат

**pie** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**pie** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [ширина](./numericexpressions.md), [высота](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )\
**pie** [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md)\
**pie** ( [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md), [радиус](./numericexpressions.md), [начальный_угол](./numericexpressions.md), [угловая_ширина](./numericexpressions.md) )

### Описание

Рисует сектор («кусок пирога») внутри описывающего прямоугольника (заданного через [позицию_x](./numericexpressions.md), [позицию_y](./numericexpressions.md), [ширину](./numericexpressions.md) и [высоту](./numericexpressions.md)) или внутри квадрата, описанного вокруг окружности (заданной через [центр_x](./numericexpressions.md), [центр_y](./numericexpressions.md) и [радиус](./numericexpressions.md)). Углы отсчитываются от положения «12 часов» по часовой стрелке и задаются в радианах.

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # пример оператора pie, добавленного в 0.9.9.25

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # вычислить ширину сектора в радианах
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # написать значение снаружи круговой диаграммы
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

рисует\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25   | Новое в этой версии |
| 1.99.99.65 | Добавлен описывающий квадрат, заданный окружностью |
