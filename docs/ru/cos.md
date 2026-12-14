---
title: "Cos"
sidebar_label: "Cos"
---

## Cos (Функция)

### Формат

**cos** ( [числовое_выражение](./numericexpressions.md) )

возвращает [дробное_выражение](./floatexpressions.md)

### Описание

Вычисляет косинус угла, заданного в радианах.

### Примечание

Функция cos не даёт точного результата.

### Пример

    clg
    color black
    # провести линию поперёк окна графики
    line 0,150,300,150
    # откуда начинаем
    lastx = 0
    lasty = cos(0) * 50 + 150
    # теперь шагаем вдоль линии и рисуем
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = cos(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

рисует\
![Косинусоида](@site/static/img/wiki/en/cos.jpg)

### См. также

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
