---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Функция)

### Формат

**prompt** ( [подсказка](./expressions.md) )\
**prompt** ( [подсказка](./expressions.md) , *значение_по_умолчанию*)

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Эта функция показывает окно сообщения с полем ввода и возвращает строку, которую пользователь набрал в этом поле. Значение по умолчанию можно задать вторым строковым аргументом.

### Пример

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

показывает\
![Prompt](@site/static/img/wiki/prompt.png)

### См. также

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### История

|          |                 |
|----------|-----------------|
| 0.9.9.42 | добавлен оператор |
