---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Функция)

### Формат

**typeof** ( выражение )\
**typeof** ( переменная )\
возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает число, обозначающее тип переданного значения.

| Возвращаемые значения |       |                     |
|-----------------|-------|---------------------|
| Константа       | Значение | Тип              |
| TYPE_UNASSIGNED | 0     | Неприсвоенная переменная |
| TYPE_INT        | 1     | Целое число         |
| TYPE_FLOAT      | 2     | Дробное число       |
| TYPE_STRING     | 3     | Строка              |
| TYPE_ARRAY      | 4     | Переменная-массив   |
| TYPE_REF        | 5     | Ссылка на переменную |
| TYPE_MAP        | 6     | Map                 |

### Пример

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

выведет что-то вроде

    0
    1
    2
    3
    4

### См. также

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### История

|           |                |
|-----------|----------------|
| 1.99.99.8 | Новое в этой версии |
| 2.0.0.0   | Добавлен map |
