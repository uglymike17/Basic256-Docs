---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (Функция)

### Формат

**implode** ( [переменная\[](./arrays.md)\] )\
**implode** ( [переменная\[](./arrays.md)\] , [выражение_разделитель](./stringexpressions.md) )\
**implode** ( [переменная\[](./arrays.md)\] , [разделитель_строк](./stringexpressions.md), [разделитель_столбцов](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [выражение_разделитель](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [разделитель_строк](./stringexpressions.md), [разделитель_столбцов](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [выражение_разделитель](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [разделитель_строк](./stringexpressions.md), [разделитель_столбцов](./stringexpressions.md) )\
возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Соединяет элементы массива в одну строку, при желании вставляя между элементами [выражение_разделитель](./stringexpressions.md). По действию это противоположность функции [Explode](./explode.md).

### Пример

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

выведет

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                                                   |
|------------|---------------------------------------------------|
| 0.9.6.57   | Новое в этой версии |
| 1.99.99.55 | добавлены разделители размерностей и поддержка списков |
| 1.99.99.72 | при передаче переменной-массива обязательны \[\] |
