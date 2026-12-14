---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Функция)

### Формат

**keypressed** ( [выражение](./expressions.md) )

возвращает [логическое_выражение](./booleanexpressions.md) или [целое_выражение](./integerexpressions.md)

### Описание

Функция KeyPressed возвращает истину или ложь в зависимости от того, нажата ли сейчас клавиша, или возвращает число нажатых сейчас клавиш. В отличие от функции [key](./key.md), которая очищает буфер клавиатуры, KeyPressed его не очищает. Это позволяет создавать гораздо более отзывчивые игры и иначе использовать клавиатуру.

Список распространённых кодов клавиш приведён на странице функции [key](./key.md), а полный список кодов — [здесь](https://doc.qt.io/qt-6/qt.html#Key-enum).

### Пример

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "use arrows to move the ball, space to exit"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # удерживать x и y в пределах 0-300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # нарисовать мяч
       clg
       circle x,y,10
       refresh
    end while

### См. также

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### История

|            |                |
|------------|----------------|
| 1.99.99.26 | Новое в этой версии |
