---
title: "Count"
sidebar_label: "Count"
---

## Count (Функция)

### Формат

**count** ( [строковое_выражение_где_искать](./stringexpressions.md) , [строковое_выражение_что_искать](./stringexpressions.md) )\
**count** ( [строковое_выражение_где_искать](./stringexpressions.md) , [строковое_выражение_что_искать](./stringexpressions.md) , [логическое_выражение](./booleanexpressions.md))

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает, сколько раз строка *что_искать* встречается в строке *где_искать*. Можно указать необязательное третье значение — логическое, означающее, что при поиске заглавные и строчные буквы не различаются.

### Пример

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

выведет

    1
    3

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.55 | Новое в этой версии |
