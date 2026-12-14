---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Функция)

**Формат**

ToHex ( [числовое_выражение](./numericexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

**Описание**

Эта функция преобразует целую часть переданного числа в шестнадцатеричную строку (по основанию 16). В шестнадцатеричной записи каждая цифра принимает 16 разных значений, и используются символы 0–9 и a–f.

**Пример**

    For t = 1 to 10
    print ToHex(t)
    next t

даёт

    1
    2
    3
    4
    5
    6
    7
    8
    9
    a

### См. также

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.45 | Новое в этой версии |
