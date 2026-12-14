---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (Функция)

### Формат

**replacex** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) , [строковое_выражение](./stringexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает новую строку, в которой все подстроки строки [строковое_выражение_где_искать](./stringexpressions.md), совпадающие с [регулярным_выражением](./regularexpressions.md), заменены на [строковое_выражение](./stringexpressions.md).

### Пример

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

выведет

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### Примечания

По умолчанию регулярные выражения «жадные». Это поведение можно изменить оператором [RegexMinimal](./regexminimal.md).

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.56 | Новое в этой версии |
