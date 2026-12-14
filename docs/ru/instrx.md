---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (Функция)

### Формат

**instrx** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) )\
**instrx** ( [строковое_выражение_где_искать](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) , [начальная_позиция](./integerexpressions.md) )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Проверяет, содержится ли текст, описанный [регулярным_выражением](./regularexpressions.md), в строке [строковое_выражение_где_искать](./stringexpressions.md). Если да, функция возвращает номер первого символа того места, где он встречается впервые. Иначе функция возвращает 0.

При желании можно указать, с какого места начинать поиск, — [начальная_позиция](./integerexpressions.md). Если она равна 1 или больше, поиск начинается с указанного символа от начала строки. Если она \< 0, поиск начинается с n-го символа от конца. Поиск ВСЕГДА идёт вперёд.

### Примечание

Символы в строке нумеруются с 1.

### Пример

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

выведет

    4
    12

### Примечания

С помощью **instrx** можно проверить, соответствует ли строка регулярному выражению. В следующем примере функция isnumber возвращает истину, если переданная строка записана в формате дробного числа, и ложь, если нет.

    function isnumber(s$)
       # вернуть истину, если это число, и ложь, если нет
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

По умолчанию регулярные выражения «жадные». Это поведение можно изменить оператором [RegexMinimal](./regexminimal.md).

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                           |
|------------|---------------------------|
| 0.9.6.56   | Новое в этой версии |
| 1.99.99.53 | Добавлена начальная позиция \< 0 |
