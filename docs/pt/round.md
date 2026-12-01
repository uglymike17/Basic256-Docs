---
title: "Round"
sidebar_label: "Round"
---

## Round (Função)

### Formato

**round** ( [expressão_numérica](./numericexpressions.md) )\
**round** ( [expressão_numérica](./numericexpressions.md), [expressão_inteira](./numericexpressions.md) )

devolve [expressão_numérica](./numericexpressions.md)

### Descrição

Esta função arredonda um número decimal. O segundo argumento opcional (um inteiro) indica a quantas casas decimais se arredonda.

### Exemplo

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

### Ver também

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.0 | Novo nesta versão |
