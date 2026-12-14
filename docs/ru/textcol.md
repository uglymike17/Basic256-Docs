---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Функция)

### Формат

**textcol**\
**textcol** ( )

### Описание

Возвращает столбец, в котором будет писать следующий [Print](./print.md), считая от нуля.

Она сообщает, где собирается выводить *программа*, а не где вы, возможно, щёлкнули мышью в окне. Именно поэтому

    locate textcol, textrow

— оператор, который вообще ничего не делает: он ставит курсор ровно туда, где тот уже был.

Вместе с [TextRow](./textrow.md) она позволяет программе запомнить место, вывести что-то в другом месте и вернуться обратно:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

:::note
Все аргументы [Print](./print.md) вычисляются до того, как хоть один из них попадёт в окно, поэтому **textcol** внутри [Print](./print.md) сообщает позицию такой, какой она была *до* начала этого [Print](./print.md), а не по мере продвижения по строке. Чтобы узнать, где закончилась строка, читайте **textcol** на следующей строке.
:::

### Пример

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "some text";
    print
    print "that print started at column " + textcol + " ... "

    locate 12, 3
    print "and textcol now reads " + textcol + " after locate"

### См. также

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### История

|         |                |
|---------|----------------|
| 2.3     | Новое в этой версии |
