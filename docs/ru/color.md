---
title: "Color"
sidebar_label: "Color"
---

## Color (Оператор)

### Формат

**color** цвет\
**color** ( цвет )\
**color** цвет_пера, цвет_кисти\
**color** ( цвет_пера, цвет_кисти )

### Описание

Задаёт текущий цвет рисования по *имени_цвета* или значению ARGB, где значение = ((a \* 256 + r) \* 256 + g) \* 256 + b. Если указан один цвет, и перо, и кисть получают этот цвет. В BASIC256 цвет можно задать несколькими способами:

1.  одной из заранее определённых констант цвета (см. таблицу ниже);
2.  целым числом, где значение = ((a \* 256 + r) \* 256 + g) \* 256 + b,
    - a - прозрачность: 0 = полностью прозрачный, 255 = непрозрачный
    - r - красный: 0 = выключен, 255 = полная яркость
    - g - зелёный: 0 = выключен, 255 = полная яркость
    - b - синий: 0 = выключен, 255 = полная яркость
3.  функцией [rgb](./rgb.md), передав ей 3 или 4 числа от 0 до 255, или функцией [hsv](./hsv.md), передав ей оттенок от 0 до 360 и ещё 2 или 3 числа от 0 до 100,
4.  строкой с именем цвета SVG, [как это определено W3C](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  или строкой из знака “\#” и 6 или 8 шестнадцатеричных цифр (“\#ff0000”, “\#a0ffffff”)

При рисовании закрашенных фигур ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) и [Stamp](./stamp.md)) контур фигуры рисуется цветом пера, а сама фигура заливается цветом кисти. Цвет кисти CLEAR означает, что замкнутая фигура не заливается.

Если и перо, и кисть имеют цвет CLEAR, нарисованные точки или фигуры стирают точки области вывода графики и делают их прозрачными. Это особенно удобно при создании спрайтов командой Spriteslice.\
| Константа цвета (имя) | Значения ARGB | Целое число |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### Устаревшая форма

В версии 0.9.9.26 форма оператора “**color** *red*, *blue*, *green*” или “**color** ( *red*, *blue*, *green* )” была объявлена устаревшей, и при её использовании выводится предупреждение. Её следует заменить на “**color** **rgb** ( *red*, *blue*, *green* )”.

### Пример

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

нарисует следующее:\
![Color](@site/static/img/wiki/color2.png)

### См. также

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### История

|  |  |
|----|----|
| 0.9.5m | добавлены форма “COLOR r,g,b” и числовое представление имён цветов |
| 0.9.9.26 | Добавлен цвет кисти; форма “COLOR r,g,b” объявлена устаревшей. |
| 0.9.9.28 | Значения цвета теперь включают альфа-канал (прозрачность), константы цветов изменены на новые значения ARGB. |
| 0.9.9.45 | значения изменены на положительные числа по описанной формуле. |
| 2.0.99.4 | Добавлена возможность задавать цвета именами-строками и шестнадцатеричными значениями. |
