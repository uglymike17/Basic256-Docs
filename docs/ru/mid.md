---
title: "Mid"
sidebar_label: "Mid"
---

## Mid (Функция)

### Формат

**mid**( [строковое_выражение](./stringexpressions.md), [начальная_позиция](./integerexpressions.md), [длина](./integerexpressions.md))

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает часть [строкового_выражения](./stringexpressions.md), начиная с *начального символа*, длиной [длина](./integerexpressions.md) символов или до конца [строкового_выражения](./stringexpressions.md).

### Пример

    print mid("Hello", 2, 3)
    print mid("Hello", 2, 999)

выведет

    ell
    ello

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                           |
|------------|---------------------------|
| 0.9.5b     | Новое в этой версии |
| 1.99.99.53 | Добавлена длина \< 0 |
| 1.99.99.53 | Добавлена начальная позиция \< 0 |
