---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Оператор)

### Формат

**textcolor** цвет\
**textcolor** ( цвет )\
**textcolor** цвет_текста, цвет_фона\
**textcolor** ( цвет_текста, цвет_фона )\
**textcolor**

### Описание

Задаёт цвет, которым [Print](./print.md) пишет в окне вывода текста.

Цвета задаются точно так же, как в графическом операторе [Color](./color.md): константой цвета, целым значением ARGB, функцией [Rgb](./rgb.md), именем цвета SVG в строке или строкой шестнадцатеричных цифр, начинающейся с "\#". Так что **textcolor** "yellow", "blue" означает ровно то, что написано.

С двумя аргументами второй цвет рисуется **за символами** — полосой ровно той ширины, что и сам текст. С одним аргументом заданный ранее фон снова убирается, и символы рисуются поверх того, что за ними.

Чтобы закрасить *всё* окно, а не полосу за символами, используйте [TextBackground](./textbackground.md).

Текст, уже находящийся на экране, сохраняет цвет, которым он был написан, — **textcolor** действует на то, что выводится после него, а не на то, что уже есть.

[Cls](./cls.md) очищает текст и **сохраняет** цвета, как всегда делала консоль, так что программа может очищать экран сколько угодно, не повторяя, чего она хочет. При запуске программы всё возвращается к обычному виду, так что одна программа никогда не передаст окно следующей в состоянии, когда текст невидим.

Программа, которая ни разу не вызывает **textcolor**, выводит обычным цветом текста, который следует светлой или тёмной теме.

**textcolor** сам по себе, совсем без аргументов, возвращает цвет этой теме — чёрный на светлой теме и белый на тёмной — и заодно убирает фон. Это пара к [TextBackground](./textbackground.md) без аргументов, и именно им программе стоит заканчивать: цвет вроде `black` подходит только для одной из двух тем и на другой будет невидим.

### Пример

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### См. также

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
