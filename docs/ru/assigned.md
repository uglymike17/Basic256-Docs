---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Оператор)

### Формат

**assigned**([Переменная](./variables.md))\
**assigned**([Переменная_массив\[i](./arrayelements.md)\])\
**assigned**([Переменная_массив\[строка, столбец](./arrayelements.md)\])\
**assigned**([Переменная_map\[ключ](./mapelements.md)\])

возвращает [логическое_выражение](./booleanexpressions.md)

### Описание

Возвращает true, если этой переменной, элементу массива или элементу map было присвоено значение, и false, если не было или если его очистил [Unassign](./unassign.md). Assigned никогда не останавливает программу, поэтому так удобно проверять переменную перед чтением. Для map функция сообщает, есть ли ключ в map, как и [*ключ* in *map*](./mapelements.md). Элемент массива, созданного через [Dim](./dim.md), считается присвоенным, потому что DIM заполняет его нулём.

### Пример

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

выводит

    1
    0
    1
    0
    1
    0

### См. также

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.0 | Новое в этой версии |
| 2.3.2   | Для ключа, которого нет в map, возвращается false вместо ошибки 126 "Map key has not been assigned a value" |
