---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Функция)

### Формат

**textrow**\
**textrow** ( )

### Описание

Возвращает строку, в которой будет писать следующий [Print](./print.md), считая от нуля.

Как и [TextCol](./textcol.md), она сообщает, где собирается выводить *программа*, а не где вы, возможно, щёлкнули в окне, так что

    locate textcol, textrow

оставляет курсор ровно там, где он уже был.

В обычном текстовом окне номер строки растёт по мере заполнения окна, и строка — это выведенная строка (то, что получается от [Print](./print.md), который заканчивается без точки с запятой), а не строка, перенесённая по ширине окна. Поэтому номер означает одно и то же, включён перенос слов или нет.

В окне, зафиксированном с помощью [TextScreen](./textscreen.md), номер строки никогда не превышает высоту экрана минус один. Когда экран заполнен, он остаётся на последней строке, а экран прокручивается вверх под ним.

### Пример

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # запомнить место, уйти и вернуться к нему
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### См. также

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
