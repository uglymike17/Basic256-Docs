---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Функция)

### Формат

**midx** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) )\
**midx** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) , [начальная_позиция](./integerexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает первую подстроку, совпавшую с регулярным выражением. Если выражение ни с чем не совпало, возвращается пустая строка “”. Можно также указать необязательную [начальную_позицию](./integerexpressions.md) поиска.

### Примечание

Символы в строке нумеруются с 1.

### Пример

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

выведет

    Lo
    i

### Примечания

По умолчанию регулярные выражения «жадные». Это поведение можно изменить оператором [RegexMinimal](./regexminimal.md).

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                           |
|------------|---------------------------|
| 1.1.2.7    | Новое в этой версии |
| 1.99.99.53 | Добавлена начальная позиция \< 0 |
