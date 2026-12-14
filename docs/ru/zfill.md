---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Функция)

### Формат

**zfill** ( [строковое_выражение](./stringexpressions.md), [длина](./integerexpressions.md))

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает строку, выровненную по правому краю, длиной не меньше [длина](./integerexpressions.md) символов, с нулями слева. Число сначала превращается в строку, а строка, которая уже достаточно длинная, возвращается как есть. Знак минус считается обычным символом, так что zfill(-5, 4) даёт "00-5". Эквивалентно **rjust** ( [строковое_выражение](./stringexpressions.md), [длина](./integerexpressions.md), “0”).

### Пример

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

выведет

    007
    00042
    12345

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|       |                |
|-------|----------------|
| 2.0.0 | Новое в этой версии |
