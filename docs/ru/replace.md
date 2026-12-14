---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (Функция)

### Формат

**replace** ( [строковое_выражение_где_искать](./stringexpressions.md) , *что_заменить* , *на_что_заменить* )\
**replace** ( [строковое_выражение_где_искать](./stringexpressions.md) , *что_заменить* , *на_что_заменить* , *без_учёта_регистра*)

возвращает *строковое_значение*

### Описание

Возвращает новую строку, в которой все вхождения *что_заменить* в строке *где_искать* заменены на *на_что_заменить*. Можно указать необязательное логическое значение *без_учёта_регистра*, означающее, что при поиске заглавные и строчные буквы не различаются.

### Пример

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

выведет

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.55 | Новое в этой версии |
