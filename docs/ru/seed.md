---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Оператор)

### Формат

**seed** [начальное_значение](./numericexpressions.md)\
**seed** ( [начальное_значение](./numericexpressions.md) )

### Описание

Инициализирует генератор случайных чисел [rand](./rand.md), чтобы он начал определённую последовательность псевдослучайных чисел.

Этот же оператор фиксирует и поле [noise](./noise.md), так что программа, задающая seed, при каждом запуске получает одну и ту же последовательность случайных чисел и один и тот же шумовой ландшафт. Без оператора **seed** и то и другое меняется от запуска к запуску.

### См. также

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### История

|            |                |
|------------|----------------|
| 1.99.99.65 | Новое в этой версии |
| 2.1.2      | также задаёт начальное значение поля шума |
