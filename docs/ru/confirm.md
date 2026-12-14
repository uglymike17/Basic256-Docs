---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Функция)

### Формат

**confirm** ( [подсказка](./expressions.md) )\
**confirm** ( [подсказка](./expressions.md), [логическое_выражение](./booleanexpressions.md))

возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Эта функция показывает окно сообщения с кнопками “Yes” и “No” («Да» и «Нет»). Если пользователь выберет “Yes”, возвращается истина, если “No” — ложь. Кнопку по умолчанию можно выбрать, передав вторым аргументом true или false.

### Пример

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

показывает\
![Confirm](@site/static/img/wiki/confirm.png)

### См. также

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.42 | Новое в этой версии |
