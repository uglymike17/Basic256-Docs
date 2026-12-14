---
title: "Month"
sidebar_label: "Month"
---

## Month (Функция)

### Формат

**month**\
**month** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает текущий месяц по системным часам. Январь — 0, февраль — 1… декабрь — 11.

### Пример

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

в Новый год выведет

    1-Jan-2010

### См. также

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### История

|       |                |
|-------|----------------|
| 0.9.4 | Новое в этой версии |
