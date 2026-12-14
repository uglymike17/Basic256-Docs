---
title: "Tobinary"
sidebar_label: "Tobinary"
---

## ToBinary (Функция)

### Формат

ToBinary ( [числовое_выражение](./numericexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Преобразует число в строку, содержащую его двоичное значение из единиц и нулей.

### Пример

    For t = 0 to 10
    print ToBinary(t)
    next t

даёт

    0
    1
    10
    11
    100
    101
    110
    111
    1000
    1001
    1010

### См. также

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.45 | Новое в этой версии |
