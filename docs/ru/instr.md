---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (Функция)

### Формат

**instr** ( [строковое_выражение_где_искать](./stringexpressions.md) , [строковое_выражение_что_искать](./stringexpressions.md) )\
**instr** ( [строковое_выражение_где_искать](./stringexpressions.md) , [строковое_выражение_что_искать](./stringexpressions.md) , [начальная_позиция](./integerexpressions.md) )\
**instr** ( [строковое_выражение_где_искать](./stringexpressions.md) , [строковое_выражение_что_искать](./stringexpressions.md) , [начальная_позиция](./integerexpressions.md) , [логическое_выражение](./booleanexpressions.md))\
возвращает [целое_выражение](./integerexpressions.md)

### Описание

Проверяет, содержится ли строка [строковое_выражение_что_искать](./stringexpressions.md) в строке [строковое_выражение_где_искать](./stringexpressions.md). Если да, функция возвращает номер первого символа того места, где [строковое_выражение_что_искать](./stringexpressions.md) встречается впервые. Иначе функция возвращает 0.

При желании можно указать, с какого места начинать поиск, — [начальная_позиция](./integerexpressions.md). Если она равна 1 или больше, поиск начинается с указанного символа от начала строки. Если она \< 0, поиск начинается с n-го символа от конца. Поиск ВСЕГДА идёт вперёд.

Необязательное [логическое_выражение](./booleanexpressions.md) указывает, что при поиске заглавные и строчные буквы не различаются.

### Примечание

Символы в строке нумеруются с 1.

### Пример

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

выведет

    4
    8

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                           |
|------------|---------------------------|
| 0.9.6.55   | Новое в этой версии |
| 1.99.99.53 | Добавлена начальная позиция \< 0 |
