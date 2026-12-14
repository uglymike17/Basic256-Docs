---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (Функция)

### Формат

**countx** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает, сколько раз регулярное выражение *regex* встречается в строке *где_искать*.

### Пример

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

выведет

    1
    3

### Примечания

По умолчанию регулярные выражения «жадные». Это поведение можно изменить оператором [RegexMinimal](./regexminimal.md).

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.56 | Новое в этой версии |
