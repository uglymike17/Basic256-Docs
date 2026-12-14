---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Оператор)

### Формат

**spritepoly** *номер_спрайта*, [переменная\[](./arrays.md)\]\
**spritepoly** ( *номер_спрайта*, [переменная\[](./arrays.md)\] )\
**spritepoly** *номер_спрайта*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *номер_спрайта*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *номер_спрайта*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *номер_спрайта*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Описание

Создаёт спрайт из списка точек, задающих многоугольник. Стороны многоугольника определяются значениями в массиве, которые должны храниться парами x,y подряд. Число точек равно длине одномерного массива, делённой на 2, или числу строк двумерного массива.

Многоугольник сам переносится в левый верхний угол спрайта, так что неважно, где именно он нарисован, — отрицательные координаты допустимы. Спрайт делается ровно такого размера, чтобы вместить многоугольник и толщину пера [penwidth](./penwidth.md), которым он рисуется, поскольку половина толщины линии выходит за пределы обводимой фигуры.

Одномерные массивы и списки должны содержать не меньше шести значений и чётное число значений. Двумерный массив может иметь 3 строки или больше, но столбцов в нём должно быть два.

### Пример

    # создать стрелку, которая вращается и следует за мышью
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### См. также

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### История

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.70   | Новое в этой версии |
| 1.99.99.55 | добавлена поддержка двумерных списков |
| 1.99.99.72 | при передаче переменной-массива обязательны \[\] |
| 2.1.2      | многоугольник теперь располагается правильно, где бы он ни был нарисован, а спрайт учитывает толщину пера |
