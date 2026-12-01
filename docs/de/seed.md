---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Anweisung)

### Format

**seed** [Startwert](./numericexpressions.md)\
**seed** ( [Startwert](./numericexpressions.md) )

### Beschreibung

Initialisiert den Zufallszahlengenerator [rand](./rand.md), sodass er eine bestimmte Folge von Pseudozufallszahlen beginnt.

Dieselbe Anweisung legt auch das [noise](./noise.md)-Feld fest. Ein Programm mit seed bekommt also bei jedem Lauf dieselbe Folge von Zufallszahlen und dieselbe Rauschlandschaft. Ohne **seed**-Anweisung sind beide von Lauf zu Lauf verschieden.

### Siehe auch

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Versionsgeschichte

|            |                |
|------------|----------------|
| 1.99.99.65 | Neu in dieser Version |
| 2.1.2      | legt auch das noise-Feld fest |
