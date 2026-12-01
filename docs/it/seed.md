---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Istruzione)

### Formato

**seed** [valore_iniziale](./numericexpressions.md)\
**seed** ( [valore_iniziale](./numericexpressions.md) )

### Descrizione

Inizializza il generatore di numeri casuali [rand](./rand.md) perché parta da una sequenza precisa di numeri pseudocasuali.

La stessa istruzione fissa anche il campo di [noise](./noise.md), quindi un programma che usa seed ottiene sia la stessa sequenza di numeri casuali sia lo stesso paesaggio di rumore a ogni esecuzione. Senza un'istruzione **seed** entrambi cambiano da un'esecuzione all'altra.

### Vedi anche

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Cronologia

|            |                |
|------------|----------------|
| 1.99.99.65 | Nuovo in questa versione |
| 2.1.2 | Inizializza anche il campo di rumore |
