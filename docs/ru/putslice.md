---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (Оператор)

### Формат

**putslice** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [переменная\[](./arrays.md)\]\
**putslice** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [переменная\[](./arrays.md)\] )\
**putslice** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### Описание

Выводит на экран графику, сохранённую в массиве-фрагменте, в точке x,y — это левый верхний угол того места, где она рисуется.

Координаты измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае — в единицах этого окна, так же как у [Pixel](./pixel.md).

Сам фрагмент всегда имеет ширину и высоту в пикселях. Окно определяет положение его угла, но не делает его больше или меньше, так что **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) возвращает каждый пиксель точно туда, откуда он взят, независимо от того, задано окно или нет.

### См. также

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### История

|  |  |
|----|----|
| 0.9.6b | Новое в этой версии |
| 1.99.99.65 | Строка данных заменена двумерным массивом. Убран параметр прозрачного цвета. |
| 1.99.99.72 | при передаче переменной-массива обязательны \[\] |
| 2.3 | Угол можно задавать в единицах [Window](./window.md) |
