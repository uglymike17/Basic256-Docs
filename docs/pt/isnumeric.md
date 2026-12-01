---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Função)

### Formato

**isnumeric** ( [expressão](./expressions.md) )

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

A função IsNumeric devolve verdadeiro se a expressão for um inteiro, um número decimal, ou uma string que possa ser convertida diretamente num número. Caso contrário, devolve falso.

As seguintes strings numéricas são válidas: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” e “6.7888E-8”.

Uma string com espaços à volta do número, com separador de milhares ou com qualquer outro carácter não é numérica: “ 42”, “1,500” e “12abc” devolvem todas falso. A string vazia também não é numérica. Repare que o separador decimal é sempre o ponto: “1,5” não é numérica.

### Exemplo

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

vai mostrar

    1
    0
    1

### Ver também

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Histórico

|            |                |
|------------|----------------|
| 1.99.99.20 | Novo nesta versão |
| 2.3.2 | Uma string com outro carácter no sítio do ponto decimal, como “1,5” ou “1x5”, deixou de ser numérica |
