---
title: "Text"
sidebar_label: "Text"
---

## Text (Оператор)

### Формат

**text** [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [строковое_выражение](./stringexpressions.md)\
**text** ( [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md), [строковое_выражение](./stringexpressions.md) )

### Описание

Рисует текстовую строку в окне вывода графики в точке [позиция_x](./numericexpressions.md), [позиция_y](./numericexpressions.md) текущим цветом и шрифтом.

Координаты могут быть целыми или дробными. Они измеряются в пикселях, если не задано окно [Window](./window.md); в этом случае они измеряются в единицах этого окна.

### Пример

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

нарисует\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### См. также

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### История

|       |                |
|-------|----------------|
| 0.9.4 | Новое в этой версии |
