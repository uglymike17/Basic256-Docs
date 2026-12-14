---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (Оператор)

### Формат

**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [переменная\[](./arrays.md)\]\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [переменная\[](./arrays.md)\] )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [переменная\[](./arrays.md)\]\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [переменная\[](./arrays.md)\] )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [переменная\[](./arrays.md)\]\
**stamp** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [переменная\[](./arrays.md)\] )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [масштаб](./floatexpressions.md), [поворот](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Описание

Рисует многоугольник. Стороны многоугольника определяются значениями в массиве, которые должны храниться парами x,y подряд. Число точек равно длине одномерного массива, делённой на 2, или числу строк двумерного массива.

Одномерные массивы и списки должны содержать не меньше шести значений и чётное число значений. Двумерный массив может иметь 3 строки или больше, но столбцов в нём должно быть два.

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

Многоугольник рисуется с левым верхним углом (началом координат) в точке x, y. При желании размер многоугольника можно изменить заданным масштабом (1 = обычный размер). Также при желании многоугольник можно повернуть на заданный угол вокруг начала координат (по часовой стрелке, в радианах). Вершины многоугольника задаются значениями в массиве, которые должны храниться парами x,y подряд. Число точек равно длине массива, делённой на 2. Многоугольник для stamp можно также задать списком пар x,y в фигурных скобках {}.

### Пример

Оба фрагмента кода ниже рисуют в окне графики пару зелёных треугольников:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # отпечатать треугольник в точке 100,100 (полный размер)
    stamp 100, 100, tri[]
    # отпечатать треугольник в точке 350,100 (половинный размер)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # отпечатать треугольник в точке 100,100 (полный размер)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # отпечатать треугольник в точке 350,100 (половинный размер)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

Обе программы нарисуют:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### См. также

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### История

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.4      | Новое в этой версии |
| 1.99.99.55 | добавлена поддержка двумерных списков |
| 1.99.99.72 | при передаче переменной-массива обязательны \[\] |
