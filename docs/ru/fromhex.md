---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Функция)

### Формат

**fromhex** ( [строковое_выражение](./stringexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Эта функция возвращает целое число, записанное шестнадцатеричной (основание 16) строкой. В шестнадцатеричной системе каждая цифра принимает 16 разных значений, и используются символы 0-9 и a-f.

### Пример

    print fromhex("10")
    print fromhex("ff")

выводит\

    16
    255

### См. также

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.45 | Новое в этой версии |
