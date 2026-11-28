---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (Instruction)

### Format

**seed** [valeur_initiale](./numericexpressions.md)\
**seed** ( [valeur_initiale](./numericexpressions.md) )

### Description

Initialise le générateur de nombres aléatoires [rand](./rand.md) pour qu’il démarre une séquence précise de nombres pseudo-aléatoires.

La même instruction fixe aussi le champ de [noise](./noise.md) : un programme qui utilise seed obtient à chaque exécution la même séquence de nombres aléatoires et le même paysage de bruit. Sans instruction **seed**, les deux changent d’une exécution à l’autre.

### Voir Aussi

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historique

|            |                                    |
|------------|------------------------------------|
| 1.99.99.65 | Nouveau dans la version            |
| 2.1.2      | initialise aussi le champ de bruit |
