---
title: "Right"
sidebar_label: "Right"
---

## Right (Функция)

### Формат

**right**( [строковое_выражение](./stringexpressions.md), [длина](./integerexpressions.md))

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Если длина больше или равна нулю, возвращает часть заданного [строкового_выражения](./stringexpressions.md), начиная с первого символа справа, длиной [длина](./integerexpressions.md) символов. Если длина меньше нуля, удаляет [длина](./integerexpressions.md) символов с правого конца строки.

### Пример

    print right("Hello", 2)
    print right("Hello", -2)

выведет

    lo
    Hel

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                   |
|------------|-------------------|
| 0.9.5b     | Новое в этой версии |
| 1.99.99.53 | Добавлена длина \< 0 |
