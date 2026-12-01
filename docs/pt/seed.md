---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Instrução)

### Formato

**seed** [valor_inicial](./numericexpressions.md)\
**seed** ( [valor_inicial](./numericexpressions.md) )

### Descrição

Inicializa o gerador de números aleatórios [rand](./rand.md) para começar uma sequência determinada de números pseudoaleatórios.

A mesma instrução fixa também o campo de [noise](./noise.md), por isso um programa que usa seed obtém a mesma sequência de números aleatórios e a mesma paisagem de ruído sempre que corre. Sem uma instrução **seed**, ambas mudam de execução para execução.

### Ver também

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Histórico

|            |                |
|------------|----------------|
| 1.99.99.65 | Novo nesta versão |
| 2.1.2 | Também inicializa o campo de ruído |
