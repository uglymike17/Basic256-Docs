---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Instrucción)

### Formato

**seed** [valor_inicial](./numericexpressions.md)\
**seed** ( [valor_inicial](./numericexpressions.md) )

### Descripción

Inicializa el generador de números aleatorios [rand](./rand.md) para que empiece una secuencia concreta de números pseudoaleatorios.

La misma instrucción fija también el campo de [noise](./noise.md), así que un programa que usa una semilla obtiene en cada ejecución tanto la misma secuencia de números aleatorios como el mismo paisaje de ruido. Sin una instrucción **seed**, los dos cambian de una ejecución a otra.

### Véase también

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historial

|            |                                          |
|------------|------------------------------------------|
| 1.99.99.65 | Nuevo en esta versión                    |
| 2.1.2      | también inicializa el campo de ruido     |
