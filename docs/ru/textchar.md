---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Функция)

### Формат

**textchar** ( [столбец](./integerexpressions.md), [строка](./integerexpressions.md) )

### Описание

Возвращает в виде строки один символ, стоящий в клетке символьного экрана. Столбцы и строки отсчитываются от нуля, в том же порядке, что и в [Locate](./locate.md).

Так программа читает то, что уже нарисовано, — это полезно для игры, которой нужно знать, что находится в клетке, куда она собирается переместиться; та же идея, что `SCREEN$` на ZX Spectrum или чтение экранной памяти на Commodore 64. В клетке, куда ничего не выводилось, находится пробел.

**Пустая строка** возвращается, когда читать нечего:

- когда столбец или строка выходят за край экрана;
- когда окно не является фиксированным экраном, то есть когда не использовался [TextScreen](./textscreen.md), потому что у обычного прокручиваемого окна нет клеток для чтения;
- когда программа запущена с `--silent`, при котором окна нет вовсе.

**textchar** читает экран таким, какой он *сейчас*. После прокрутки экрана функция сообщает то, что переместилось в клетку, а не то, что было выведено туда изначально.

### Пример

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

выведет

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

Прочитать целую строку можно циклом по столбцам:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### См. также

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
