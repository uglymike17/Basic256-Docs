---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Функция)

### Формат

**fromradix** ( [строковое_выражение](./stringexpressions.md), [основание](./integerexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Преобразует строку, записанную в системе счисления с любым основанием от 2 до 36, в целое значение.

### Пример

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

выводит\

    65519
    77
    469125

### См. также

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.45 | Новое в этой версии |
