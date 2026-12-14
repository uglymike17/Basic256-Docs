---
title: "Round"
sidebar_label: "Round"
---

## Round (Функция)

### Формат

**round** ( [числовое_выражение](./numericexpressions.md) )\
**round** ( [числовое_выражение](./numericexpressions.md), [целое_выражение](./numericexpressions.md) )\

возвращает [числовое_выражение](./numericexpressions.md)

### Описание

Эта функция округляет дробное число. Необязательный второй аргумент (целое число) задаёт, до скольких знаков после запятой округлять.

### Пример

    a = 3.1415926535
    print round(a)
    print round(a,1)
    print round(a,2)
    print round(a,3)
    print round(a,4)

    3.0
    3.1
    3.14
    3.142
    3.1416

### См. также

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.0 | Новое в этой версии |
