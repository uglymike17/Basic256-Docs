---
title: "Font"
sidebar_label: "Font"
---

## Font (Оператор)

### Формат

font [имя_шрифта](./stringexpressions.md), [размер_шрифта_в_пунктах](./floatexpressions.md), [насыщенность_шрифта](./floatexpressions.md)\
font ( [имя_шрифта](./stringexpressions.md), [размер_шрифта_в_пунктах](./floatexpressions.md), [насыщенность_шрифта](./floatexpressions.md) )

### Описание

Задаёт шрифт [имя_шрифта](./stringexpressions.md), которым пишет команда text. Размер, с которым шрифт будет нарисован на экране, задаётся в пунктах (1/72 дюйма). Третье значение — толщина линий (от 1 до 100), которыми текст рисуется на экране. Обычные значения: светлый = 25, нормальный = 50, жирный = 75.

|                                                  |
|--------------------------------------------------|
| ![Распространённые шрифты Windows](@site/static/img/wiki/commonwindowsfonts.png) |
| Распространённые шрифты Windows                  |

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

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### Новое в версии

0.9.4
