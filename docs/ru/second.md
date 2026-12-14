---
title: "Second"
sidebar_label: "Second"
---

## Second (Функция)

### Формат

**second**\
**second** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает секунду текущей минуты (0–59) по системным часам.

### Пример

    # вывести дату в удобном виде
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # вывести время в красивом виде
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

выведет что-то вроде\

    2010-July-15
    10-00-02 PM

### См. также

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### История

|       |                |
|-------|----------------|
| 0.9.4 | Новое в этой версии |
