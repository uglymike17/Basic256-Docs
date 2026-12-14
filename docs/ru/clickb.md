---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (Функция)

### Формат

**clickb**\
**clickb** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает кнопки мыши, которыми пользователь щёлкнул в последний раз (если указатель был над окном вывода графики). Возвращает 0, если щелчок не зарегистрирован.

| Возвращаемые значения   |       |
|-------------------------|-------|
| Константа               | Значение |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

### Пример

    # сбросить прежний щелчок мыши
    clickclear
    # ждать, пока пользователь щёлкнет мышью
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # показать, где пользователь щёлкнул
    print "The user clicked at (" + clickx + "," + clicky + ")"

### См. также

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### История

|            |                       |
|------------|-----------------------|
| 0.9.4d     | Новое в этой версии |
| 1.99.99.58 | Добавлены именованные константы |
