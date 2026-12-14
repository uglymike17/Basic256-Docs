---
title: "Window"
sidebar_label: "Window"
---

## Window (Оператор)

### Формат

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Описание

Задаёт области графики координаты по вашему выбору. [x1](./numericexpressions.md),[y1](./numericexpressions.md) становится левым верхним углом области рисования, а [x2](./numericexpressions.md),[y2](./numericexpressions.md) — правым нижним. После этого все операторы рисования работают в этих единицах, а не в пикселях, так что **window -1,-1,1,1** помещает 0,0 в середину экрана.

**window** без аргументов возвращает обычные пиксели. В этом состоянии программа начинает работу, и оно ведёт себя точно так же, как если бы вы написали **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md).

Порядок аргументов определяет, в какую сторону идёт каждая ось, потому что y1 всегда вверху, а y2 всегда внизу:

|                        |                                                         |
|------------------------|---------------------------------------------------------|
| **window** -1,-1,1,1   | y растёт вниз, как обычно на экране |
| **window** -1,1,1,-1   | y растёт вверх, как на миллиметровой бумаге |

То же верно и для x, так что **window** 1,-1,-1,1 направляет x справа налево.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) и [ClickY](./clicky.md) возвращают значения в тех же единицах, так что нарисованное можно снова найти.

[PenWidth](./penwidth.md) и [Font](./font.md) сохраняют размеры в пикселях. Линия не становится толще, а надпись — крупнее только оттого, что окно сделало единицу большой.

По той же причине картинка сохраняет свой размер в пикселях. [Imgload](./imgload.md), [GetSlice](./getslice.md) и [PutSlice](./putslice.md) принимают положение в единицах окна, но изображение или срез рисуется в своём настоящем размере. Чтобы нарисовать картинку крупнее или мельче, используйте аргумент масштаба [Imgload](./imgload.md).

Окно принадлежит тому, на чём вы рисуете, так что оно следует за [SetGraph](./setgraph.md) на изображение и обратно. Одно и то же **window** -1,-1,1,1 покрывает и маленькое изображение, и всю область графики.

Окно, форма которого не совпадает с формой области графики, растягивает нарисованное, так что [Circle](./circle.md) получается овалом. Окно без ширины или без высоты — ошибка.

### Пример

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

рисует\
![Window](@site/static/img/wiki/window.png)

Радиус круга равен 1, а кривая идёт от -1.5 до 1.5, с 0,0 в середине и y, растущим вверх. Ничто в программе не должно знать, сколько пикселей в ширину область графики.

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### История

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2   | Новое в этой версии |
| 2.3     | [Imgload](./imgload.md), [GetSlice](./getslice.md) и [PutSlice](./putslice.md) учитывают окно |
