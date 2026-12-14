---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Оператор)

### Формат

**textbackground** цвет\
**textbackground** ( цвет )\
**textbackground**

### Описание

Закрашивает **всё** окно вывода текста, а не только полосу за символами.

Цвет задаётся точно так же, как в графическом операторе [Color](./color.md): константой цвета, целым значением ARGB, функцией [Rgb](./rgb.md), именем цвета SVG в строке или строкой шестнадцатеричных цифр, начинающейся с "\#".

Именно так воссоздаётся вид старой консоли — белое на тёмно-зелёном, янтарное на чёрном, белое на оранжевом. Строки, в которые ещё ничего не выведено, тоже закрашиваются, а текстовый курсор принимает цвет текста, чтобы оставаться видимым на тёмном фоне.

**textbackground** сам по себе, без цвета, возвращает окно теме оформления.

Стоит чётко понимать отличие от [TextColor](./textcolor.md) с двумя аргументами:

    textcolor "white", "darkblue"     # синяя полоса только за символами
    textbackground "darkblue"         # всё окно синее

[Cls](./cls.md) очищает текст и сохраняет цвет, так что программа может очищать экран сколько угодно, не повторяя, чего она хочет. При запуске программы окно возвращается к теме, так что одна программа никогда не передаст его следующей в состоянии, когда текст невидим.

### Пример

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### См. также

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
