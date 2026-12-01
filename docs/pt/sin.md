---
title: "Sin"
sidebar_label: "Sin"
---

## Sin (Função)

### Formato

**sin** ( [expressão_numérica](./numericexpressions.md) )

devolve [expressão_decimal](./floatexpressions.md)

### Descrição

Calcula o seno da [expressão](./expressions.md). A *expressão* tem de estar em radianos.

### Nota

A função sin não produz um resultado exato.

### Exemplo

    clg
    color black
    # desenhar uma linha a atravessar a área de gráficos
    line 0,150,300,150
    # onde começamos
    lastx = 0
    lasty = sin(0) * 50 + 150
    # agora avançar ao longo da linha e desenhar
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = sin(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

desenha\
![Curva do seno](@site/static/img/wiki/en/sin.jpg)

### Ver também

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
