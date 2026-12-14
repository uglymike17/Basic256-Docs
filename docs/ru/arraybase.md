---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Оператор)

### Формат

**arraybase** [0 или 1](./integerexpressions.md)\
**array base** [0 или 1](./integerexpressions.md)

### Описание

По умолчанию для обращения к элементам массива используется целое число от 0 до длины массива минус один. Это поведение можно изменить оператором arraybase. Можно указать ноль (обычная индексация) или 1 — тогда индексы начинаются с 1 и идут до длины массива.

### Пример

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Функция)

### Формат

**getarraybase**\
**getarraybase** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает действующее начало индексации массивов — 0 или 1, — заданное оператором [ArrayBase](./arraybase.md). По умолчанию 0.

Это полезно в [функции](./function.md), [подпрограмме](./subroutine.md) или [модуле](./modules.md), которые должны правильно обращаться к массивам независимо от того, какое начало индексации выбрала вызывающая программа.

### Пример

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

выведет

    indexing starts at 0
    indexing starts at 1

### См. также

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.0 | Новое в этой версии |
