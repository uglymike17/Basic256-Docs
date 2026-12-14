---
title: "Tooctal"
sidebar_label: "Tooctal"
---

## ToOctal (Функция)

**Формат**

ToOctal ( [числовое_выражение](./numericexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

**Описание**

Эта функция возвращает строку с восьмеричным (по основанию 8) представлением введённого числа.

**Пример**

    For t = 1 to 10
    print ToOctal(t)
    next t

даёт

    1
    2
    3
    4
    5
    6
    7
    10
    11
    12

### См. также

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.45 | Новое в этой версии |
