---
title: "Tan"
sidebar_label: "Tan"
---

## Tan (Функция)

### Формат

**tan** ( [числовое_выражение](./numericexpressions.md) )

возвращает [дробное_выражение](./floatexpressions.md)

### Описание

Вычисляет тангенс угла, заданного в радианах.

### Примечание

Функция tan не даёт точного результата.

### Пример

    clg
    color black
    # провести линию через окно вывода графики
    line 0,150,300,150
    # откуда начинаем
    lastx = 0
    lasty = tan(0) * 50 + 150
    # теперь идём вдоль линии и рисуем
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = tan(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

рисует
![](@site/static/img/wiki/en/tan.jpg)

### См. также

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
